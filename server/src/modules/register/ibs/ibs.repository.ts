import prisma from '../../../core/prisma';
import { Prisma, RegisterIbs } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<any>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const where: Prisma.RegisterIbsWhereInput = {
    status: 1,
    statusOp: (query as any).statusOp || undefined,
    OR: query.search ? [
      { noRm: { contains: query.search, mode: 'insensitive' } },
      { idKunjungan: { contains: query.search, mode: 'insensitive' } },
      { 
        pasien: { 
          namaPasien: { contains: query.search, mode: 'insensitive' } 
        } 
      },
      {
        dokter: {
            pegawai: {
                namaLengkap: { contains: query.search, mode: 'insensitive' }
            }
        }
      }
    ] : undefined,
  };

  const [data, total] = await Promise.all([
    prisma.registerIbs.findMany({
      where,
      skip,
      take: limit,
      include: {
        pasien: true,
        jaminan: true,
        unit: true,
        dokter: {
            include: {
                pegawai: true,
                masterSpesialis: true
            }
        },
        tindakanIbs: true
      },
      orderBy: { id: 'desc' }
    }),
    prisma.registerIbs.count({ where })
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const findById = async (id: string): Promise<any | null> => {
  return await prisma.registerIbs.findFirst({
    where: { id, status: 1 },
    include: {
        pasien: true,
        jaminan: true,
        unit: true,
        dokter: {
            include: {
                pegawai: true,
                masterSpesialis: true
            }
        },
        tindakanIbs: true
    }
  });
};

export const create = async (data: Prisma.RegisterIbsCreateInput): Promise<RegisterIbs> => {
  return await prisma.registerIbs.create({
    data
  });
};

export const update = async (id: string, data: Prisma.RegisterIbsUpdateInput): Promise<RegisterIbs> => {
  return await prisma.registerIbs.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<RegisterIbs> => {
  return await prisma.registerIbs.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
