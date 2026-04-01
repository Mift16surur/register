import { useRencanaOperasi } from "./useRencanaOperasi";

export const usePasienOperasi = () => {
  const { data } = useRencanaOperasi();

  return {
    rencana: data.filter((d) => d.status === "RENCANA"),
    operasi: data.filter((d) => d.status === "OPERASI"),
    recovery: data.filter((d) => d.status === "RECOVERY"),
    selesai: data.filter((d) => d.status === "SELESAI"),
  };
};
