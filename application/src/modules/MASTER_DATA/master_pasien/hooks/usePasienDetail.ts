import { useEffect, useState } from "react";
import { getPatientById } from "../services/pasien.service";
import { Pasien } from "../types/pasien.type";

export const usePatientDetail = (id: string) => {
  const [data, setData] = useState<Pasien | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    getPatientById(id)
      .then(setData)
      .finally(() => setIsLoading(false));
  }, [id]);

  return { data, isLoading };
};
