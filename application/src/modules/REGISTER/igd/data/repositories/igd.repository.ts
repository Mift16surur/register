// data/repositories/igd.repository.ts

import { igdService, IgdRegistration } from "../services/igd.service";

// (Optional) kalau nanti kamu punya entity domain
// import { IgdEntity } from "../../domain/entities/igd.entity";

export const igdRepository = {
  // 🔹 GET ALL
  getAll: async (): Promise<IgdRegistration[]> => {
    const data = await igdService.getAll();

    // Mapping (kalau perlu transform)
    return data.map(mapToIgdEntity);
  },

  // 🔹 GET BY ID
  getById: async (id: string): Promise<IgdRegistration> => {
    const data = await igdService.getById(id);
    return mapToIgdEntity(data);
  },

  // 🔹 CREATE
  create: async (payload: Partial<IgdRegistration>) => {
    return await igdService.create(payload);
  },

  // 🔹 UPDATE
  update: async (id: string, payload: Partial<IgdRegistration>) => {
    return await igdService.update(id, payload);
  },

  // 🔹 DELETE
  delete: async (id: string) => {
    return await igdService.delete(id);
  },

  // 🔹 IMPORT FILE
  importFile: async (file: File) => {
    return await igdService.importFile(file);
  },

  // 🔹 VERIFY RUJUKAN
  verifyRujukan: async (idKunjungan: string) => {
    const data = await igdService.verifyRujukan(idKunjungan);
    return data;
  },
};

// 🔄 Mapping API → Entity
const mapToIgdEntity = (data: any): IgdRegistration => {
  return {
    id: data.id,
    idKunjungan: data.idKunjungan,

    // Patient
    noRM: data.noRM,
    namaPasien: data.namaPasien,
    nik: data.nik,
    tanggalLahir: data.tanggalLahir,
    umur: data.umur,
    jenisKelamin: data.jenisKelamin,

    // Registrasi
    tanggalRegistrasi: data.tanggalRegistrasi,
    tanggalPulang: data.tanggalPulang,
    jaminan: data.jaminan,
    dokter: data.dokter,
    poliklinik: data.poliklinik,
    diagnosa: data.diagnosa,
    instalasi: data.instalasi,
    bed: data.bed,
    ruangan: data.ruangan,

    // Status
    statusHapus: data.statusHapus,
    statusBatal: data.statusBatal,
    tindakLanjut: data.tindakLanjut,

    // Referral
    isReferral: data.isReferral,
    referralFrom: data.referralFrom,
  };
};