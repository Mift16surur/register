import * as pendidikanRepository from './pendidikan.repository';
import { PendidikanCreateDTO, PendidikanUpdateDTO, PendidikanEntity } from './pendidikan.interface';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const getAllPendidikan = async (query: PaginationQuery): Promise<PaginatedResult<PendidikanEntity>> => {
  return await pendidikanRepository.findMany(query);
};

export const getByIdPegawai = async (idPegawai: string): Promise<any> => {
  return await pendidikanRepository.findByIdPegawai(idPegawai);
};

export const createPendidikan = async (payload: PendidikanCreateDTO): Promise<PendidikanEntity> => {
  const data: any = { ...payload };
  if (payload.tanggalKelulusan) {
    data.tanggalKelulusan = new Date(payload.tanggalKelulusan);
  }
  return await pendidikanRepository.create(data);
};

export const updatePendidikan = async (id: string, payload: PendidikanUpdateDTO): Promise<PendidikanEntity> => {
  const data: any = { ...payload };
  if (payload.tanggalKelulusan) {
    data.tanggalKelulusan = new Date(payload.tanggalKelulusan);
  }

  try {
    return await pendidikanRepository.update(id, data);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};

export const deletePendidikan = async (id: string): Promise<PendidikanEntity> => {
  try {
    return await pendidikanRepository.remove(id);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};
