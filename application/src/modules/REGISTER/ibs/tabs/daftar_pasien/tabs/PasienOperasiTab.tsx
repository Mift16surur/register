"use client";

import { usePasienOperasi } from "../../../hooks/usePasienOperasi";
import {
  Clock,
  User,
  Activity,
  Scissors,
  MapPin,
  PlayCircle,
} from "lucide-react";

export default function PasienOperasiTab() {
  const { operasi } = usePasienOperasi();

  if (!operasi || operasi.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
        <div className="bg-slate-50 p-4 rounded-full text-slate-300 mb-4">
          <Activity size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700">
          Tidak Ada Tindakan Berlangsung
        </h3>
        <p className="text-slate-400 text-sm">
          Saat ini tidak ada pasien di dalam ruang operasi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <PlayCircle className="text-rose-500 animate-pulse" size={24} />
          Sedang Dalam Tindakan
        </h2>
        <span className="px-3 py-1 bg-rose-100 text-rose-600 text-xs font-bold rounded-full border border-rose-200">
          {operasi.length} PASIEN AKTIF
        </span>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {operasi.map((pasien: any) => (
          <div
            key={pasien.id}
            className="group relative bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-rose-200 transition-all duration-300 overflow-hidden"
          >
            {/* Progress Bar Top */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
              <div
                className="h-full bg-rose-500 animate-shimmer"
                style={{ width: "65%" }}
              ></div>
            </div>

            <div className="p-6">
              {/* Patient Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
                    <User size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 leading-tight">
                      {pasien.namaPasien}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">
                      {pasien.idKunjungan}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 px-2 py-1 rounded text-[10px] font-black text-slate-500 border border-slate-100 uppercase">
                  OK-0{Math.floor(Math.random() * 5) + 1}{" "}
                  {/* Mockup Ruang OK */}
                </div>
              </div>

              {/* Procedure Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <Scissors size={16} className="text-slate-400" />
                  <span className="font-semibold text-slate-600 line-clamp-1">
                    {pasien.rencanaTindakan}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <MapPin size={16} className="text-slate-400" />
                  <span>Asal: {pasien.asalRuangan}</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-100 w-full mb-4"></div>

              {/* Staff & Timer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-emerald-600">
                    <Stethoscope size={14} />
                  </div>
                  <span className="text-xs font-bold text-slate-600">
                    {pasien.operator}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-rose-600 font-mono font-bold text-sm bg-rose-50 px-3 py-1 rounded-lg">
                  <Clock size={14} className="animate-spin-slow" />
                  <span>01:45:12</span> {/* Mockup Durasi */}
                </div>
              </div>
            </div>

            {/* Action Overlay on Hover */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center group-hover:bg-rose-50/50 transition-colors">
              <button className="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors uppercase tracking-wider">
                Detail Monitoring
              </button>
              <div className="flex -space-x-2">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 text-[8px] flex items-center justify-center font-bold"
                  >
                    AN
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
