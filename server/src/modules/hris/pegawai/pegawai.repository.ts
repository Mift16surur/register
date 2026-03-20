import prisma from '../../../core/prisma';
import { Prisma } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';
import { PegawaiEntity } from './pegawai.interface';
import { PAGINATION } from '../../../shared/constants/pagination.constant';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<PegawaiEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.pegawai.findMany({
      skip,
      take: limit,
      orderBy: { namaLengkap: 'asc' }
    }),
    prisma.pegawai.count()
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const findById = async (id: string): Promise<any> => {
  return await prisma.pegawai.findUnique({
    where: { id },
    include: {
      masterTempatLahir: true,
      masterAgama: true,
      alamatPegawai: true,
      pekerjaan: true
    }
  });
};

export const create = async (data: Prisma.PegawaiCreateInput): Promise<PegawaiEntity> => {
  return await prisma.pegawai.create({
    data
  });
};

export const update = async (id: string, data: Prisma.PegawaiUpdateInput): Promise<PegawaiEntity> => {
  return await prisma.pegawai.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<PegawaiEntity> => {
  return await prisma.pegawai.delete({
    where: { id }
  });
};
