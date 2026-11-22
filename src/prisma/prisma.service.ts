
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  constructor() {
    const host = process.env.DB_HOST;
    const port = Number(process.env.DB_PORT);
    const user = process.env.DB_USER;
    const password = process.env.DB_PASSWORD;
    const database = process.env.DB_NAME;

    if (!host || !port || !user || !password || !database) {
      throw new Error('Missing database environment variables');
    }

    const adapter = new PrismaMariaDb({
      host,
      port,
      user,
      password,
      database,

      // TiDB Cloud yêu cầu kết nối TLS
      ssl: true,

      // Giới hạn connection để tiết kiệm tài nguyên
      connectionLimit: 5,

      // Thời gian chờ kết nối
      connectTimeout: 10000,
      acquireTimeout: 20000,
    });

    super({ adapter });
  }

  async onModuleInit() {
    try {
      console.log('Connecting to database...');

      await this.$connect();

      console.log('Database connected successfully!');

      const count = await this.user_roles.count();

      console.log(`user_roles: ${count} records`);
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
