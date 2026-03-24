import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const tables = [
    'masterAgama',
    'masterPendidikan',
    'masterHubungan',
    'masterJabatan',
    'masterUnit',
    'masterTempatLahir',
    'masterPenyakit',
    'kategoriSdmk',
    'rumpunSdmk',
    'subRumpunSdmk',
    'jenisSdmk',
  ];

  console.log('--- Verification Results ---');
  for (const table of tables) {
    const count = await (prisma as any)[table].count();
    console.log(`${table}: ${count} records`);
  }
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
