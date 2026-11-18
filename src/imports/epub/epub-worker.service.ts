import {
  Injectable,
  InternalServerErrorException,
  Logger,
  RequestTimeoutException,
} from '@nestjs/common';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { Worker } from 'node:worker_threads';

import type { ParsedEpub } from './types';

/* Chạy việc đọc EPUB trong worker thread:
   - Không chặn event loop của Nest (file EPUB lớn có thể mất vài giây)
   - Giới hạn số worker chạy song song để không bóp CPU/RAM máy chủ
   - Có timeout để file lỗi không treo request */

const MAX_CONCURRENT_WORKERS = 2;
const PARSE_TIMEOUT_MS = 120_000;

export interface EpubParseLimits {
  maxChapters: number;
  maxChapterChars: number;
}

interface WorkerMessage {
  ok: boolean;
  result?: ParsedEpub;
  error?: string;
}

@Injectable()
export class EpubWorkerService {
  private readonly logger = new Logger(EpubWorkerService.name);
  private readonly queue: Array<() => void> = [];
  private active = 0;
  private workerPath: string | null = null;

  async parse(buffer: Buffer, limits: EpubParseLimits): Promise<ParsedEpub> {
    await this.acquire();

    try {
      return await this.runWorker(buffer, limits);
    } finally {
      this.release();
    }
  }

  // Worker đã biên dịch nằm cạnh service này (dist/…/epub.worker.js)
  private resolveWorkerPath(): string {
    if (this.workerPath) return this.workerPath;

    const candidates = [
      path.join(__dirname, 'epub.worker.js'),
      path.join(__dirname, 'epub.worker.ts'),
    ];
    const found = candidates.find((candidate) => existsSync(candidate));

    if (!found) {
      this.logger.error(`Không tìm thấy file worker EPUB: ${candidates.join(', ')}`);
      throw new InternalServerErrorException(
        'Máy chủ chưa có worker đọc EPUB, vui lòng build lại backend',
      );
    }

    this.workerPath = found;
    return found;
  }

  private runWorker(buffer: Buffer, limits: EpubParseLimits): Promise<ParsedEpub> {
    return new Promise<ParsedEpub>((resolve, reject) => {
      const worker = new Worker(this.resolveWorkerPath(), {
        workerData: {
          // Buffer được chuyển sang Uint8Array khi qua worker
          buffer,
          maxChapters: limits.maxChapters,
          maxChapterChars: limits.maxChapterChars,
        },
      });

      let settled = false;

      const finish = (callback: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        void worker.terminate();
        callback();
      };

      const timer = setTimeout(() => {
        finish(() => {
          reject(
            new RequestTimeoutException(
              'Đọc file EPUB quá lâu (quá 2 phút), hãy thử file nhỏ hơn',
            ),
          );
        });
      }, PARSE_TIMEOUT_MS);

      worker.once('message', (message: WorkerMessage) => {
        finish(() => {
          if (message.ok && message.result) {
            resolve(message.result);
            return;
          }

          reject(new Error(message.error || 'Đọc file EPUB thất bại'));
        });
      });

      worker.once('error', (error) => {
        this.logger.error(`Worker EPUB lỗi: ${error.message}`);
        finish(() => reject(error));
      });

      worker.once('exit', (code) => {
        if (settled) return;
        finish(() => {
          reject(new Error(`Worker EPUB dừng bất thường (exit code ${code})`));
        });
      });
    });
  }

  private acquire(): Promise<void> {
    if (this.active < MAX_CONCURRENT_WORKERS) {
      this.active += 1;
      return Promise.resolve();
    }

    // Hết slot: xếp hàng, slot được chuyển thẳng khi có worker xong
    return new Promise<void>((resolve) => {
      this.queue.push(resolve);
    });
  }

  private release() {
    const next = this.queue.shift();

    if (next) {
      next();
      return;
    }

    this.active = Math.max(0, this.active - 1);
  }
}
