import { parentPort, workerData } from 'node:worker_threads';

import { parseEpubBuffer } from './parse-epub';
import type { ParsedEpub } from './types';

/* Entry của worker thread: nhận buffer EPUB, trả kết quả đã bóc chương.
   Không dùng Nest DI ở đây vì worker chạy ở luồng riêng. */

interface WorkerInput {
  buffer: Uint8Array;
  maxChapters: number;
  maxChapterChars: number;
}

interface WorkerOutput {
  ok: boolean;
  result?: ParsedEpub;
  error?: string;
}

async function run() {
  const input = workerData as WorkerInput;

  try {
    const result = await parseEpubBuffer(Buffer.from(input.buffer), {
      maxChapters: input.maxChapters,
      maxChapterChars: input.maxChapterChars,
    });

    parentPort?.postMessage({ ok: true, result } satisfies WorkerOutput);
  } catch (error) {
    parentPort?.postMessage({
      ok: false,
      error: (error as Error).message || 'Đọc file EPUB thất bại',
    } satisfies WorkerOutput);
  }
}

void run();
