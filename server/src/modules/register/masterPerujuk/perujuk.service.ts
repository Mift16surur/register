import prisma from '../../../core/prisma';
import * as perujukRepository from './perujuk.repository';
import { PerujukCreateDTO, PerujukQueryRequest, PerujukResponse } from './perujuk.interface';
import { PaginationQuery } from '../../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';

export const getAllPerujuk = async (query: PerujukQueryRequest): Promise<PerujukResponse> => {
  const result = await perujukRepository.findMany(query as PaginationQuery);
  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: result.data,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
  };
};

export const getPerujukById = async (id: string) => {
  return await perujukRepository.findById(id);
};

export const createPerujuk = async (data: PerujukCreateDTO) => {
  const formattedData: Prisma.masterPerujukCreateInput = {
    ...data,
  };
  return await perujukRepository.create(formattedData);
};

export const updatePerujuk = async (id: string, data: Partial<PerujukCreateDTO>) => {
  const existing = await perujukRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: Prisma.masterPerujukUpdateInput = {
    ...data,
  };
  return await perujukRepository.update(id, formattedData);
};

export const deletePerujuk = async (id: string) => {
  const existing = await perujukRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await perujukRepository.remove(id);
};
