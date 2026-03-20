import prisma from '../../../core/prisma';
import { Prisma } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';
import { DiklatEntity } from './diklat.interface';
import { PAGINATION } from '../../../shared/constants/pagination.constant';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<DiklatEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.diklat.findMany({
      skip,
      take: limit,
      orderBy: { tanggalAwalPelatihan: 'desc' },
      include: {
        pegawai: true
      }
    }),
    prisma.diklat.count()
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
  return await prisma.diklat.findMany({
    where: { idPegawai },
    include: {
      pegawai: true
    },
    orderBy: { tanggalAwalPelatihan: 'desc' }
  });
};

export const create = async (data: Prisma.DiklatCreateInput): Promise<DiklatEntity> => {
  return await prisma.diklat.create({
    data
  });
};

export const update = async (id: string, data: Prisma.DiklatUpdateInput): Promise<DiklatEntity> => {
  return await prisma.diklat.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<DiklatEntity> => {
  return await prisma.diklat.delete({
    where: { id }
  });
};
