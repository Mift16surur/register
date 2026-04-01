// hooks/use-master-rujukan.ts
import { useState, useMemo, useEffect } from "react";
import { RujukanItem } from "@/modules/REGISTER/igd/data/dummyData";

const STORAGE_KEY = "master_rujukan";

export const useMasterRujukan = (initialData: RujukanItem[]) => {
  const [data, setData] = useState<RujukanItem[]>(initialData);
  const [searchTerm, setSearchTerm] = useState("");

  // Load dari localStorage setelah hydration selesai
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setData(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  // Sync ke localStorage setiap kali data berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kode.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, data]);

  const handleAdd = (item: any) => {
    setData((prev) => [...prev, { ...item, id: Date.now() }]);
  };

  const handleEdit = (updatedItem: RujukanItem) => {
    setData((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
  };

  const handleDelete = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      setData((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return {
    searchTerm,
    setSearchTerm,
    filteredData,
    handleAdd,
    handleEdit,
    handleDelete,
  };
};
