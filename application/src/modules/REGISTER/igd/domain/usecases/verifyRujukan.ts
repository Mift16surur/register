// domain/usecases/verifyRujukan.ts

import { rujukanRepository } from "../../data/repositories/rujukan.repository";

export const verifyRujukan = async (id: string, idKunjungan: string) => {
  if (!id) throw new Error("ID Rujukan tidak valid");
  if (!idKunjungan) throw new Error("ID Kunjungan tidak valid");

  return await rujukanRepository.verify(id, idKunjungan);
};
