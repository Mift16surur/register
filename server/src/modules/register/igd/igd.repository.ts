import prisma from '../../../core/prisma';
import { Prisma, RegisterIgd } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<RegisterIgd>> => {
  const page = Number(query.page) || 1;
  const limit = query.limit ? Number(query.limit) : undefined;
  const skip = limit ? (page - 1) * limit : undefined;

  const where: Prisma.RegisterIgdWhereInput = {
    status: 1,
    OR: query.search ? [
      { namaPasien: { contains: query.search, mode: 'insensitive' } },
      { noRM: { contains: query.search, mode: 'insensitive' } },
      { nik: { contains: query.search, mode: 'insensitive' } },
    ] : undefined,
  };

  const [data, total] = await Promise.all([
    prisma.registerIgd.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.registerIgd.count({ where })
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit: limit || total,
      totalPages: limit ? Math.ceil(total / limit) : 1
    }
  };
};

export const findById = async (id: string): Promise<RegisterIgd | null> => {
  return await prisma.registerIgd.findFirst({
    where: { id, status: 1 },
  });
};

export const create = async (data: Prisma.RegisterIgdCreateInput): Promise<RegisterIgd> => {
  return await prisma.registerIgd.create({
    data
  });
};

export const createMany = async (data: Prisma.RegisterIgdCreateManyInput[]): Promise<Prisma.BatchPayload> => {
  return await prisma.registerIgd.createMany({
    data
  });
};

export const update = async (id: string, data: Prisma.RegisterIgdUpdateInput): Promise<RegisterIgd> => {
  return await prisma.registerIgd.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<RegisterIgd> => {
  return await prisma.registerIgd.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
