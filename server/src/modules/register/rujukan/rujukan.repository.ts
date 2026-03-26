import prisma from '../../../core/prisma';
import { Prisma, Rujukan } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<Rujukan>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const where: Prisma.RujukanWhereInput = {
    OR: query.search ? [
      { namaPasien: { contains: query.search, mode: 'insensitive' } },
      { instalasiPerujuk: { contains: query.search, mode: 'insensitive' } },
      { ulasan: { contains: query.search, mode: 'insensitive' } },
    ] : undefined,
    status: (query as any).status !== undefined ? Number((query as any).status) : 1,
  };

  const [data, total] = await Promise.all([
    prisma.rujukan.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.rujukan.count({ where })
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

export const findById = async (id: string): Promise<Rujukan | null> => {
  return await prisma.rujukan.findFirst({
    where: { id, status: 1 },
  });
};

export const create = async (data: Prisma.RujukanCreateInput): Promise<Rujukan> => {
  return await prisma.rujukan.create({
    data
  });
};

export const createMany = async (data: Prisma.RujukanCreateManyInput[]): Promise<Prisma.BatchPayload> => {
  return await prisma.rujukan.createMany({
    data
  });
};

export const update = async (id: string, data: Prisma.RujukanUpdateInput): Promise<Rujukan> => {
  return await prisma.rujukan.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<Rujukan> => {
  return await prisma.rujukan.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
