"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import {
  User2,
  UserPlus,
  Clock,
  ShieldCheck,
  Stethoscope,
  Activity,
  CheckCircle2,
  XCircle,
  Timer,
  Hospital,
  FileText,
  Thermometer,
} from "lucide-react";
import { ibsService } from "../../services/ibs.service";
import { toast } from "sonner";

export default function TableRecovery({
  recovery,
  onRefresh,
}: {
  recovery: IBSRencanaOperasi[];
  onRefresh?: () => void;
}) {
  const handleStatusChange = async (id: string, newStatus: string) => {
    if (!window.confirm("Apakah pasien sudah diobservasi dan dinyatakan stabil untuk kembali ke ruangan?")) return;

    try {
      await ibsService.updateStatus(id, newStatus);
      toast.success("Pasien dinyatakan Selesai dan siap dipindahkan.");
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error("Gagal update status");
    }
  };

  const getReportIcon = (status?: boolean) => {
    return status ? (
      <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100">
        <CheckCircle2 size={14} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Lengkap</span>
      </div>
    ) : (
      <div className="flex items-center gap-1.5 text-rose-500 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100 italic">
        <XCircle size={14} />
        <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">Belum</span>
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-[1400px] w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/50">
            <th className="sticky left-0 z-10 bg-[#fcfcfd] px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 w-12 text-center">No</th>
            <th className="sticky left-12 z-10 bg-[#fcfcfd] px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 min-w-[220px]">Informasi Pasien</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200">Waktu OP</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 min-w-[180px]">Diagnosa</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 min-w-[200px]">Tindakan Riil</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200">Operator</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200">Asal Ruang</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 min-w-[150px]">Jenis Anestesi</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200">Ruang OK</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 text-center">Lap. OP</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 text-center">Lap. AN</th>
            <th className="px-4 py-4 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 text-center sticky right-0 z-10 bg-slate-50/50 shadow-[-4px_0_4px_-2px_rgba(0,0,0,0.05)]">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {recovery.map((item, index) => (
            <tr
              key={item.id}
              className="group hover:bg-slate-50/80 transition-all border-b border-slate-100 last:border-0"
            >
              {/* No */}
              <td className="sticky left-0 z-10 bg-white group-hover:bg-slate-50 text-xs font-black text-slate-400 text-center">{index + 1}</td>

              {/* Pasien (Nama, NoRM, Jaminan) */}
              <td className="sticky left-12 z-10 bg-white group-hover:bg-slate-50 py-5 px-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-black text-slate-800 tracking-tight leading-none truncate max-w-[180px]">
                    {item.namaPasien}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span className="text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded leading-none">
                      {item.noRm}
                    </span>
                    <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded leading-none border border-blue-100">
                      {item.jenisKelamin?.toUpperCase().startsWith("L") ? "Laki-laki" : "Perempuan"}
                    </span>
                    <span className="text-amber-600 inline-flex items-center gap-1 leading-none ml-1">
                      <ShieldCheck size={10} strokeWidth={3} /> {item.jaminan}
                    </span>
                  </div>
                </div>
              </td>

              {/* Waktu OP */}
              <td className="px-4 py-5 font-mono text-xs font-bold text-slate-600">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                    <Clock size={12} />
                    {item.waktuOperasi.split(',')[0]}
                  </div>
                  <div className="text-sm font-black text-slate-700">
                    {item.waktuOperasi.split(',')[1]?.trim() || "-"}
                  </div>
                </div>
              </td>

              {/* Diagnosa */}
              <td className="px-4 py-5 text-[11px] font-medium text-slate-500 leading-relaxed italic">
                {item.diagnosa}
              </td>

              {/* Tindakan Riil */}
              <td className="px-4 py-5">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-[11px] font-black text-slate-700 leading-tight">
                  {item.tindakanRiil}
                </div>
              </td>

              {/* Operator */}
              <td className="px-4 py-5 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600"><Stethoscope size={12} /></div>
                  <span className="text-[11px] font-bold text-slate-600">{item.operator || item.dpjp}</span>
                </div>
              </td>

              {/* Asal Ruang */}
              <td className="px-4 py-5">
                <span className="text-[10px] font-black text-slate-400 border border-slate-200 px-2 py-1 rounded-lg uppercase tracking-tight inline-flex items-center gap-1">
                  <Hospital size={10} /> {item.asalRuangan}
                </span>
              </td>

              {/* Jenis Anestesi */}
              <td className="px-4 py-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600"><Thermometer size={12} /></div>
                  <span className="text-[11px] font-black text-blue-700 tracking-tighter">{item.jenisAnestesi}</span>
                </div>
              </td>

              {/* Ruang OK */}
              <td className="px-4 py-5">
                <div className="bg-slate-900 text-white text-[10px] font-black px-2.5 py-1 rounded-lg tracking-[0.1em] shadow-sm inline-block">
                  {item.ruangOk}
                </div>
              </td>

              {/* Lap. OP Status */}
              <td className="px-4 py-5 text-center">
                <div className="flex justify-center">{getReportIcon(item.hasLaporanOperasi)}</div>
              </td>

              {/* Lap. AN Status */}
              <td className="px-4 py-5 text-center">
                <div className="flex justify-center">{getReportIcon(item.hasLaporanAnestesi)}</div>
              </td>

              {/* Aksi */}
              <td className="px-4 py-5 text-center sticky right-0 z-10 bg-white group-hover:bg-slate-50 shadow-[-4px_0_4px_-2px_rgba(0,0,0,0.05)]">
                <button
                  onClick={() => handleStatusChange(item.id, "SELESAI")}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-200 active:scale-95"
                >
                  <CheckCircle2 size={14} strokeWidth={2.5} /> Selesai
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
