// domain/usecases/getIgdPatients.ts

import { igdRepository } from "../../data/repositories/igd.repository";
import { IgdEntity } from "../entities/igd.entity";

export const getIgdPatients = async (): Promise<IgdEntity[]> => {
  const data = await igdRepository.getAll();

  // bisa tambahkan logic di sini kalau perlu
  return data;
};
