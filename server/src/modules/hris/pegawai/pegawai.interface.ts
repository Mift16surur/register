import { JenisKelamin, StatusRecord } from '@prisma/client';

export interface PegawaiEntity {
  id: string;
  nik: string;
  namaLengkap: string;
  tempatLahirId: string | null;
  tanggalLahir: Date;
  jenisKelamin: JenisKelamin;
  agamaId: string | null;
  fileKTP: string | null;
  status: StatusRecord;
  nip: string | null;
  npk: string | null;
  idBiometric: string | null;
}

export interface PegawaiCreateDTO {
  nik: string;
  namaLengkap: string;
  tempatLahirId?: string;
  tanggalLahir: string; 
  jenisKelamin: JenisKelamin;
  agamaId?: string;
  fileKTP?: string;
  status: StatusRecord;
  nip?: string;
  npk?: string;
  idBiometric?: string;
}

export interface PegawaiUpdateDTO {
  nik?: string;
  namaLengkap?: string;
  tempatLahirId?: string;
  tanggalLahir?: string;
  jenisKelamin?: JenisKelamin;
  agamaId?: string;
  fileKTP?: string;
  status?: StatusRecord;
  nip?: string;
  npk?: string;
  idBiometric?: string;
}
