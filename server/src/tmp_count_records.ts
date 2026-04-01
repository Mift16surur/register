import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.registerIgd.count();
  const countActive = await prisma.registerIgd.count({ where: { status: 1 } });
  console.log(`Total items in RegisterIgd: ${count}`);
  console.log(`Active items in RegisterIgd (status: 1): ${countActive}`);
  
  const samples = await prisma.registerIgd.findMany({
    take: 5,
    select: { id: true, namaPasien: true, status: true, createdAt: true }
  });
  console.log('Sample data:', JSON.stringify(samples, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
