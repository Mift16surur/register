import prisma from '../../core/prisma';
import { PaginationQuery, PaginatedResult } from '../../shared/interfaces/pagination.interface';
import { PAGINATION } from '../../shared/constants/pagination.constant';
import {
  KategoriSdmkEntity, KategoriSdmkCreateDTO, KategoriSdmkUpdateDTO,
  RumpunSdmkEntity, RumpunSdmkCreateDTO, RumpunSdmkUpdateDTO,
  SubRumpunSdmkEntity, SubRumpunSdmkCreateDTO, SubRumpunSdmkUpdateDTO,
  JenisSdmkEntity, JenisSdmkCreateDTO, JenisSdmkUpdateDTO,
} from './sdmk.interface';

// ──────────────────────────────────────────────
// KategoriSdmk
// ──────────────────────────────────────────────
export const findManyKategori = async (query: PaginationQuery): Promise<PaginatedResult<KategoriSdmkEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.kategoriSdmk.findMany({ skip, take: limit, orderBy: { id: 'asc' } }),
    prisma.kategoriSdmk.count(),
  ]);
  return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
};

export const findKategoriById = (id: string) => prisma.kategoriSdmk.findUnique({ where: { id } });
export const createKategori = (data: KategoriSdmkCreateDTO) => prisma.kategoriSdmk.create({ data });
export const updateKategori = (id: string, data: KategoriSdmkUpdateDTO) => prisma.kategoriSdmk.update({ where: { id }, data });
export const removeKategori = (id: string) => prisma.kategoriSdmk.delete({ where: { id } });

// ──────────────────────────────────────────────
// RumpunSdmk
// ──────────────────────────────────────────────
export const findManyRumpun = async (query: PaginationQuery): Promise<PaginatedResult<RumpunSdmkEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.rumpunSdmk.findMany({ skip, take: limit, orderBy: { id: 'asc' } }),
    prisma.rumpunSdmk.count(),
  ]);
  return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
};

export const findRumpunByKategori = (kategoriSdmkId: string) =>
  prisma.rumpunSdmk.findMany({ where: { kategoriSdmkId }, orderBy: { id: 'asc' } });
export const findRumpunById = (id: string) => prisma.rumpunSdmk.findUnique({ where: { id } });
export const createRumpun = (data: RumpunSdmkCreateDTO) => prisma.rumpunSdmk.create({ data });
export const updateRumpun = (id: string, data: RumpunSdmkUpdateDTO) => prisma.rumpunSdmk.update({ where: { id }, data });
export const removeRumpun = (id: string) => prisma.rumpunSdmk.delete({ where: { id } });

// ──────────────────────────────────────────────
// SubRumpunSdmk
// ──────────────────────────────────────────────
export const findManySubRumpun = async (query: PaginationQuery): Promise<PaginatedResult<SubRumpunSdmkEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.subRumpunSdmk.findMany({ skip, take: limit, orderBy: { id: 'asc' } }),
    prisma.subRumpunSdmk.count(),
  ]);
  return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
};

export const findSubRumpunByRumpun = (rumpunSdmkId: string) =>
  prisma.subRumpunSdmk.findMany({ where: { rumpunSdmkId }, orderBy: { id: 'asc' } });
export const findSubRumpunById = (id: string) => prisma.subRumpunSdmk.findUnique({ where: { id } });
export const createSubRumpun = (data: SubRumpunSdmkCreateDTO) => prisma.subRumpunSdmk.create({ data });
export const updateSubRumpun = (id: string, data: SubRumpunSdmkUpdateDTO) => prisma.subRumpunSdmk.update({ where: { id }, data });
export const removeSubRumpun = (id: string) => prisma.subRumpunSdmk.delete({ where: { id } });

// ──────────────────────────────────────────────
// JenisSdmk
// ──────────────────────────────────────────────
export const findManyJenis = async (query: PaginationQuery): Promise<PaginatedResult<JenisSdmkEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.jenisSdmk.findMany({ skip, take: limit, orderBy: { id: 'asc' } }),
    prisma.jenisSdmk.count(),
  ]);
  return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
};

export const findJenisBySubRumpun = (subRumpunSdmkId: string) =>
  prisma.jenisSdmk.findMany({ where: { subRumpunSdmkId }, orderBy: { id: 'asc' } });
export const findJenisById = (id: string) => prisma.jenisSdmk.findUnique({ where: { id } });
export const createJenis = (data: JenisSdmkCreateDTO) => prisma.jenisSdmk.create({ data });
export const updateJenis = (id: string, data: JenisSdmkUpdateDTO) => prisma.jenisSdmk.update({ where: { id }, data });
export const removeJenis = (id: string) => prisma.jenisSdmk.delete({ where: { id } });
