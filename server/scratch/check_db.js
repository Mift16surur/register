const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const doctorCount = await prisma.dokter.count();
  const unitCount = await prisma.masterUnit.count();
  const jaminanCount = await prisma.masterJaminan.count();
  const patientCount = await prisma.pasien.count();
  
  console.log({
    doctorCount,
    unitCount,
    jaminanCount,
    patientCount
  });
  
  const units = await prisma.masterUnit.findMany({ take: 5 });
  console.log('Units:', units);
  
  const jaminans = await prisma.masterJaminan.findMany({ take: 5 });
  console.log('Jaminans:', jaminans);
}

check().catch(console.error).finally(() => prisma.$disconnect());
