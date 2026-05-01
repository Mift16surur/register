// domain/usecases/getRujukanData.ts

import { rujukanRepository } from "../../data/repositories/rujukan.repository";
import { PasienRujukan } from "../../data/types/rujukan.types";

export const getRujukanData = async (): Promise<PasienRujukan[]> => {
  const data = await rujukanRepository.getAll();

  // 🔄 Transform ke format rujukan
  return data.map((item: any): PasienRujukan => ({
    id: item.id,
    nama: item.namaPasien ?? "-",
    tanggalMasuk: item.createdAt ? new Date(item.createdAt).toLocaleDateString("id-ID") : "-",
    nik: item.nik ?? "-",
    instansi: item.instalasiPerujuk ?? "-",
    waktu: item.createdAt ?? "-",
    status: item.idKunjungan ? "Terverifikasi" : "Belum Verifikasi",
    idKunjungan: item.idKunjungan ?? "",
    sumber: "perujuk",
    kondisi: item.kondisiPasien ?? "-",
    riwayatTerapi: item.riwayatTerapi ?? "-",
    petugasPerujuk: item.petugasPerujuk ?? "-",
    noHp: item.noHp ?? "-",
    ratting: item.ratting ?? 0,
  }));
};
