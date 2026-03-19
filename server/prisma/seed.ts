/// <reference types="node" />
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { username: 'admin' },
  });

  if (existingAdmin) {
    console.log('Admin user already exists!');
    return;
  }

  // Create Pegawai
  const pegawai = await prisma.pegawai.create({
    data: {
      nik: '1234567890123456',
      namaLengkap: 'Administrator',
      tanggalLahir: new Date('1990-01-01'),
      jenisKelamin: 'LAKI_LAKI',
      status: 'ACTIVE',
    },
  });

  // Create User
  const user = await prisma.user.create({
    data: {
      username: 'admin',
      password: hashedPassword,
      status: 'ACTIVE',
      pegawaiId: pegawai.id,
    },
  });

  console.log(`Admin created with username: ${user.username}`);
  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
