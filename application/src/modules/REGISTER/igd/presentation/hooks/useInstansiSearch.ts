import { useState, useEffect, useMemo } from "react";
import { getRujukan } from "@/modules/MASTER_DATA/master_rujukan/services/rujukanService";


export function useInstansiSearch() {
  const [data, setData] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);

  // ✅ FETCH DATA DARI MASTER RUJUKAN
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getRujukan();

        // sesuaikan struktur API
        const result = res.data || res;

        setData(result);
      } catch (err) {
        console.error("Gagal ambil instansi:", err);
      }
    };

    fetch();
  }, []);

  // ✅ FILTER BERDASARKAN QUERY
  const filtered = useMemo(() => {
    if (!query) return [];

    return data.filter((item) =>
      item.nama?.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query, data]);

  const handleSelect = (item: any) => {
    setSelected(item);
    setQuery(item.nama);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSelected(null);
    setQuery("");
   
  };

  return {
    query,
    setQuery,
    selected,
    isOpen,
    setIsOpen,
    filtered,
    handleSelect,
    handleClear,
  };
}
