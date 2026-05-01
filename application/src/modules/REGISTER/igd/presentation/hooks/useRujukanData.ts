import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { PasienRujukan } from "../../data/types/rujukan.types";
import { getRujukanData } from "../../domain/usecases/getRujukanData";
import { verifyRujukan } from "../../domain/usecases/verifyRujukan";

export function useRujukanData() {
  const [pasienData, setPasienData] = useState<PasienRujukan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getRujukanData();
      setPasienData(data);
    } catch (err) {
      console.error("Gagal fetch data rujukan:", err);
      toast.error("Terjadi kesalahan saat memuat data rujukan.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleVerify = async (id: string, idKunjungan: string) => {
    if (!id || !idKunjungan) return;
    try {
      await verifyRujukan(id, idKunjungan);
      
      const name = pasienData.find((p) => p.id === id)?.nama || "Pasien";
      setPasienData((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, status: "Terverifikasi", idKunjungan } : p,
        ),
      );
      toast.success(`Pasien ${name} berhasil diverifikasi!`);
    } catch (err) {
      console.error("Gagal verifikasi rujukan:", err);
      toast.error("Gagal memverifikasi data rujukan.");
    }
  };

  return { pasienData, isLoading, handleVerify };
}
