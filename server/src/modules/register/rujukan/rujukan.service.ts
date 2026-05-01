import prisma from '../../../core/prisma';
import * as rujukanRepository from './rujukan.repository';
import { RujukanCreateDTO, RujukanQueryRequest, RujukanResponse } from './rujukan.interface';
import { PaginationQuery } from '../../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';

export const getAllRujukan = async (query: RujukanQueryRequest): Promise<RujukanResponse> => {
  const result = await rujukanRepository.findMany(query as PaginationQuery);
  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: result.data,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
    totalPages: result.meta.totalPages,
  };
};

export const getRujukanById = async (id: string) => {
  return await rujukanRepository.findById(id);
};

export const createRujukan = async (data: RujukanCreateDTO) => {
  const formattedData: Prisma.RujukanCreateInput = {
    ...data,
  };
  return await rujukanRepository.create(formattedData);
};

export const updateRujukan = async (id: string, data: Partial<RujukanCreateDTO>) => {
  const existing = await rujukanRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: Prisma.RujukanUpdateInput = {
    ...data,
  };
  return await rujukanRepository.update(id, formattedData);
};

export const deleteRujukan = async (id: string) => {
  const existing = await rujukanRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await rujukanRepository.remove(id);
};
