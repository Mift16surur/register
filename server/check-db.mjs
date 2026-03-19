import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Database Connection Check ---');
  try {
    const results = await prisma.$queryRaw`
      SELECT table_schema, table_name 
      FROM information_schema.tables 
      WHERE table_schema NOT IN ('information_schema', 'pg_catalog')
      ORDER BY table_schema, table_name
    `;
    console.table(results);
    
    const schemas = await prisma.$queryRaw`
      SELECT nspname FROM pg_catalog.pg_namespace 
      WHERE nspname NOT LIKE 'pg_%' AND nspname != 'information_schema'
    `;
    console.log('\n--- Existing Schemas ---');
    console.table(schemas);
  } catch (e) {
    console.error('Error connecting to database:', e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
