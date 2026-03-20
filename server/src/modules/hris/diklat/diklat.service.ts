import * as diklatRepository from './diklat.repository';
import { DiklatCreateDTO, DiklatUpdateDTO, DiklatEntity } from './diklat.interface';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';

export const getAllDiklat = async (query: PaginationQuery): Promise<PaginatedResult<DiklatEntity>> => {
  return await diklatRepository.findMany(query);
};

export const getByIdPegawai = async (idPegawai: string): Promise<any> => {
  return await diklatRepository.findByIdPegawai(idPegawai);
};

export const createDiklat = async (payload: DiklatCreateDTO): Promise<DiklatEntity> => {
  const data: any = { ...payload };
  if (payload.tanggalAwalPelatihan) {
    data.tanggalAwalPelatihan = new Date(payload.tanggalAwalPelatihan);
  }
  if (payload.tanggalAkhirPelatihan) {
    data.tanggalAkhirPelatihan = new Date(payload.tanggalAkhirPelatihan);
  }
  return await diklatRepository.create(data);
};

export const updateDiklat = async (id: string, payload: DiklatUpdateDTO): Promise<DiklatEntity> => {
  const data: any = { ...payload };
  if (payload.tanggalAwalPelatihan) {
    data.tanggalAwalPelatihan = new Date(payload.tanggalAwalPelatihan);
  }
  if (payload.tanggalAkhirPelatihan) {
    data.tanggalAkhirPelatihan = new Date(payload.tanggalAkhirPelatihan);
  }

  try {
    return await diklatRepository.update(id, data);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};

export const deleteDiklat = async (id: string): Promise<DiklatEntity> => {
  try {
    return await diklatRepository.remove(id);
  } catch (error: any) {
    if (error.code === 'P2025') {
       throw new Error('Data not found');
    }
    throw error;
  }
};
