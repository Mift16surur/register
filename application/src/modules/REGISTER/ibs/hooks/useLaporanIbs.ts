// hooks/useLaporanIbs.ts
import { useEffect, useState } from "react";
import { ibsService } from "../services/ibs.service";

export const useLaporanIbs = () => {
  const [data, setData] = useState<any[]>([]);

  const fetch = async () => {
    const res = await ibsService.getAll();
    setData(res);
  };

  useEffect(() => {
    fetch();
  }, []);

  return { data };
};
