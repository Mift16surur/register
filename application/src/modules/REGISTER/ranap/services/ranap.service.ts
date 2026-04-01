// services/ranap.service.ts
import { RanapPasien } from "../types/ranap.type";

let data: RanapPasien[] = [];

export const ranapService = {
  getAll: async () => data,

  create: async (payload: RanapPasien) => {
    data.push(payload);
  },

  updateStatus: async (id: string, status: RanapPasien["status"]) => {
    data = data.map((d) => (d.id === id ? { ...d, status } : d));
  },
};
