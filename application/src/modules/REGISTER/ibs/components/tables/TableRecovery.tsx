"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import {
  User,
  Timer,
  Activity,
  Stethoscope,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

export default function TableRecovery({ data }: { data: IBSRencanaOperasi[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 mt-4">
        <Timer size={40} className="mx-auto text-slate-300 mb-3" />
        <p className="text-sm font-medium text-slate-500">
          Ruang pemulihan (RR) saat ini kosong.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 mt-4">
      {/* Header Label - Hidden on Mobile */}
      <div className="hidden lg:grid grid-cols-12 px-6 py-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
        <div className="col-span-4">Informasi Pasien</div>
        <div className="col-span-4">Diagnosa & Tindakan</div>
        <div className="col-span-3 text-center">Observasi RR</div>
        <div className="col-span-1 text-right">Detail</div>
      </div>

      {data.map((d: IBSRencanaOperasi) => (
        <div
          key={d.id}
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all duration-300 group"
        >
          {/* Kolom 1: Pasien */}
          <div className="col-span-12 lg:col-span-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-100 group-hover:text-amber-600 transition-colors">
              <User size={24} />
            </div>
            <div>
              <div className="font-bold text-slate-800 group-hover:text-amber-700 transition-colors line-clamp-1">
                {d.namaPasien}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-tight">
                <span>{d.idKunjungan || "No ID"}</span>
                <span className="text-slate-200">•</span>
                <span className="text-amber-600/70">{d.asalRuangan}</span>
              </div>
            </div>
          </div>

          {/* Kolom 2: Diagnosa & Operator */}
          <div className="col-span-12 lg:col-span-4 space-y-1 lg:border-l lg:pl-6 border-slate-100">
            <div className="text-sm font-semibold text-slate-600 line-clamp-1 italic">
              {d.diagnosa}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Stethoscope size={14} />
              <span className="font-medium">{d.dpjp || d.operator}</span>
            </div>
          </div>

          {/* Kolom 3: Status Observasi */}
          <div className="col-span-8 lg:col-span-3 flex flex-col items-center justify-center bg-slate-50/80 rounded-xl py-2 border border-slate-100">
            <div className="flex items-center gap-2 text-amber-600 font-mono font-black text-sm">
              <Activity size={14} className="animate-pulse" />
              <span>00:45:10</span>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
              Aldrete Monitoring
            </span>
          </div>

          {/* Kolom 4: Aksi */}
          <div className="col-span-4 lg:col-span-1 text-right">
            <button className="p-2.5 bg-white hover:bg-amber-50 rounded-xl text-slate-300 hover:text-amber-600 transition-all border border-slate-100 hover:border-amber-200 shadow-sm">
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Alert Mini (Optional) */}
          <div className="col-span-12 flex items-center gap-2 pt-3 mt-1 border-t border-slate-50">
            <AlertCircle size={12} className="text-amber-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
              Pantau Kesadaran & Respirasi Pasien
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
