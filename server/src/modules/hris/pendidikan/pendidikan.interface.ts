import { StatusRecord } from '@prisma/client';

export interface PendidikanEntity {
  id: string;
  idPegawai: string;
  namaSekolah: string;
  jenjangPendidikanId: string;
  programStudi: string | null;
  akreditasi: string | null;
  noIjazah: string | null;
  tanggalKelulusan: Date | null;
  fileIjazah: string | null;
  status: StatusRecord;
}

export interface PendidikanCreateDTO {
  idPegawai: string;
  namaSekolah: string;
  jenjangPendidikanId: string;
  programStudi?: string;
  akreditasi?: string;
  noIjazah?: string;
  tanggalKelulusan?: string;
  fileIjazah?: string;
  status: StatusRecord;
}

export interface PendidikanUpdateDTO {
  idPegawai?: string;
  namaSekolah?: string;
  jenjangPendidikanId?: string;
  programStudi?: string;
  akreditasi?: string;
  noIjazah?: string;
  tanggalKelulusan?: string;
  fileIjazah?: string;
  status?: StatusRecord;
}
