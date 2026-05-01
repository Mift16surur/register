import { useState, useMemo, useEffect } from "react";
import { getRujukan, createRujukan, updateRujukan, deleteRujukan } from "@/modules/MASTER_DATA/master_rujukan/services/rujukanService"; 
import { toast } from "sonner";

export const useMasterRujukan = () => {
  const [data, setData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [filterKecamatan, setFilterKecamatan] = useState("Semua");
  const [filterKota, setFilterKota] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [isLoading, setIsLoading] = useState(false);

  // ✅ FETCH DATA DARI API
  const fetchData = async () => {
    try {
      setIsLoading(true);
      // 🔥 Kita ambil data dengan limit besar agar client-side filter & pagination jalan sempurna
      const res = await getRujukan({ limit: 1000 });

      // ⚠️ cek struktur response backend
      const result = res.data || res;

      setData(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Gagal fetch data:", error);
      toast.error("Gagal mengambil data dari server");
    } finally {
      setIsLoading(false);
    }
  };

  // Load dari localStorage setelah hydration selesai
  useEffect(() => {
    fetchData();
  }, []);

  // ✅ EXTRACT UNIQUE VALUES FOR FILTERS
  const uniqueRegions = useMemo(() => {
    const kecamatans = new Set<string>();
    const kotas = new Set<string>();
    
    data.forEach(item => {
      if (item.kecamatan) kecamatans.add(item.kecamatan);
      if (item.kota) kotas.add(item.kota);
    });

    return {
      kecamatans: Array.from(kecamatans).sort(),
      kotas: Array.from(kotas).sort(),
    };
  }, [data]);

  // ✅ FILTER
  const filteredData = useMemo(() => {
    const s = searchTerm.toLowerCase();
    return data.filter((item) => {
      // 1. Search Match
      const searchMatch = 
        item.nama?.toLowerCase()?.includes(s) ||
        item.alamat?.toLowerCase()?.includes(s) ||
        item.kota?.toLowerCase()?.includes(s) ||
        item.kecamatan?.toLowerCase()?.includes(s);

      // 2. Category Match (Keyword logic)
      let categoryMatch = true;
      if (filterCategory !== "Semua") {
        const cat = filterCategory.toLowerCase();
        if (cat === "rsu") {
          // Special case for RSU: check for RSU, Rumah Sakit, RS
          categoryMatch = 
            item.nama?.toLowerCase()?.includes("rsu") || 
            item.nama?.toLowerCase()?.includes("rumah sakit") || 
            item.nama?.toLowerCase()?.includes(" rs ");
        } else {
          categoryMatch = item.nama?.toLowerCase()?.includes(cat);
        }
      }

      // 3. Region Match
      const kecamatanMatch = filterKecamatan === "Semua" || item.kecamatan === filterKecamatan;
      const kotaMatch = filterKota === "Semua" || item.kota === filterKota;

      return searchMatch && categoryMatch && kecamatanMatch && kotaMatch;
    });
  }, [searchTerm, filterCategory, filterKecamatan, filterKota, data]);

  // Reset page ke 1 jika search atau data berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCategory, filterKecamatan, filterKota, data]);

  // ✅ PAGINATION LOGIC
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const totalItems = filteredData.length;

  const handleAdd = async (payload: any) => {
    try {
      const res = await createRujukan(payload);
      if (res) {
        toast.success("Data instansi berhasil ditambahkan!");
        await fetchData(); // refresh data
        return true;
      }
      return false;
    } catch (error: any) {
      console.error("Gagal tambah:", error);
      const msg = error.response?.data?.message || "Gagal menambah data instansi";
      toast.error(msg);
      return false;
    }
  };

  const handleUpdate = async (item: any) => {
    try {
      const res = await updateRujukan(item.id, item);
      if (res) {
        toast.success("Data instansi berhasil diperbarui!");
        await fetchData();
        return true;
      }
      return false;
    } catch (error: any) {
      console.error("Gagal update:", error);
      const msg = error.response?.data?.message || "Gagal memperbarui data instansi";
      toast.error(msg);
      return false;
    }
  };

  const handleDelete = async (id: string | number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus data ini?")) return;
    try {
      await deleteRujukan(id as any);
      toast.success("Data instansi berhasil dihapus!");
      await fetchData();
    } catch (error: any) {
      console.error("Gagal hapus:", error);
      toast.error("Gagal menghapus data instansi");
    }
  };

  return {
    data,
    filteredData: paginatedData,
    originalFilteredData: filteredData,
    searchTerm,
    setSearchTerm,
    filterCategory,
    setFilterCategory,
    filterKecamatan,
    setFilterKecamatan,
    filterKota,
    setFilterKota,
    uniqueRegions,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    totalPages,
    totalItems,
    isLoading,
    handleAdd,
    handleUpdate,
    handleDelete,
  };
};

