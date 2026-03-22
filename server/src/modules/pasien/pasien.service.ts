import * as pasienRepository from './pasien.repository';
import { PasienCreateDTO, PasienQueryRequest, PasienResponse } from './pasien.interface';
import { PaginationQuery } from '../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';

export const getAllPasien = async (query: PasienQueryRequest): Promise<PasienResponse> => {
  const result = await pasienRepository.findMany(query as PaginationQuery);
  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: result.data,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
  };
};

export const getPasienById = async (id: string) => {
  return await pasienRepository.findById(id);
};

export const createPasien = async (data: PasienCreateDTO) => {
  const formattedData: Prisma.PasienCreateInput = {
    ...data,
    tanggalLahir: data.tanggalLahir ? new Date(data.tanggalLahir) : null,
  } as Prisma.PasienCreateInput;
  return await pasienRepository.create(formattedData);
};

export const updatePasien = async (id: string, data: Partial<PasienCreateDTO>) => {
  const existing = await pasienRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: Prisma.PasienUpdateInput = {
    ...data,
    tanggalLahir: data.tanggalLahir ? new Date(data.tanggalLahir) : existing.tanggalLahir,
  };
  return await pasienRepository.update(id, formattedData);
};

export const deletePasien = async (id: string) => {
  const existing = await pasienRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await pasienRepository.remove(id);
};
