// services/ibs.service.ts

import { IBSRencanaOperasi } from "../types/ibs.type";

let dummyData: IBSRencanaOperasi[] = [
  {
    id: "1",
    namaPasien: "Budi",
    diagnosa: "Apendisitis",
    dpjp: "Dr. Andi",
    rencanaTindakan: "Operasi Usus",
    waktuOperasi: "2026-01-01",
    status: "RENCANA",
  },
];

export const ibsService = {
  getAll: async (): Promise<IBSRencanaOperasi[]> => {
    return new Promise((res) => setTimeout(() => res(dummyData), 300));
  },

  create: async (data: IBSRencanaOperasi) => {
    dummyData.push(data);
    return data;
  },

  updateStatus: async (id: string, status: IBSRencanaOperasi["status"]) => {
    dummyData = dummyData.map((d) => (d.id === id ? { ...d, status } : d));
  },
};
