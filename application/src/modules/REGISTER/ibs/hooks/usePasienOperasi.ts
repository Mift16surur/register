import { useRencanaOperasi } from "./useRencanaOperasi";

export const usePasienOperasi = () => {
  const { data, refresh } = useRencanaOperasi();

  return {
    rencana: data.filter((d) => ["RENCANA", "TRANSIT", "TUNDA", "BATAL"].includes(d.status)),
    operasi: data.filter((d) => d.status === "OPERASI"),
    recovery: data.filter((d) => d.status === "RECOVERY"),
    selesai: data.filter((d) => d.status === "SELESAI"),
    refresh,
  };
};
