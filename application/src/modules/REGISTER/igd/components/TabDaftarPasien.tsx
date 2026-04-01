"use client";

import React, { useRef, useState, useMemo, useCallback } from "react";
import {
  Plus,
  FileUp,
  Users,
  Clock,
  Filter,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
  MoreHorizontal,
  Eye,
  Loader2,
  Trash2,
  AlertCircle,
  Activity,
} from "lucide-react";
import {
  useGetIgdRegistrations,
  useImportIgdRegistrations,
  useDeleteIgdRegistration,
} from "../hooks/useIgdRegistration";
import { IgdRegistration } from "../services/igd.service";

export default function TabDaftarPasien() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const tableTopRef = useRef<HTMLDivElement>(null);

  const { data: apiData, isLoading, isError, error } = useGetIgdRegistrations();
  const importMutation = useImportIgdRegistrations();
  const deleteMutation = useDeleteIgdRegistration();

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      importMutation.mutate(file, {
        onSuccess: () => alert(`Berhasil mengimpor file: ${file.name}`),
        onError: (err: any) => alert(`Gagal mengimpor file: ${err.message}`),
      });
      event.target.value = "";
    }
  };

  const getStatusLabel = (row: IgdRegistration): string => {
    if (row.statusBatal) return "BATAL";
    if (row.statusHapus) return "DIHAPUS";
    if (row.tindakLanjut) return row.tindakLanjut.toUpperCase();
    return "AKTIF";
  };

  const getStatusStyle = (status: string) => {
    switch (status?.toUpperCase()) {
      case "SUDAH VERIFIKASI":
      case "AKTIF":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20";
      case "BELUM VERIFIKASI":
        return "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
      case "BATAL":
      case "EMERGENCY":
        return "bg-rose-50 text-rose-700 border-rose-200 animate-pulse dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20";
    }
  };

  const dataSource = useMemo(() => apiData || [], [apiData]);

  const filteredData = useMemo(() => {
    return dataSource.filter(
      (item: IgdRegistration) =>
        item.namaPasien?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.noRM?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [dataSource, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const handlePageChange = useCallback(
    (newPage: number) => {
      if (newPage >= 1 && newPage <= totalPages) {
        setCurrentPage(newPage);
        tableTopRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [totalPages],
  );

  const handleRowsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "...")[] = [1];
    if (currentPage > 3) pages.push("...");
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  }, [totalPages, currentPage]);

  const handleDelete = (id: string, nama: string) => {
    if (window.confirm(`Hapus pendaftaran pasien: ${nama}?`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".csv,.xlsx,.xls"
      />

      {/* --- Section: Header & Actions --- */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">
            Monitoring Pasien IGD
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Kelola dan pantau arus pasien gawat darurat secara real-time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-2xl border border-blue-100 transition-all active:scale-95">
            <Plus className="w-4 h-4 stroke-[2.5px] text-blue-500" />
            Registrasi Baru
          </button>
          <button
            onClick={handleImportClick}
            disabled={importMutation.isPending}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-50 hover:bg-emerald-100 disabled:bg-slate-50 border border-emerald-100 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest rounded-2xl transition-all shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {importMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
            ) : (
              <FileUp className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform stroke-[2.5px]" />
            )}
            <span className="opacity-90">Import Data</span>
          </button>
        </div>
      </div>

      {/* --- Section: Dashboard Stats --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Pasien",
            val: dataSource.length,
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "Pasien Aktif",
            val: dataSource.filter((d: any) => !d.statusBatal && !d.statusHapus)
              .length,
            icon: Activity,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
          },
          {
            label: "Emergency",
            val: dataSource.filter((d: any) => d.statusBatal).length,
            icon: SirenIcon,
            color: "text-rose-600",
            bg: "bg-rose-50",
          },
          {
            label: "Verifikasi",
            val: dataSource.filter((d: any) => d.statusHapus).length,
            icon: Clock,
            color: "text-amber-600",
            bg: "bg-amber-50",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-200/60 shadow-sm flex items-center gap-5 group hover:border-rose-200 transition-all"
          >
            <div
              className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}
            >
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">
                {stat.label}
              </p>
              <p className="text-2xl font-black text-slate-800 dark:text-white leading-none tracking-tight">
                {stat.val}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* --- Section: Table --- */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden transition-all"
      >
        {/* Toolbar */}
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-rose-500 transition-colors" />
            <input
              type="text"
              placeholder="Cari Nama Pasien atau No. Rekam Medis..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-50 rounded-xl transition-all text-xs uppercase tracking-wider">
              <Filter className="w-4 h-4 text-rose-500" />
              Opsi Filter
            </button>
            <div className="h-6 w-px bg-slate-200" />
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Total:{" "}
              <span className="text-slate-800">{filteredData.length} Data</span>
            </p>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar relative min-h-[400px]">
          {isLoading && (
            <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
              <Loader2 className="w-10 h-10 text-rose-600 animate-spin" />
              <p className="text-xs font-black text-rose-600 mt-4 uppercase tracking-[0.2em]">
                Sinkronisasi Data...
              </p>
            </div>
          )}

          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                <th className="px-8 py-5 text-center">No.</th>
                <th className="px-8 py-5">Status Antrean</th>
                <th className="px-8 py-5">Identitas Pasien</th>
                <th className="px-8 py-5">No. Rekam Medis</th>
                <th className="px-8 py-5">Jaminan / Asuransi</th>
                <th className="px-8 py-5">Pelayanan / Dokter</th>
                <th className="px-8 py-5 text-right px-10">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentData.length > 0 ? (
                currentData.map((row: IgdRegistration, idx: number) => {
                  const statusLabel = getStatusLabel(row);
                  return (
                    <tr
                      key={row.id || idx}
                      className="hover:bg-rose-50/30 transition-all group"
                    >
                      <td className="px-8 py-6 text-center">
                        <span className="text-xs font-mono font-bold text-slate-300">
                          {((currentPage - 1) * itemsPerPage + idx + 1)
                            .toString()
                            .padStart(2, "0")}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider border ${getStatusStyle(statusLabel)}`}
                        >
                          {statusLabel}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                            {row.namaPasien?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-700 uppercase leading-none mb-1.5">
                              {row.namaPasien}
                            </p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                              {row.jenisKelamin === "L"
                                ? "Laki-laki"
                                : "Perempuan"}{" "}
                              •{" "}
                              {row.tanggalLahir
                                ? new Date(row.tanggalLahir).toLocaleDateString(
                                    "id-ID",
                                  )
                                : "-"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-mono text-xs font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
                          {row.noRM}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-bold text-slate-600 italic">
                          {row.jaminan || "UMUM"}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <p className="text-xs font-black text-slate-700 uppercase leading-none">
                            {row.instalasi || "IGD"}
                          </p>
                          <p className="text-[10px] font-bold text-slate-400 italic">
                            Dokter: {row.dokter || "-"}
                          </p>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right px-10">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => alert(row.id)}
                            className="p-2.5 bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-600 rounded-xl transition-all shadow-sm"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(row.id, row.namaPasien)}
                            className="p-2.5 bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all shadow-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center opacity-20">
                      <Search size={48} />
                      <p className="mt-4 font-black uppercase tracking-widest text-xs">
                        Data Tidak Ditemukan
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* --- Pagination --- */}
        <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Tampilkan:
            </span>
            <div className="flex gap-1.5">
              {[10, 50, 100].map((n) => (
                <button
                  key={n}
                  onClick={() => handleRowsPerPageChange(n)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                    itemsPerPage === n
                      ? "bg-slate-800 text-white"
                      : "bg-white border border-slate-200 text-slate-400 hover:border-rose-400"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2.5 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:text-rose-600 transition-all shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1">
              {pageNumbers.map((n, i) => (
                <button
                  key={i}
                  onClick={() => typeof n === "number" && handlePageChange(n)}
                  className={`w-9 h-9 rounded-xl text-[10px] font-black transition-all ${
                    n === currentPage
                      ? "bg-rose-600 text-white shadow-lg shadow-rose-200"
                      : "bg-white border border-slate-200 text-slate-400 hover:bg-rose-50"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2.5 bg-white border border-slate-200 rounded-xl disabled:opacity-30 hover:text-rose-600 transition-all shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Ikon Siren Custom untuk Stats
function SirenIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
      <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1z" />
      <path d="M21 12h1" />
      <path d="M18.5 4.5 19 5" />
      <path d="M2 12h1" />
      <path d="M4.5 4.5 5 5" />
      <path d="M11 13h2" />
      <path d="M12 9v4" />
    </svg>
  );
}
