// ─────────────────────────────────────────────
// Types: Pasien Rujukan
// ─────────────────────────────────────────────

export interface PasienRujukan {
  id: string;
  nama: string;
  nik: string;
  instansi: string | null;
  kondisi: string | null;
  waktu: string;
  status: "Terverifikasi" | "Belum Verifikasi";
  idKunjungan: string;
  sumber: "perujuk" | "daftar";
  tanggalMasuk: string;
  riwayatTerapi: string | null;
  petugasPerujuk: string | null;
  noHp: string | null;
  ratting: number | null;
}

export type TabType = "belum" | "sudah" | "semua";

export const ITEMS_PER_PAGE = 10;
