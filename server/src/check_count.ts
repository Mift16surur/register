import prisma from './core/prisma';

async function main() {
  try {
    const all = await prisma.registerIgd.findMany({ 
      where: { status: 1 },
      select: { id: true, namaPasien: true, noRM: true } 
    });
    console.log('--- DATABASE CHECK ---');
    console.log('Total Active (status:1):', all.length);
    console.log('Data:', JSON.stringify(all, null, 2));
    
    const countTotal = await prisma.registerIgd.count();
    console.log('Total Records (with status 0):', countTotal);
  } catch (err) {
    console.error('Error querying database:', err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
