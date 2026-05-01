"use client";

import { useState, useMemo } from "react";
import {
  X,
  FileSpreadsheet,
  Filter,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import * as XLSX from "xlsx";
import { toast } from "sonner";
import { PasienRujukan } from "../../../data/types/rujukan.types";
import { useGetIgdRegistrations } from "../../hooks/useIgdRegistration";

type StatusFilter = "semua" | "Belum Verifikasi" | "Terverifikasi";

interface ModalExportRujukanProps {
  isOpen: boolean;
  onClose: () => void;
  pasienData: PasienRujukan[];
}

export function ModalExportRujukan({
  isOpen,
  onClose,
  pasienData,
}: ModalExportRujukanProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalAkhir, setTanggalAkhir] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Lookup data IGD berdasarkan idKunjungan
  const { data: igdList } = useGetIgdRegistrations();
  const igdMap = useMemo(() => {
    const map = new Map<
      string,
      {
        namaPasien: string;
        noRM: string;
        nik: string;
        jenisKelamin: string;
        tanggalLahir: string;
        umur: string;
        alamatLengkap: string;
      }
    >();
    igdList?.forEach((igd: any) => {
      if (igd.idKunjungan) {
        map.set(igd.idKunjungan, {
          namaPasien: igd.namaPasien ?? "-",
          noRM: igd.noRM ?? "-",
          nik: igd.nik ?? "-",
          jenisKelamin: igd.jenisKelamin ?? "-",
          tanggalLahir: igd.tanggalLahir
            ? new Date(igd.tanggalLahir).toLocaleDateString("id-ID")
            : "-",
          umur: igd.umur != null ? String(igd.umur) : "-",
          alamatLengkap: igd.alamatLengkap ?? "-",
        });
      }
    });
    return map;
  }, [igdList]);

  // ── Preview data yang akan diexport ──────────
  const filteredData = useMemo(() => {
    return pasienData.filter((p) => {
      // Filter status
      if (statusFilter !== "semua" && p.status !== statusFilter) return false;

      // Filter tanggal (berdasarkan tanggalMasuk)
      if (tanggalMulai || tanggalAkhir) {
        // tanggalMasuk disimpan sebagai string "dd/mm/yyyy" (format id-ID)
        // Konversi balik ke Date untuk perbandingan
        const parts = p.tanggalMasuk.split("/");
        if (parts.length === 3) {
          const tgl = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
          if (tanggalMulai && tgl < new Date(tanggalMulai)) return false;
          if (tanggalAkhir && tgl > new Date(tanggalAkhir)) return false;
        }
      }

      return true;
    });
  }, [pasienData, statusFilter, tanggalMulai, tanggalAkhir]);

  if (!isOpen) return null;

  const handleExport = () => {
    if (filteredData.length === 0) {
      toast.error("Tidak ada data yang sesuai filter untuk diekspor.");
      return;
    }

    try {
      setIsExporting(true);

      const reportData = filteredData.map((p, idx) => {
        const igd = p.idKunjungan ? igdMap.get(p.idKunjungan) : undefined;
        return {
          No: idx + 1,
          "Sumber Data": "RUJUKAN",
          "Nama Pasien (IGD)": igd?.namaPasien || p.nama,
          "Nama Singkat (Perujuk)": p.nama,
          "No RM": igd?.noRM || "-",
          "Jenis Kelamin": igd?.jenisKelamin || "-",
          "Tanggal Lahir": igd?.tanggalLahir || "-",
          Umur: igd?.umur || "-",
          Alamat: igd?.alamatLengkap || "-",
          NIK: igd?.nik || "-",
          "Instansi Perujuk": p.instansi || "Umum/Mandiri",
          "Petugas Perujuk": p.petugasPerujuk || "-",
          "No HP": p.noHp || "-",
          "Kondisi Pasien": p.kondisi || "-",
          "Riwayat Terapi": p.riwayatTerapi || "-",
          "Tanggal Masuk": p.tanggalMasuk,
          "ID Kunjungan IGD": p.idKunjungan || "BELUM VERIFIKASI",
          Status: p.status,
          Rating: p.ratting ?? 0,
        };
      });

      const worksheet = XLSX.utils.json_to_sheet(reportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Data Rujukan");

      worksheet["!cols"] = [
        { wch: 5 }, // No
        { wch: 28 }, // Nama
        { wch: 18 }, // NIK
        { wch: 22 }, // Instansi
        { wch: 20 }, // Petugas
        { wch: 15 }, // No HP
        { wch: 25 }, // Kondisi
        { wch: 25 }, // Riwayat
        { wch: 15 }, // Tanggal
        { wch: 22 }, // ID Kunjungan
        { wch: 18 }, // Status
        { wch: 8 }, // Rating
      ];

      const timestamp = new Date().toISOString().slice(0, 10);
      const statusLabel =
        statusFilter === "semua"
          ? "Semua"
          : statusFilter === "Terverifikasi"
            ? "Terverifikasi"
            : "BelumVerif";
      XLSX.writeFile(workbook, `Rujukan_${statusLabel}_${timestamp}.xlsx`);

      toast.success(`${filteredData.length} data berhasil diekspor!`);
      onClose();
    } catch (err) {
      console.error("Gagal export:", err);
      toast.error("Gagal mengekspor data.");
    } finally {
      setIsExporting(false);
    }
  };

  const STATUS_OPTIONS: {
    value: StatusFilter;
    label: string;
    icon: React.ReactNode;
    color: string;
  }[] = [
    {
      value: "semua",
      label: "Semua Status",
      icon: <Filter size={14} />,
      color: "indigo",
    },
    {
      value: "Belum Verifikasi",
      label: "Belum Verifikasi",
      icon: <Clock size={14} />,
      color: "orange",
    },
    {
      value: "Terverifikasi",
      label: "Sudah Verifikasi",
      icon: <CheckCircle2 size={14} />,
      color: "emerald",
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
              <FileSpreadsheet size={20} className="text-emerald-600" />
              Export Data Rujukan
            </h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
              Filter sebelum mengunduh
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          {/* Filter Status */}
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
              Filter Status
            </p>
            <div className="grid grid-cols-3 gap-2">
              {STATUS_OPTIONS.map(({ value, label, icon, color }) => (
                <button
                  key={value}
                  onClick={() => setStatusFilter(value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all text-center ${
                    statusFilter === value
                      ? `border-${color}-400 bg-${color}-50 text-${color}-700`
                      : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"
                  }`}
                >
                  <span
                    className={
                      statusFilter === value
                        ? `text-${color}-600`
                        : "text-slate-300"
                    }
                  >
                    {icon}
                  </span>
                  <span className="text-[10px] font-black uppercase leading-tight">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filter Tanggal */}
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Calendar size={12} />
              Filter Rentang Tanggal Masuk
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-400 font-bold mb-1 block">
                  Dari Tanggal
                </label>
                <input
                  type="date"
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold mb-1 block">
                  Sampai Tanggal
                </label>
                <input
                  type="date"
                  value={tanggalAkhir}
                  onChange={(e) => setTanggalAkhir(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>
            {(tanggalMulai || tanggalAkhir) && (
              <button
                onClick={() => {
                  setTanggalMulai("");
                  setTanggalAkhir("");
                }}
                className="mt-2 text-[10px] text-slate-400 hover:text-rose-500 font-bold underline transition-colors"
              >
                Reset filter tanggal
              </button>
            )}
          </div>

          {/* Preview Count */}
          <div
            className={`rounded-2xl p-4 flex items-center justify-between ${
              filteredData.length > 0
                ? "bg-emerald-50 border border-emerald-100"
                : "bg-slate-50 border border-slate-200"
            }`}
          >
            <p className="text-xs font-bold text-slate-600">
              Data yang akan diexport:
            </p>
            <span
              className={`text-2xl font-black ${
                filteredData.length > 0 ? "text-emerald-600" : "text-slate-300"
              }`}
            >
              {filteredData.length}
              <span className="text-xs font-bold ml-1">pasien</span>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-100 transition-all"
          >
            Batal
          </button>
          <button
            onClick={handleExport}
            disabled={filteredData.length === 0 || isExporting}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-100"
          >
            <FileSpreadsheet size={16} />
            {isExporting
              ? "Mengekspor..."
              : `Export ${filteredData.length} Data`}
          </button>
        </div>
      </div>
    </div>
  );
}
