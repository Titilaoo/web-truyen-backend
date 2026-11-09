import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import * as bcrypt from 'bcrypt';
const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10);

  console.log('🌱 Bắt đầu seed...');

  // =========================
  // 1. Seed roles
  // =========================

  await prisma.user_roles.upsert({
    where: {
      id: 'user',
    },
    update: {
      id: 'user',
    },
    create: {
      id: 'user',
      name: 'user',
    },
  });

  await prisma.user_roles.upsert({
    where: {
      id: 'admin',
    },
    update: {
      id: 'admin',
    },
    create: {
      id: 'admin',
      name: 'admin',
    },
  });

  await prisma.user_roles.upsert({
    where: {
      id: 'moderator',
    },
    update: {
      id: 'moderator',
    },
    create: {
      id: 'moderator',
      name: 'moderator',
    },
  });

  // =========================
  // 2. Seed statuses
  // =========================

  await prisma.user_status.upsert({
    where: {
      id: 'active',
    },
    update: {
      id: 'active',
    },
    create: {
      id: 'active',
      name: 'active',
    },
  });

  await prisma.user_status.upsert({
    where: {
      id: 'inactive',
    },
    update: {
      id: 'inactive',
      name: 'inactive',
    },
    create: {
      id: 'inactive',
      name: 'inactive',
    },
  });

  await prisma.user_status.upsert({
    where: {
      id: 'ban',
    },
    update: {
      id: 'ban',
    },
    create: {
      id: 'ban',
      name: 'ban',
    },
  });

  // =========================
  // 3. Seed users
  // =========================

  for (let i = 1; i <= 15; i++) {
    const number = i.toString().padStart(2, '0');

    await prisma.users.upsert({
      where: {
        email: `user${number}@mytruyen.com`,
      },
      update: {
        password: hashedPassword,

      },
      create: {
        userName: `user${number}`,
        email: `user${number}@mytruyen.com`,
        avatar: null,

        create_at: new Date(),
        last_update: new Date(),

        password: hashedPassword,

        role_id: 'user',
        status_id: 'active',
      },
    });
  }

  for (let i = 1; i <= 5; i++) {
    const number = i.toString().padStart(2, '0');

    await prisma.users.upsert({
      where: {
        email: `admin${number}@mytruyen.com`,
      },
      update: {
        password: hashedPassword,
      },
      create: {
        userName: `admin${number}`,
        email: `admin${number}@mytruyen.com`,
        avatar: null,

        create_at: new Date(),
        last_update: new Date(),

        password: hashedPassword,

        role_id: 'admin',
        status_id: 'active',
      },
    });
  }
}

main()
  .catch((error) => {
    console.error('❌ Seed thất bại:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });