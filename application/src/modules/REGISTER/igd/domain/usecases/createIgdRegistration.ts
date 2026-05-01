// domain/usecases/createIgdRegistration.ts

import { igdRepository } from "../../data/repositories/igd.repository";
import { IgdEntity } from "../entities/igd.entity";

export const createIgdRegistration = async (payload: Partial<IgdEntity>) => {
  // 🔥 VALIDASI BISNIS
  if (!payload.namaPasien) {
    throw new Error("Nama pasien wajib diisi");
  }

  if (!payload.noRM) {
    throw new Error("No RM wajib diisi");
  }

  // bisa tambah validasi lain
  return await igdRepository.create(payload);
};
