"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import {
  User2,
  UserPlus,
  Clock,
  Scissors,
  MapPin,
  CheckCircle2,
  Activity,
  Timer,
  Hospital,
} from "lucide-react";
import { ibsService } from "../../services/ibs.service";
import { toast } from "sonner";

export default function TablePasienOperasi({
  operasi,
  onRefresh,
}: {
  operasi: IBSRencanaOperasi[];
  onRefresh?: () => void;
}) {
  const handleStatusChange = async (id: string, newStatus: string) => {
    if (!window.confirm("Apakah pasien sudah selesai tindakan dan siap dipindah ke Recovery Room?")) return;

    try {
      await ibsService.updateStatus(id, newStatus);
      toast.success(`Status berhasil diupdate ke ${newStatus}`);
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error("Gagal update status");
    }
  };

  return (
    <div className="w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-400">
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">No</th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">Pasien</th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">Tindakan</th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">Tim Medis</th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em]">Monitoring OK</th>
            <th className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.1em] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="before:leading-4 before:content-['-'] before:block before:text-transparent">
          {operasi.map((item, index) => (
            <tr
              key={item.id}
              className="group bg-white hover:bg-rose-50/20 transition-all duration-300 shadow-sm border border-slate-200"
            >
              {/* index */}
              <td className="px-4 py-5 text-xs font-black text-slate-400 border-y border-l border-slate-100 group-hover:border-rose-100">
                {index + 1}
              </td>

              {/* Pasien */}
              <td className="px-4 py-5 border-y border-slate-100 group-hover:border-rose-100">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-11 w-11 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl flex items-center justify-center text-slate-400 shadow-inner group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                      {item.jenisKelamin?.toUpperCase().startsWith("L") ? (
                        <User2 size={20} />
                      ) : (
                        <UserPlus size={20} />
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800 tracking-tight leading-none mb-1">
                      {item.namaPasien}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                      <span className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-md">
                        {item.idKunjungan}
                      </span>
                      <span>•</span>
                      <span>{item.umur || 0} THN</span>
                    </div>
                  </div>
                </div>
              </td>

              {/* Tindakan */}
              <td className="px-4 py-5 border-y border-slate-100 group-hover:border-rose-100">
                <div className="flex flex-col gap-1.5 min-w-[200px]">
                  <div className="flex items-start gap-1.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase min-w-[65px]">Diagnosa:</span>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      {item.diagnosa}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 pt-1 border-t border-slate-50">
                    <span className="text-[10px] font-black text-slate-400 uppercase min-w-[65px]">Tindakan:</span>
                    <span className="text-[11px] font-black text-rose-700 tracking-tighter leading-tight italic">
                      {item.rencanaTindakan}
                    </span>
                  </div>
                </div>
              </td>

              {/* Tim Medis */}
              <td className="px-4 py-5 border-y border-slate-100 group-hover:border-rose-100">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 text-[9px] font-black shadow-sm">OP</div>
                    <span className="text-[11px] font-bold text-slate-700 truncate max-w-[120px]">{item.operator}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 text-[9px] font-black shadow-sm">AN</div>
                    <span className="text-[11px] font-bold text-slate-500 italic truncate max-w-[120px]">Tim Anestesi</span>
                  </div>
                </div>
              </td>

              {/* Monitoring OK */}
              <td className="px-4 py-5 border-y border-slate-100 group-hover:border-rose-100">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-slate-900 text-white text-[10px] font-black rounded-lg tracking-widest flex items-center gap-1.5 shadow-md">
                      <Hospital size={10} /> OK-0{Math.floor(Math.random() * 5) + 1}
                    </span>
                    <div className="flex items-center gap-1.5 text-rose-600 font-mono font-bold text-xs bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-100 underline decoration-rose-200">
                      <Timer size={12} className="animate-spin-slow" />
                      <span>01:32:04</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 ml-0.5">
                    <MapPin size={11} className="text-slate-300" />
                    <span className="text-[10px] font-bold uppercase tracking-tight">{item.asalRuangan}</span>
                  </div>
                </div>
              </td>

              {/* Aksi */}
              <td className="px-4 py-5 last:rounded-r-2xl border-y border-r border-slate-100 group-hover:border-rose-100">
                <div className="flex items-center justify-center">
                  <button
                    onClick={() => handleStatusChange(item.id, "RECOVERY")}
                    className="flex items-center gap-2 px-6 py-2.5 bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 border border-amber-100 hover:border-amber-500 shadow-sm active:scale-95 group/rr"
                    title="Pindah ke Recovery Room"
                  >
                    <Activity size={16} strokeWidth={2.5} className="group-hover/rr:animate-pulse" /> Pindah ke RR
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
