// types/ranap.type.ts
export type RanapPasien = {
  id: string;
  nama: string;       // Nama pasien
  noRM: string;       // Nomor Rekam Medis
  idKunjungan: string;
  kategori?: string;  // Dewasa, Anak
  dpjp: string;       // Dokter Penanggung Jawab Pasien
  jaminan: string;    // BPJS, Umum, Asuransi Swasta
  bed: string;
  unit: string;       // Bangsal / Ruang
  diagnosa: string;
  tanggalMasuk: string;   // format: YYYY-MM-DD
  tanggalKeluar: string;  // format: YYYY-MM-DD, kosong jika masih dirawat
  tindakLanjut: string;   // Pulang, Rujuk, Meninggal, APS, dll
  los: number;            // Length of Stay (hari), dihitung otomatis
  status: "DIRAWAT" | "SELESAI";
};
