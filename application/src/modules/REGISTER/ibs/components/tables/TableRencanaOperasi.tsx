"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import {
  User2,
  UserPlus,
  PlayCircle,
  ArrowRightCircle,
  PauseCircle,
  XCircle,
  Clock,
  ShieldCheck,
  Hospital,
} from "lucide-react";

import { ibsService } from "../../services/ibs.service";
import { toast } from "sonner";

export default function TableRencanaOperasi({
  rencana,
  onRefresh,
  onStatusChange,
}: {
  rencana: IBSRencanaOperasi[];
  onRefresh?: () => void;
  onStatusChange?: (newStatus: string) => void;
}) {
  const handleStatusChange = async (id: string, newStatus: string) => {
    // Tambahkan konfirmasi jika pindah ke Operasi
    if (newStatus === "OPERASI") {
      const confirm = window.confirm(
        "Apakah Anda yakin ingin memproses pasien ini ke ruang operasi? Data akan berpindah ke tab Sedang Operasi."
      );
      if (!confirm) return;
    }

    try {
      await ibsService.updateStatus(id, newStatus);
      toast.success(`Status berhasil diupdate ke ${newStatus}`);
      if (onRefresh) onRefresh();
      if (onStatusChange) onStatusChange(newStatus);
    } catch (error) {
      toast.error("Gagal update status");
    }
  };

  const getButtonClass = (itemStatus: string, btnStatus: string, type: 'emerald' | 'blue' | 'amber' | 'rose') => {
    const isActive = itemStatus === btnStatus;
    const base = "flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-bold rounded-lg transition-all active:scale-95";
    
    const colors = {
      emerald: isActive ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200" : "text-emerald-700 bg-emerald-50 hover:bg-emerald-100",
      blue: isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-blue-700 bg-blue-50 hover:bg-blue-100",
      amber: isActive ? "bg-amber-500 text-white shadow-lg shadow-amber-200" : "text-amber-700 bg-amber-50 hover:bg-amber-100",
      rose: isActive ? "bg-rose-600 text-white shadow-lg shadow-rose-200" : "text-rose-700 bg-rose-50 hover:bg-rose-100"
    };

    return `${base} ${colors[type]}`;
  };

  return (
    <div className="w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-400">
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              No
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              Pasien
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              Medis & Tindakan
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              Verifikasi Konsul
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              Timeline
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">
              Adm
            </th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em] text-center">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody className="before:leading-4 before:content-['-'] before:block before:text-transparent">
          {rencana.map((item: IBSRencanaOperasi, index: number) => (
            <tr
              key={item.id}
              className="group bg-white hover:bg-slate-50 transition-all duration-300 shadow-sm hover:shadow-md border border-slate-200"
            >
              {/* 0. No */}
              <td className="px-4 py-4 text-xs font-black text-slate-400 border-y border-l border-slate-100 group-hover:border-slate-200">
                {index + 1}
              </td>

              {/* 1. Pasien - Menggunakan Avatar modern */}
              <td className="px-4 py-4 border-y border-slate-100 group-hover:border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-11 w-11 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-slate-500 shadow-inner">
                      {/* Logika untuk mengganti ikon berdasarkan jenis kelamin */}
                      {item.jenisKelamin?.toUpperCase().startsWith("L") ? (
                        <User2 size={20} />
                      ) : (
                        <UserPlus size={20} />
                      )}
                    </div>

                    <div
                      className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white ${
                        item.jenisKelamin?.toUpperCase().startsWith("L")
                          ? "bg-blue-500"
                          : "bg-pink-500"
                      }`}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800 tracking-tight">
                      {item.namaPasien}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                      <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                        {item.idKunjungan}
                      </span>
                      <span>•</span>
                      <span>{item.umur || 0} THN</span>
                    </div>
                  </div>
                </div>
              </td>

              {/* 2. Medis & Tindakan - Focus pada readability */}
              <td className="px-4 py-4 border-y border-slate-100 group-hover:border-slate-200">
                <div className="flex flex-col gap-1.5 min-w-[200px]">
                  <div className="flex items-start gap-1.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase min-w-[60px]">
                      Diagnosa:
                    </span>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      {item.diagnosa}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 pt-1 border-t border-slate-50">
                    <span className="text-[10px] font-black text-slate-400 uppercase min-w-[60px]">
                      Tindakan:
                    </span>
                    <span className="text-[11px] font-black text-blue-700 tracking-tight leading-tight">
                      {item.rencanaTindakan}
                    </span>
                  </div>
                </div>
              </td>

              {/* 3. Status Konsul - Badge style */}
              <td className="px-4 py-4 border-y border-slate-100 group-hover:border-slate-200">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.konsulOperator === "ACC"
                          ? "bg-emerald-500"
                          : "bg-slate-300"
                      }`}
                    />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                      OPERATOR:{" "}
                      <span
                        className={
                          item.konsulOperator === "ACC"
                            ? "text-emerald-600"
                            : "text-slate-400"
                        }
                      >
                        {item.konsulOperator}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.konsulAnestesi === "ACC"
                          ? "bg-blue-500"
                          : "bg-slate-300"
                      }`}
                    />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                      ANESTESI:{" "}
                      <span
                        className={
                          item.konsulAnestesi === "ACC"
                            ? "text-blue-600"
                            : "text-slate-400"
                        }
                      >
                        {item.konsulAnestesi}
                      </span>
                    </span>
                  </div>
                </div>
              </td>

              {/* 4. Timeline - Visual Clock style */}
              <td className="px-4 py-4 border-y border-slate-100 group-hover:border-slate-200 whitespace-nowrap">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-slate-800">
                    <Clock size={14} className="text-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      OP:
                    </span>
                    <span className="text-sm font-black tracking-tight">
                      {item.waktuOperasi}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <div className="h-3.5 w-3.5 flex items-center justify-center">
                      <div className="w-1 h-1 bg-orange-400 rounded-full" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      PUASA:
                    </span>
                    <span className="text-[11px] font-bold">
                      {item.waktuPuasa}
                    </span>
                  </div>
                  <div className="text-[9px] bg-orange-50 text-orange-700 font-black px-2 py-0.5 rounded-lg border border-orange-100 inline-block w-fit uppercase">
                    Durasi: {item.lamaPuasa}
                  </div>
                </div>
              </td>

              {/* 5. Administrasi - Clean layout */}
              <td className="px-4 py-4 border-y border-slate-100 group-hover:border-slate-200">
                <div className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-700">
                    <ShieldCheck size={12} className="text-slate-400" />{" "}
                    {item.jaminan}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-700">
                    <Hospital size={12} className="text-slate-400" />
                    {item.asalRuangan}
                  </span>
                </div>
              </td>

              {/* 6. Aksi - Interactive Buttons */}
              <td className="px-4 py-4 last:rounded-r-2xl border-y border-r border-slate-100 group-hover:border-slate-200">
                <div className="grid grid-cols-2 gap-2 py-2">
                  <button
                    onClick={() => handleStatusChange(item.id, "OPERASI")}
                    className={getButtonClass(item.status, "OPERASI", "emerald")}
                    title="Proses"
                  >
                    <PlayCircle size={16} /> Proses
                  </button>

                  <button
                    onClick={() => handleStatusChange(item.id, "TRANSIT")}
                    className={getButtonClass(item.status, "TRANSIT", "blue")}
                    title="Transit"
                  >
                    <ArrowRightCircle size={16} /> Transit
                  </button>

                  <button
                    onClick={() => handleStatusChange(item.id, "TUNDA")}
                    className={getButtonClass(item.status, "TUNDA", "amber")}
                    title="Tunda"
                  >
                    <PauseCircle size={16} /> Tunda
                  </button>

                  <button
                    onClick={() => handleStatusChange(item.id, "BATAL")}
                    className={getButtonClass(item.status, "BATAL", "rose")}
                    title="Batal"
                  >
                    <XCircle size={16} /> Batal
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
