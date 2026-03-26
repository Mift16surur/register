import prisma from '../../../core/prisma';
import { Prisma, masterPerujuk } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<masterPerujuk>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const where: Prisma.masterPerujukWhereInput = {
    OR: query.search ? [
      { nama: { contains: query.search, mode: 'insensitive' } },
      { alamat: { contains: query.search, mode: 'insensitive' } },
      { kecamatan: { contains: query.search, mode: 'insensitive' } },
      { kota: { contains: query.search, mode: 'insensitive' } },
      { provinsi: { contains: query.search, mode: 'insensitive' } },
    ] : undefined,
    status: 1,
  };

  const [data, total] = await Promise.all([
    prisma.masterPerujuk.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.masterPerujuk.count({ where })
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

export const findById = async (id: string): Promise<masterPerujuk | null> => {
  return await prisma.masterPerujuk.findFirst({
    where: { id, status: 1 },
  });
};

export const create = async (data: Prisma.masterPerujukCreateInput): Promise<masterPerujuk> => {
  return await prisma.masterPerujuk.create({
    data
  });
};

export const createMany = async (data: Prisma.masterPerujukCreateManyInput[]): Promise<Prisma.BatchPayload> => {
  return await prisma.masterPerujuk.createMany({
    data
  });
};

export const update = async (id: string, data: Prisma.masterPerujukUpdateInput): Promise<masterPerujuk> => {
  return await prisma.masterPerujuk.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<masterPerujuk> => {
  return await prisma.masterPerujuk.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
