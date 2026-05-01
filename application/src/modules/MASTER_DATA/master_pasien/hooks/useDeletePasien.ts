"use client";

import { useState } from "react";
import { deletePatient } from "../services/pasien.service";

export const useDeletePatient = () => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (id: string, onSuccess?: () => void) => {
    if (!confirm("Apakah Anda yakin ingin menghapus data pasien ini?")) {
      return;
    }

    try {
      setIsDeleting(true);
      await deletePatient(id);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Gagal hapus pasien:", error);
      alert("Terjadi kesalahan saat menghapus data pasien.");
    } finally {
      setIsDeleting(false);
    }
  };

  return { handleDelete, isDeleting };
};
