// src/modules/REGISTER/ibs/types/ibs.type.ts

export type IBSRencanaOperasi = {
  id: string;
  namaPasien: string;
  idKunjungan?: string;
  jaminan?: string;
  asalRuangan?: string;
  diagnosa: string;
  dpjp: string;
  rencanaTindakan: string;
  waktuPuasa?: string;
  lamaPuasa?: string;
  operator?: string;
  jenisTindakan?: string;
  waktuOperasi: string;
  konsulOperator?: string;
  konsulAnestesi?: string;
  keterangan?: string;
  umur?: number;
  jenisKelamin?: string;
  status: "RENCANA" | "TRANSIT" | "OPERASI" | "TUNDA" | "BATAL" | "RECOVERY" | "SELESAI";
  noRm?: string;
  tindakanRiil?: string;
  jenisAnestesi?: string;
  ruangOk?: string;
  hasLaporanOperasi?: boolean;
  hasLaporanAnestesi?: boolean;
};
