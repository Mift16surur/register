import { Dokter } from '@prisma/client';

export interface DokterCreateDTO {
  nip: string;
  idSpesialis: string;
  status?: number;
}

export interface DokterUpdateDTO extends Partial<DokterCreateDTO> {}

export interface DokterQueryRequest {
  page?: number;
  limit?: number;
  search?: string;
}

export interface DokterResponse {
  status: number;
  message: string;
  data: any[];
  total: number;
  page: number;
  limit: number;
}
