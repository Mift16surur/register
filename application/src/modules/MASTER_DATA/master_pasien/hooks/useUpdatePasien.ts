import { useState } from "react";
import { useRouter } from "next/navigation";
import { updatePatient } from "../services/pasien.service";
import { Pasien } from "../types/pasien.type";

export const useUpdatePatient = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();

  const handleUpdate = async (id: string, data: Pasien) => {
    try {
      setIsUpdating(true);

      await updatePatient(id, data);

      // redirect setelah update
      router.push("/master/pasien");
    } catch (error) {
      console.error("Gagal update pasien:", error);
      alert("Gagal update data pasien");
    } finally {
      setIsUpdating(false);
    }
  };

  return { handleUpdate, isUpdating };
};
