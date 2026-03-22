import * as repo from './sdmk.repository';
import { PaginationQuery } from '../../shared/interfaces/pagination.interface';
import {
  KategoriSdmkCreateDTO, KategoriSdmkUpdateDTO,
  RumpunSdmkCreateDTO, RumpunSdmkUpdateDTO,
  SubRumpunSdmkCreateDTO, SubRumpunSdmkUpdateDTO,
  JenisSdmkCreateDTO, JenisSdmkUpdateDTO,
} from './sdmk.interface';

// KategoriSdmk
export const getAllKategori = (query: PaginationQuery) => repo.findManyKategori(query);
export const getKategoriById = async (id: string) => {
  const data = await repo.findKategoriById(id);
  if (!data) throw new Error('Data not found');
  return data;
};
export const createKategori = (dto: KategoriSdmkCreateDTO) => repo.createKategori(dto);
export const updateKategori = async (id: string, dto: KategoriSdmkUpdateDTO) => {
  await getKategoriById(id);
  return repo.updateKategori(id, dto);
};
export const deleteKategori = async (id: string) => {
  await getKategoriById(id);
  return repo.removeKategori(id);
};

// RumpunSdmk
export const getAllRumpun = (query: PaginationQuery) => repo.findManyRumpun(query);
export const getRumpunByKategori = (kategoriSdmkId: string) => repo.findRumpunByKategori(kategoriSdmkId);
export const getRumpunById = async (id: string) => {
  const data = await repo.findRumpunById(id);
  if (!data) throw new Error('Data not found');
  return data;
};
export const createRumpun = (dto: RumpunSdmkCreateDTO) => repo.createRumpun(dto);
export const updateRumpun = async (id: string, dto: RumpunSdmkUpdateDTO) => {
  await getRumpunById(id);
  return repo.updateRumpun(id, dto);
};
export const deleteRumpun = async (id: string) => {
  await getRumpunById(id);
  return repo.removeRumpun(id);
};

// SubRumpunSdmk
export const getAllSubRumpun = (query: PaginationQuery) => repo.findManySubRumpun(query);
export const getSubRumpunByRumpun = (rumpunSdmkId: string) => repo.findSubRumpunByRumpun(rumpunSdmkId);
export const getSubRumpunById = async (id: string) => {
  const data = await repo.findSubRumpunById(id);
  if (!data) throw new Error('Data not found');
  return data;
};
export const createSubRumpun = (dto: SubRumpunSdmkCreateDTO) => repo.createSubRumpun(dto);
export const updateSubRumpun = async (id: string, dto: SubRumpunSdmkUpdateDTO) => {
  await getSubRumpunById(id);
  return repo.updateSubRumpun(id, dto);
};
export const deleteSubRumpun = async (id: string) => {
  await getSubRumpunById(id);
  return repo.removeSubRumpun(id);
};

// JenisSdmk
export const getAllJenis = (query: PaginationQuery) => repo.findManyJenis(query);
export const getJenisBySubRumpun = (subRumpunSdmkId: string) => repo.findJenisBySubRumpun(subRumpunSdmkId);
export const getJenisById = async (id: string) => {
  const data = await repo.findJenisById(id);
  if (!data) throw new Error('Data not found');
  return data;
};
export const createJenis = (dto: JenisSdmkCreateDTO) => repo.createJenis(dto);
export const updateJenis = async (id: string, dto: JenisSdmkUpdateDTO) => {
  await getJenisById(id);
  return repo.updateJenis(id, dto);
};
export const deleteJenis = async (id: string) => {
  await getJenisById(id);
  return repo.removeJenis(id);
};
