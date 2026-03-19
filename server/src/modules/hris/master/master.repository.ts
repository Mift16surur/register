import prisma from '../../../core/prisma';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';
import { MasterEntity, MasterCreateDTO, MasterUpdateDTO } from './master.interface';

export const findMany = async (modelName: string, query: PaginationQuery): Promise<PaginatedResult<MasterEntity>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    (prisma as any)[modelName].findMany({
      skip,
      take: limit,
      orderBy: { id: 'asc' }
    }),
    (prisma as any)[modelName].count()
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

export const findById = async (modelName: string, id: string): Promise<MasterEntity | null> => {
  return await (prisma as any)[modelName].findUnique({
    where: { id }
  });
};

export const create = async (modelName: string, data: MasterCreateDTO): Promise<MasterEntity> => {
  return await (prisma as any)[modelName].create({
    data
  });
};

export const update = async (modelName: string, id: string, data: MasterUpdateDTO): Promise<MasterEntity> => {
  return await (prisma as any)[modelName].update({
    where: { id },
    data
  });
};

export const remove = async (modelName: string, id: string): Promise<MasterEntity> => {
  return await (prisma as any)[modelName].delete({
    where: { id }
  });
};
