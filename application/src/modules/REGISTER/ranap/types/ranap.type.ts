// types/ranap.type.ts
export type RanapPasien = {
  id: string;
  nama: string;
  diagnosa: string;
  unit: string;
  status: "DIRAWAT" | "SELESAI";
};
