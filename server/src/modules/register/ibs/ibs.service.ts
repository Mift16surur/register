import * as ibsRepository from './ibs.repository';
import { RegisterIbsCreateDTO, RegisterIbsQueryRequest, RegisterIbsResponse } from './ibs.interface';
import { PaginationQuery } from '../../../shared/interfaces/pagination.interface';
import { Prisma } from '@prisma/client';

export const getAllIbs = async (query: RegisterIbsQueryRequest): Promise<RegisterIbsResponse> => {
  const result = await ibsRepository.findMany(query as PaginationQuery);
  return {
    status: 200,
    message: 'Data berhasil diambil',
    data: result.data,
    total: result.meta.total,
    page: result.meta.page,
    limit: result.meta.limit,
  };
};

export const getIbsById = async (id: string) => {
  return await ibsRepository.findById(id);
};

export const createIbs = async (data: RegisterIbsCreateDTO) => {
  const formattedData: any = {
    idKunjungan: data.idKunjungan,
    diagnosa: data.diagnosa,
    jaminan: {
      connect: { id: data.idJaminan }
    },
    unit: {
      connect: { id: data.idRuangAsal }
    },
    dokter: {
      connect: { id: data.idDokter }
    },
    pasien: {
      connect: { noRM: data.noRm }
    },
    tindakanIbs: data.tindakanIbs ? {
      create: data.tindakanIbs.map((t) => ({
        tindakan: t.tindakan,
        puasa: new Date(t.puasa),
        jenisTindakan: t.jenisTindakan,
        waktuOperasi: new Date(t.waktuOperasi),
        konsulOperator: t.konsulOperator,
        konsulAnestesi: t.konsulAnestesi,
        keterangan: t.keterangan,
        operator: {
          connect: { id: t.idOperator }
        }
      }))
    } : undefined
  };
  return await ibsRepository.create(formattedData);
};

export const updateIbs = async (id: string, data: Partial<RegisterIbsCreateDTO>) => {
  const existing = await ibsRepository.findById(id);
  if (!existing) throw new Error('Data not found');

  const formattedData: any = {
    idKunjungan: data.idKunjungan,
    diagnosa: data.diagnosa,
    jaminan: data.idJaminan ? {
      connect: { id: data.idJaminan }
    } : undefined,
    unit: data.idRuangAsal ? {
      connect: { id: data.idRuangAsal }
    } : undefined,
    dokter: data.idDokter ? {
      connect: { id: data.idDokter }
    } : undefined,
    pasien: data.noRm ? {
      connect: { noRM: data.noRm }
    } : undefined,
  };
  return await ibsRepository.update(id, formattedData);
};

export const deleteIbs = async (id: string) => {
  const existing = await ibsRepository.findById(id);
  if (!existing) throw new Error('Data not found');
  return await ibsRepository.remove(id);
};
