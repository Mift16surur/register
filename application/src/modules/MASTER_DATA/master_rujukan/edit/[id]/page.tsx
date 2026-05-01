// edit/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import FormRujukan from "../../components/form/FormRujukan";
import { useMasterRujukan } from "../../hooks/useMasterRujukan";
import { dummyData } from "@/modules/REGISTER/igd/data/dummyData";

export default function EditRujukanPage() {
  const { id } = useParams();
  const router = useRouter();

  const { handleEdit } = useMasterRujukan(dummyData);

  // 🔍 Ambil data berdasarkan ID
  const existing = dummyData.find((item) => item.id === id);

  if (!existing) {
    return <div className="p-6">Data tidak ditemukan</div>;
  }

  // 🔄 Mapping data ke form
  const defaultValues = {
    kode: existing.kode,
    nama: existing.nama,
    noTelp: existing.noTelp,
    marketingArea: existing.marketingArea,
    kabupaten: existing.kabupaten,
    kecamatan: existing.kecamatan,
    koordinat: existing.koordinat,
    status: existing.status === 1 ? "Aktif" : "Non-Aktif",
    alamat: existing.alamat,
  };

  // ✅ Submit edit
  const handleSubmit = (data: any) => {
    const payload = {
      ...existing,
      ...data,
      status: data.status === "Aktif" ? 1 : 0,
    };

    handleEdit(payload);

    toast.success("Data berhasil diupdate");

    router.push("/master/rujukan");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Rujukan</h1>

      <FormRujukan onSubmit={handleSubmit} defaultValues={defaultValues} />
    </div>
  );
}
