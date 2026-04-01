// src/modules/REGISTER/ibs/types/ibs.type.ts

export type IBSRencanaOperasi = {
  id: string;
  namaPasien: string;
  diagnosa: string;
  dpjp: string;
  rencanaTindakan: string;
  waktuOperasi: string;
  status: "RENCANA" | "OPERASI" | "RECOVERY" | "SELESAI";
};
