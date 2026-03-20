import prisma from '../../../core/prisma';
import { Prisma } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';
import { PendidikanEntity } from './pendidikan.interface';
import { PAGINATION } from '../../../shared/constants/pagination.constant';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<PendidikanEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.pendidikan.findMany({
      skip,
      take: limit,
      orderBy: { tanggalKelulusan: 'desc' },
      include: {
        pegawai: true,
        masterPendidikan: true
      }
    }),
    prisma.pendidikan.count()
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

export const findByIdPegawai = async (idPegawai: string): Promise<any> => {
  return await prisma.pendidikan.findMany({
    where: { idPegawai },
    include: {
      pegawai: true,
      masterPendidikan: true
    },
    orderBy: { tanggalKelulusan: 'desc' }
  });
};

export const create = async (data: Prisma.PendidikanCreateInput): Promise<PendidikanEntity> => {
  return await prisma.pendidikan.create({
    data
  });
};

export const update = async (id: string, data: Prisma.PendidikanUpdateInput): Promise<PendidikanEntity> => {
  return await prisma.pendidikan.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<PendidikanEntity> => {
  return await prisma.pendidikan.delete({
    where: { id }
  });
};
