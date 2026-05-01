import { useRouter } from "next/navigation";
import { useState } from "react";
import { createPatient } from "../services/pasien.service";
import { Pasien } from "../types/pasien.type";

export const useCreatePatient = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (data: Pasien, onSuccess?: () => void) => {
    try {
      setIsSubmitting(true);

      await createPatient(data);

      if (onSuccess) {
        onSuccess();
      } else {
        // ✅ redirect setelah sukses jika tidak ada callback
        router.push("/master/pasien");
      }
    } catch (error) {
      console.error("Gagal simpan pasien:", error);
      alert("Gagal menyimpan data pasien");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { handleCreate, isSubmitting };
};
