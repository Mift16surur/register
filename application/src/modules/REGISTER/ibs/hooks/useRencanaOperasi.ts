import { useEffect, useState } from "react";
import { ibsService } from "../services/ibs.service";
import { IBSRencanaOperasi } from "../types/ibs.type";

export const useRencanaOperasi = () => {
  const [data, setData] = useState<IBSRencanaOperasi[]>([]);

  const fetchData = async () => {
    const res = await ibsService.getAll();
    setData(res);
  };

  const create = async (payload: IBSRencanaOperasi) => {
    await ibsService.create(payload);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, create, refresh: fetchData };
};
