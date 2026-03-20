import prisma from '../../../core/prisma';
import { Prisma } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../../shared/interfaces/pagination.interface';
import { PekerjaanEntity } from './pekerjaan.interface';
import { PAGINATION } from '../../../shared/constants/pagination.constant';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<PekerjaanEntity>> => {
  const page = Number(query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = Number(query.limit) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.pekerjaan.findMany({
      skip,
      take: limit,
      orderBy: { mulaiKerja: 'desc' },
      include: {
        pegawai: true,
        jenisSdmk: true,
        masterJabatan: true,
        masterUnit: true
      }
    }),
    prisma.pekerjaan.count()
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
  return await prisma.pekerjaan.findMany({
    where: { idPegawai },
    include: {
      pegawai: true,
      jenisSdmk: true,
      masterJabatan: true,
      masterUnit: true
    },
    orderBy: { mulaiKerja: 'desc' }
  });
};

export const create = async (data: Prisma.PekerjaanCreateInput): Promise<PekerjaanEntity> => {
  return await prisma.pekerjaan.create({
    data
  });
};

export const update = async (id: string, data: Prisma.PekerjaanUpdateInput): Promise<PekerjaanEntity> => {
  return await prisma.pekerjaan.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<PekerjaanEntity> => {
  return await prisma.pekerjaan.delete({
    where: { id }
  });
};
