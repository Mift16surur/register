import { StatusKepegawaian } from '@prisma/client';

export interface PekerjaanEntity {
  id: string;
  idPegawai: string;
  mulaiKerja: Date | null;
  statusKepegawaian: StatusKepegawaian;
  jenisSdmkId: string | null;
  jabatanId: string | null;
  unitKerjaId: string | null;
  berhentiKerja: boolean | null;
  alasanBerhentiKerja: string | null;
}

export interface PekerjaanCreateDTO {
  idPegawai: string;
  mulaiKerja?: string;
  statusKepegawaian: StatusKepegawaian;
  jenisSdmkId?: string;
  jabatanId?: string;
  unitKerjaId?: string;
  berhentiKerja?: boolean;
  alasanBerhentiKerja?: string;
}

export interface PekerjaanUpdateDTO {
  idPegawai?: string;
  mulaiKerja?: string;
  statusKepegawaian?: StatusKepegawaian;
  jenisSdmkId?: string;
  jabatanId?: string;
  unitKerjaId?: string;
  berhentiKerja?: boolean;
  alasanBerhentiKerja?: string;
}
