// hooks/useRanap.ts
import { useEffect, useState } from "react";
import { ranapService } from "../services/ranap.service";
import { RanapPasien } from "../types/ranap.type";

export const useRanap = () => {
  const [data, setData] = useState<RanapPasien[]>([]);

  const fetch = async () => {
    const res = await ranapService.getAll();
    setData([...res]);
  };

  const create = async (payload: RanapPasien) => {
    await ranapService.create(payload);
    fetch();
  };

  const selesai = async (id: string) => {
    await ranapService.updateStatus(id, "SELESAI");
    fetch();
  };

  useEffect(() => {
    fetch();
  }, []);

  return {
    data,
    create,
    selesai,
    dirawat: data.filter((d) => d.status === "DIRAWAT"),
    selesaiList: data.filter((d) => d.status === "SELESAI"),
  };
};
