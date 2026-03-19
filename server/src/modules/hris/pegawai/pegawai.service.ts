import * as pegawaiRepository from './pegawai.repository';
import { PegawaiCreateDTO, PegawaiUpdateDTO, PegawaiEntity } from './pegawai.interface';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const getAllPegawai = async (query: PaginationQuery): Promise<PaginatedResult<PegawaiEntity>> => {
  return await pegawaiRepository.findMany(query);
};

export const getPegawaiById = async (id: string): Promise<any> => {
  return await pegawaiRepository.findById(id);
};

export const createPegawai = async (payload: PegawaiCreateDTO): Promise<PegawaiEntity> => {
  const data = {
    ...payload,
    tanggalLahir: new Date(payload.tanggalLahir)
  };
  return await pegawaiRepository.create(data as any);
};

export const updatePegawai = async (id: string, payload: PegawaiUpdateDTO): Promise<PegawaiEntity> => {
  const existing = await pegawaiRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const data: any = { ...payload };
  if (payload.tanggalLahir) {
    data.tanggalLahir = new Date(payload.tanggalLahir);
  }

  return await pegawaiRepository.update(id, data);
};

export const deletePegawai = async (id: string): Promise<PegawaiEntity> => {
  const existing = await pegawaiRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  return await pegawaiRepository.remove(id);
};
