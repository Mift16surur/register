// domain/entities/igd.entity.ts

export interface IgdEntity {
  id: string;
  idKunjungan?: string;

  // status
  statusHapus?: boolean;
  statusBatal?: boolean;
  tindakLanjut?: string;

  // pasien
  noRM: string;
  namaPasien: string;
  nik?: string;
  umur?: number;
  jenisKelamin?: string;

  // registrasi
  tanggalRegistrasi?: string;
  dokter?: string;
  diagnosa?: string;
  ruangan?: string;

  // rujukan
  isReferral?: boolean;
  referralFrom?: string;
}
