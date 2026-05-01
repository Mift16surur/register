export interface EmergencyContact {
  nama: string;
  hubungan: string;
  no_hp: string;
}

export interface Pasien {
  id?: string;
  noRM: string;
  namaPasien: string;
  nik: string;
  tanggalLahir: string;
  umur: number;
  jenisKelamin: string;
  provinsi: string;
  kota: string;
  kecamatan: string;
  kelurahan: string;
  alamatLengkap: string;
  jaminan: string;
  noAsuransi: string;
  status: number;
}
