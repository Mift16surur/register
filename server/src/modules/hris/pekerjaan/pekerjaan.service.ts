import * as pekerjaanRepository from './pekerjaan.repository';
import { PekerjaanCreateDTO, PekerjaanUpdateDTO, PekerjaanEntity } from './pekerjaan.interface';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const getAllPekerjaan = async (query: PaginationQuery): Promise<PaginatedResult<PekerjaanEntity>> => {
  return await pekerjaanRepository.findMany(query);
};

export const getByIdPegawai = async (idPegawai: string): Promise<any> => {
  return await pekerjaanRepository.findByIdPegawai(idPegawai);
};

export const createPekerjaan = async (payload: PekerjaanCreateDTO): Promise<PekerjaanEntity> => {
  const data: any = { ...payload };
  if (payload.mulaiKerja) {
    data.mulaiKerja = new Date(payload.mulaiKerja);
  }
  return await pekerjaanRepository.create(data);
};

export const updatePekerjaan = async (id: string, payload: PekerjaanUpdateDTO): Promise<PekerjaanEntity> => {
  // We don't check via findById here anymore because findById is finding multiple by PegawaiId.
  // We can just rely on Prisma to throw if the original Pekerjaan ID doesn't exist.
  const data: any = { ...payload };
  if (payload.mulaiKerja) {
    data.mulaiKerja = new Date(payload.mulaiKerja);
  }

  try {
    return await pekerjaanRepository.update(id, data);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};

export const deletePekerjaan = async (id: string): Promise<PekerjaanEntity> => {
  try {
    return await pekerjaanRepository.remove(id);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};
