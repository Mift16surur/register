import { rujukanService } from "../services/rujukan.service";

export const rujukanRepository = {
  getAll: async () => {
    return await rujukanService.getAll();
  },
  verify: async (id: string, idKunjungan: string) => {
    return await rujukanService.verify(id, idKunjungan);
  }
};
