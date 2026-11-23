import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';
import { toSlug } from '../src/common/utils/slug';

// Danh sách thể loại (lấy từ mock data của frontend) để đồng bộ dữ liệu thật
const GENRE_NAMES = [
  '15+',
  '16+',
  '18+',
  '1x1',
  'ABO',
  'Action',
  'Adaptation',
  'Adult',
  'Adventure',
  'Animal',
  'Anime',
  'Âu cổ',
  'Baby',
  'Bách Hợp',
  'BE',
  'Betrayal',
  'Bí ẩn',
  'Bi Kịch',
  'BL',
  'BLHĐ',
  'Boy Tâm Cơ',
  'Childcare',
  'Chủ Thụ',
  'Chữa Lành',
  'Chuyển Sinh',
  'Cổ Trang',
  'Cổ Đại',
  'Comedy',
  'Comic',
  'Cooking',
  'Cưới trước yêu sau',
  'Cứu Drop',
  'Dark',
  'Doujinshi',
  'Drama',
  'Ecchi',
  'Esper and Guide',
  'Fantasy',
  'First Love',
  'Full Color',
  'Game',
  'Gender Bender',
  'Gender Blender',
  'Ghosts',
  'Giật gân',
  'Giới Giải Trí',
  'GL',
  'Hài Hước',
  'Hầm Ngục',
  'Harem',
  'Hệ Thống',
  'Hiện Đại',
  'Historical',
  'Hoán đổi thân xác',
  'Hoàng Gia',
  'Học Đường',
  'Horror',
  'Huyền Huyễn',
  'isekai',
  'Josei',
  'Josei(W)',
  'Kingdom',
  'Kinh Dị',
  'Lãng Mạn',
  'Live action',
  'Love Triangle',
  'Ma Cà Rồng',
  'Magic',
  'Mahou',
  'Manga',
  'Manhua',
  'Manhwa',
  'Martial Arts',
  'Mất Trí Nhớ',
  'Mature',
  'Mecha',
  'Mystery',
  'NamNu9 Cùng Xuyên',
  'Ngôn Tình',
  'Ngọt Sủng',
  'Ngược',
  'Nhân Thú',
  'Novel',
  'Nữ chủ',
  'Nữ Cường',
  'One shot',
  'Oneshot',
  'Phép Thuật',
  'Psychological',
  'Reincarnation',
  'Revenge',
  'Reverse Harem',
  'Romance',
  'Romance Comedy',
  'School Life',
  'Sci-fi',
  'Second Chance',
  'Seinen',
  'Shoujo',
  'Shoujo Ai',
  'Shounen',
  'Shounen Ai',
  'Showbiz',
  'Siêu Năng Lực',
  'Slice of Life',
  'Smut',
  'Soft Yaoi',
  'Soft Yuri',
  'Sports',
  'Supernatural',
  'Tâm lí',
  'Tạp chí truyện tranh',
  'Thần tượng',
  'Thanh mai trúc mã',
  'Thanh Xuân Vườn Trường',
  'Thiếu Nhi',
  'Thriller',
  'Tiểu Thuyết',
  'Time Travel',
  'Tình Cảm',
  'Tình Yêu Công Sở',
  'Tình Yêu Kém Tuổi',
  'Tổng Tài',
  'Trả Thù',
  'Tragedy',
  'Trinh Thám',
  'Trọng Sinh',
  'Trùng Sinh',
  'Truyện Màu',
  'Truyện scan',
  'Tu Tiên',
  'Việt Nam',
  'Webtoon',
  'Xuyên Không',
  'Xuyên Sách',
  'Yandere',
  'Yuri',
  'Đam Mỹ',
  'Đô Thị',
  'Đơn Phương',
];
const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,

  ssl: true,
  connectionLimit: 5,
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
  // 3. Seed genres (dữ liệu thật từ danh sách mock trước đây)
  // =========================

  for (const name of GENRE_NAMES) {
    const slug = toSlug(name, 100);

    if (!slug) continue;

    // Bảng genres không đặt unique cho slug nên tìm bằng findFirst rồi mới ghi
    const existing = await prisma.genres.findFirst({
      where: { slug },
      select: { id: true },
    });

    if (existing) {
      await prisma.genres.update({
        where: { id: existing.id },
        data: { name },
      });
    } else {
      await prisma.genres.create({
        data: {
          id: randomUUID(),
          name,
          slug,
        },
      });
    }
  }

  // =========================
  // 4. Seed users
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