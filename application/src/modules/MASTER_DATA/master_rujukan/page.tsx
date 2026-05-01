"use client";

import React, { useState } from "react";
import { Plus, X, LayoutGrid, List, Download, Loader2, Filter } from "lucide-react";
import { useMasterRujukan } from "./hooks/useMasterRujukan";
import { SearchInput } from "@/modules/MASTER_DATA/master_rujukan/components/master/shared";
import TableRujukan from "@/modules/MASTER_DATA/master_rujukan/components/TableRujukan";
import FormRujukan from "@/modules/MASTER_DATA/master_rujukan/components/form/FormRujukan";
import { toast } from "sonner";
import * as XLSX from "xlsx";


export default function MasterRujukanPage() {
  const {
    searchTerm,
    setSearchTerm,
    filteredData,
    originalFilteredData,
    filterCategory,
    setFilterCategory,
    filterKecamatan,
    setFilterKecamatan,
    filterKota,
    setFilterKota,
    uniqueRegions,
    handleDelete,
    handleAdd,
    handleUpdate,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    totalPages,
    totalItems,
    isLoading,
  } = useMasterRujukan();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      toast.info("Menyiapkan data untuk diekspor...");

      if (!originalFilteredData || originalFilteredData.length === 0) {
        toast.error("Tidak ada data untuk diekspor");
        return;
      }

      // Excel Construction
      const worksheetData = originalFilteredData.map((item: any) => ({
        "Nama Instansi": item.nama,
        Alamat: item.alamat,
        Kecamatan: item.kecamatan,
        Kota: item.kota,
        Provinsi: item.provinsi,
        "No. Telp": item.noTelp,
        Latitude: item.latitude,
        Longitude: item.longitude,
        Status: item.status === 1 ? "Aktif" : "Non-Aktif",
      }));

      const worksheet = XLSX.utils.json_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Data Rujukan");

      // Set column widths
      const wscols = [
        { wch: 30 }, // Nama Instansi
        { wch: 40 }, // Alamat
        { wch: 20 }, // Kecamatan
        { wch: 20 }, // Kota
        { wch: 20 }, // Provinsi
        { wch: 15 }, // No. Telp
        { wch: 15 }, // Latitude
        { wch: 15 }, // Longitude
        { wch: 12 }, // Status
      ];
      worksheet["!cols"] = wscols;

      // Trigger Download
      const timestamp = new Date().toISOString().split("T")[0];
      XLSX.writeFile(workbook, `Master_Rujukan_${timestamp}.xlsx`);

      toast.success("Data berhasil diekspor ke Excel!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Gagal mengekspor data");
    } finally {
      setIsExporting(false);
    }
  };

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...data,
        status: data.status === "Aktif" ? 1 : 0,
      };

      let success = false;
      if (editItem) {
        success = await handleUpdate({ ...editItem, ...payload });
      } else {
        success = await handleAdd(payload);
      }

      if (success) {
        setIsModalOpen(false);
        setEditItem(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 p-4 md:p-8 space-y-8">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Master Rujukan
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Kelola data instansi perujuk dan koordinat lokasi secara terpusat.
          </p>
        </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm shadow-sm"
        >
          {isExporting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Download size={18} />
          )}
          <span>{isExporting ? "Exporting..." : "Export Data"}</span>
        </button>
        <button
          onClick={() => {
            setEditItem(null);
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 dark:shadow-none transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Instansi</span>
        </button>
        </div>
      </div>

      {/* 2. Control Bar (Filter & Search) */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:max-w-md">
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
        </div>

        <div className="flex items-center gap-6 border-l border-slate-200 dark:border-slate-800 pl-6 hidden md:flex">
          {/* Tipe Instansi Filter */}
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">
              Instansi
            </span>
            <div className="relative group">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 rounded-lg pl-2 pr-6 py-1.5 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all shadow-sm"
              >
                {["Semua", "Puskesmas", "Klinik", "RSU"].map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Kecamatan Filter */}
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">
              Kecamatan
            </span>
            <select
              value={filterKecamatan}
              onChange={(e) => setFilterKecamatan(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all shadow-sm max-w-[140px]"
            >
              <option value="Semua">Semua Wilayah</option>
              {uniqueRegions.kecamatans.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Kota Filter */}
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">
              Kota/Kab
            </span>
            <select
              value={filterKota}
              onChange={(e) => setFilterKota(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all shadow-sm max-w-[140px]"
            >
              <option value="Semua">Semua Kota</option>
              {uniqueRegions.kotas.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. Table Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <TableRujukan
          data={filteredData}
          onDelete={handleDelete}
          onEdit={handleEdit}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          totalPages={totalPages}
          totalItems={totalItems}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* 4. MODAL OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop with Blur */}
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Registrasi Perujuk Baru
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lengkapi formulir di bawah untuk menambah data.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full text-slate-400 hover:text-slate-600 transition-colors shadow-sm border border-transparent hover:border-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body (Form) */}
            <div className="max-h-[80vh] overflow-y-auto custom-scrollbar">
              <FormRujukan
                onSubmit={handleSubmit}
                defaultValues={editItem}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
