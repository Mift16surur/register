import prisma from '../../core/prisma';
import { Prisma, Dokter } from '@prisma/client';
import { PaginationQuery, PaginatedResult } from '../../shared/interfaces/pagination.interface';

export const findMany = async (query: PaginationQuery): Promise<PaginatedResult<any>> => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const where: Prisma.DokterWhereInput = {
    status: 1,
    OR: query.search ? [
      { nip: { contains: query.search, mode: 'insensitive' } },
      { 
        pegawai: { 
          namaLengkap: { contains: query.search, mode: 'insensitive' } 
        } 
      },
      { 
        masterSpesialis: { 
          desc: { contains: query.search, mode: 'insensitive' } 
        } 
      }
    ] : undefined,
  };

  const [data, total] = await Promise.all([
    prisma.dokter.findMany({
      where,
      skip,
      take: limit,
      include: {
        pegawai: {
          select: {
            namaLengkap: true,
            nik: true,
            jenisKelamin: true,
            tanggalLahir: true
          }
        },
        masterSpesialis: true
      },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.dokter.count({ where })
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

export const findById = async (id: string): Promise<any | null> => {
  return await prisma.dokter.findFirst({
    where: { id, status: 1 },
    include: {
      pegawai: true,
      masterSpesialis: true
    }
  });
};

export const create = async (data: Prisma.DokterCreateInput): Promise<Dokter> => {
  return await prisma.dokter.create({
    data
  });
};

export const update = async (id: string, data: Prisma.DokterUpdateInput): Promise<Dokter> => {
  return await prisma.dokter.update({
    where: { id },
    data
  });
};

export const remove = async (id: string): Promise<Dokter> => {
  return await prisma.dokter.update({
    where: { id },
    data: {
        status: 0,
        deletedDate: new Date()
    }
  });
};
