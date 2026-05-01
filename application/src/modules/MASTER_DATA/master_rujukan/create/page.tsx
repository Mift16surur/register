// create/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import FormRujukan from "../components/form/FormRujukan";
import { useMasterRujukan } from "../hooks/useMasterRujukan";

export default function CreateRujukanPage() {
  const router = useRouter();
  const { handleAdd } = useMasterRujukan([]);

  const handleSubmit = async (data: any) => {
    const payload = {
      ...data,
      status: data.status === "Aktif" ? 1 : 0,
    };

    handleAdd(payload);

    toast.success("Data berhasil ditambahkan");

    router.push("/master/rujukan");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Tambah Rujukan</h1>

      <FormRujukan onSubmit={handleSubmit} />
    </div>
  );
}
