"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import {
  PlayCircle,
  User,
  Clock,
  MapPin,
  Stethoscope,
  ChevronRight,
} from "lucide-react";

export default function TablePasienOperasi({
  data,
}: {
  data: IBSRencanaOperasi[];
}) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-100 mt-4">
        <PlayCircle size={40} className="mx-auto text-slate-300 mb-3" />
        <p className="text-sm font-medium text-slate-500">
          Tidak ada tindakan operasi yang sedang berlangsung.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 mt-4">
      {/* Optional Table Header for List Mode */}
      <div className="grid grid-cols-12 px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50 rounded-t-xl border border-slate-200 border-b-0">
        <div className="col-span-4">Pasien</div>
        <div className="col-span-3">Tindakan</div>
        <div className="col-span-2">Operator</div>
        <div className="col-span-2 text-center">Durasi</div>
        <div className="col-span-1 text-right">Aksi</div>
      </div>

      {data.map((d: IBSRencanaOperasi) => (
        <div
          key={d.id}
          className="grid grid-cols-12 items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-rose-200 hover:shadow-lg transition-all duration-300 group"
        >
          {/* Kolom 1: Pasien (4/12) */}
          <div className="col-span-4 flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                <User size={24} />
              </div>
              {/* Indikator Pulsa Hijau (Real-time Status) */}
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>
            <div>
              <div className="font-bold text-slate-800 group-hover:text-rose-700 transition-colors">
                {d.namaPasien}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span>{d.idKunjungan || "No ID"}</span>
                <span className="text-slate-300">•</span>
                <div className="flex items-center gap-1">
                  <MapPin size={12} />
                  {d.asalRuangan || "N/A"}
                </div>
              </div>
            </div>
          </div>

          {/* Kolom 2: Tindakan (3/12) */}
          <div className="col-span-3 space-y-1">
            <div className="text-sm font-semibold text-slate-700 line-clamp-1">
              {d.rencanaTindakan}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded font-black uppercase tracking-tight border border-rose-100 animate-pulse">
                LIVE
              </span>
              <span className="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded">
                {d.jenisTindakan || "Elektif"}
              </span>
            </div>
          </div>

          {/* Kolom 3: Operator (2/12) */}
          <div className="col-span-2 flex items-center gap-2 text-sm text-slate-600 font-medium">
            <Stethoscope size={16} className="text-slate-400" />
            <span className="line-clamp-1">
              {d.dpjp || d.operator || "Dr. N/A"}
            </span>
          </div>

          {/* Kolom 4: Durasi (2/12) */}
          <div className="col-span-2 text-center">
            <div className="inline-flex items-center gap-2 text-rose-600 font-mono font-bold text-sm bg-rose-50 px-4 py-1.5 rounded-full border border-rose-100 shadow-innershadow-rose-100">
              <Clock size={16} className="animate-spin-slow" />
              <span>01:45:12</span> {/* Mockup Durasi */}
            </div>
          </div>

          {/* Kolom 5: Aksi (1/12) */}
          <div className="col-span-1 text-right">
            <button className="p-2.5 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-600 transition-all border border-transparent hover:border-rose-100 group-hover:scale-110">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
