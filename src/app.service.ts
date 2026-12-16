import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  /** Dùng cho GET /api/health — không chạm DB, chỉ báo process còn sống. */
  getHealth() {
    return {
      status: 'ok'
      // service: 'web-truyen-backend',
      // timestamp: new Date().toISOString(),
    };
  }
}
