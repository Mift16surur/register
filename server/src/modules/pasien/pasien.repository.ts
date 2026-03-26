import prisma from '../../core/prisma';
import { Prisma, Pasien } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<Pasien>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const where: Prisma.PasienWhereInput = {
    status: 1,
    OR: query.search ? [
      { namaPasien: { contains: query.search, mode: 'insensitive' } },
      { noRM: { contains: query.search, mode: 'insensitive' } },
      { nik: { contains: query.search, mode: 'insensitive' } },
    ] : undefined,
  };

  const [data, total] = await Promise.all([
    prisma.pasien.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.pasien.count({ where })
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

export const findById = async (id: string): Promise<Pasien | null> => {
  return await prisma.pasien.findFirst({
    where: { id, status: 1 },
  });
};

export const create = async (data: Prisma.PasienCreateInput): Promise<Pasien> => {
  return await prisma.pasien.create({
    data
  });
};

export const createMany = async (data: Prisma.PasienCreateManyInput[]): Promise<Prisma.BatchPayload> => {
  return await prisma.pasien.createMany({
    data
  });
};

export const update = async (id: string, data: Prisma.PasienUpdateInput): Promise<Pasien> => {
  return await prisma.pasien.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<Pasien> => {
  return await prisma.pasien.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
