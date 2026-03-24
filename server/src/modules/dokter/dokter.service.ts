import * as dokterRepository from './dokter.repository';
import { DokterCreateDTO, DokterQueryRequest, DokterResponse } from './dokter.interface';
import { PaginationQuery } from '../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';

export const getAllDokter = async (query: DokterQueryRequest): Promise<DokterResponse> => {
  const result = await dokterRepository.findMany(query as PaginationQuery);
  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: result.data,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
  };
};

export const getDokterById = async (id: string) => {
  return await dokterRepository.findById(id);
};

export const createDokter = async (data: DokterCreateDTO) => {
  const formattedData: Prisma.DokterCreateInput = {
    status: data.status || 'Active',
    masterSpesialis: {
      connect: { id: data.idSpesialis }
    },
    pegawai: {
      connect: { nip: data.nip }
    }
  };
  return await dokterRepository.create(formattedData);
};

export const updateDokter = async (id: string, data: Partial<DokterCreateDTO>) => {
  const existing = await dokterRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: Prisma.DokterUpdateInput = {
    status: data.status,
    masterSpesialis: data.idSpesialis ? {
      connect: { id: data.idSpesialis }
    } : undefined,
    pegawai: data.nip ? {
      connect: { nip: data.nip }
    } : undefined,
  };
  return await dokterRepository.update(id, formattedData);
};

export const deleteDokter = async (id: string) => {
  const existing = await dokterRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await dokterRepository.remove(id);
};
