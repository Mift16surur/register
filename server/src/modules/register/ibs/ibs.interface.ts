import { RegisterIbs, StatusOperasi } from '@prisma/client';

export interface TindakanIbsCreateDTO {
  tindakan: string;
  puasa: string;
  idOperator: string;
  jenisTindakan: 'Baru' | 'Revisi';
  waktuOperasi: string;
  konsulOperator: 'ACC' | 'Tidak_ACC' | 'Tunda' | 'Belum_konsul' | 'Konsul_belum_dijawab';
  konsulAnestesi: 'ACC' | 'Tidak_ACC' | 'Tunda' | 'Belum_konsul' | 'Konsul_belum_dijawab' | 'Local' | 'Non_GA';
  keterangan: string;
}

export interface RegisterIbsCreateDTO {
  noRm: string;
  idKunjungan: string;
  idJaminan: string;
  idRuangAsal: string;
  diagnosa: string;
  idDokter: string;
  statusOp?: StatusOperasi;
  tindakanIbs?: TindakanIbsCreateDTO[];
  status?: number;
}

export interface RegisterIbsUpdateDTO extends Partial<RegisterIbsCreateDTO> {}

export interface RegisterIbsQueryRequest {
  page?: number;
  limit?: number;
  search?: string;
  statusOp?: StatusOperasi;
}

export interface RegisterIbsResponse {
  status: number;
  message: string;
  data: any[];
  total: number;
  page: number;
  limit: number;
}
