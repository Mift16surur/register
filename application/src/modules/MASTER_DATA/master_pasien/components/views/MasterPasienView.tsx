"use client";

import React, { useState } from "react";
import {
  UserPlus,
  Search,
  Filter,
  Download,
  Users,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { getPatients } from "../../services/pasien.service";
import PasienTable from "../ui/PasienTable";
import PasienModal from "../ui/PasienModal";
import { usePatients } from "../../hooks/usePasien";
import { useCreatePatient } from "../../hooks/useCreatePasien";

export default function MasterPasienView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const { 
    data, 
    loading, 
    refresh, 
    currentPage, 
    setCurrentPage, 
    totalItems, 
    itemsPerPage, 
    setSearch, 
  } = usePatients();
  const { handleCreate, isSubmitting } = useCreatePatient();

  const handleRegistrationSuccess = () => {
    setIsModalOpen(false);
    refresh();
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      toast.info("Menyiapkan data untuk diekspor...");

      // Fetch all data matching search term with a high limit
      const response = await getPatients({ search: searchTerm, limit: 10000 });
      const allPatients = response.data;

      if (!allPatients || allPatients.length === 0) {
        toast.error("Tidak ada data untuk diekspor");
        return;
      }

      // Excel Construction
      const worksheetData = allPatients.map((p: any) => ({
        "No. RM": p.noRM,
        "Nama Pasien": p.namaPasien,
        NIK: p.nik,
        "Jenis Kelamin": p.jenisKelamin,
        "Tanggal Lahir": p.tanggalLahir,
        Umur: p.umur,
        Jaminan: p.jaminan,
        "No. Asuransi": p.noAsuransi,
        Alamat: `${p.alamatLengkap}, ${p.kelurahan}, ${p.kecamatan}, ${p.kota}, ${p.provinsi}`,
        Status: Number(p.status) === 1 ? "Aktif" : "Non-Aktif",
      }));

      const worksheet = XLSX.utils.json_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pasien");

      // Set column widths for better readability
      const wscols = [
        { wch: 15 }, // No. RM
        { wch: 30 }, // Nama Pasien
        { wch: 20 }, // NIK
        { wch: 15 }, // Jenis Kelamin
        { wch: 15 }, // Tanggal Lahir
        { wch: 8 },  // Umur
        { wch: 15 }, // Jaminan
        { wch: 20 }, // No. Asuransi
        { wch: 50 }, // Alamat
        { wch: 12 }, // Status
      ];
      worksheet["!cols"] = wscols;

      // Trigger Download
      const timestamp = new Date().toISOString().split("T")[0];
      XLSX.writeFile(workbook, `Master_Pasien_${timestamp}.xlsx`);

      toast.success("Data berhasil diekspor ke Excel!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Gagal mengekspor data");
    } finally {
      setIsExporting(false);
    }
  };

  // 2. SEARCH DEBOUNCE
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(searchTerm);
      setCurrentPage(1); // Reset to first page on search
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, setSearch, setCurrentPage]);

  // 3. STATS LOGIC
  const stats = React.useMemo(() => {
    return {
      total: totalItems || 0,
      active: data.filter((p) => Number(p.status) === 1).length,
      inactive: data.filter((p) => Number(p.status) === 0).length,
    };
  }, [totalItems, data]);

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 pt-2 pb-6 px-6 lg:px-10 space-y-4">
      {/* 1. Top Header Section with Stats Quick Look */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Master Pasien
          </h1>

          <div className="bg-white dark:bg-slate-900 p-2 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm inline-flex items-center">
            {/* Item 1 */}
            <div className="px-6 py-3 flex flex-col">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                Total Pasien
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white leading-none">
                {stats.total}
              </span>
            </div>

            <div className="w-px h-10 bg-slate-100 dark:bg-slate-800" />

            {/* Item 2 */}
            <div className="px-6 py-3 flex flex-col">
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-0.5">
                Aktif
              </span>
              <span className="text-xl font-black text-emerald-600 leading-none">
                {stats.active}
              </span>
            </div>

            <div className="w-px h-10 bg-slate-100 dark:bg-slate-800" />

            {/* Item 3 */}
            <div className="px-6 py-3 flex flex-col">
              <span className="text-[9px] font-black text-red-400 uppercase tracking-widest mb-0.5">
                Non-Aktif
              </span>
              <span className="text-xl font-black text-red-500 leading-none">
                {stats.inactive}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm shadow-sm"
          >
            {isExporting ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Download size={18} />
            )}
            <span>{isExporting ? "Exporting..." : "Export Data"}</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-200 dark:shadow-none"
          >
            <UserPlus size={18} />
            <span>Registrasi Pasien</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Users size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">
                Database Pasien
              </h2>
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider leading-none">
                Kelola data rekam medis
              </p>
            </div>
          </div>
          <div className="flex-1 max-w-2xl">
            {" "}
            {/* max-w-2xl agar tidak terlalu panjang di layar UltraWide */}
            <div className="relative group">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="Cari pasien berdasarkan Nama, NIK, atau No. RM..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 transition-all outline-none text-sm font-medium shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="p-0">
          <PasienTable
            data={data}
            loading={loading}
            onRefresh={refresh}
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Registrasi Modal */}
      <PasienModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreate}
        isSubmitting={isSubmitting}
        onSuccess={handleRegistrationSuccess}
      />
    </div>
  );
}
