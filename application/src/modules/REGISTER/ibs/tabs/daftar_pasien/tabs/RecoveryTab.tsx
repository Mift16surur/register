"use client";

import { usePasienOperasi } from "../../../hooks/usePasienOperasi";
import {
  Activity,
  User,
  Thermometer,
  Timer,
  AlertCircle,
  ChevronRight,
  Stethoscope,
} from "lucide-react";

export default function RecoveryTab() {
  const { recovery } = usePasienOperasi();

  if (!recovery || recovery.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
        <div className="bg-amber-50 p-4 rounded-full text-amber-300 mb-4">
          <Timer size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700">
          Ruang Pemulihan Kosong
        </h3>
        <p className="text-slate-400 text-sm">
          Tidak ada pasien yang sedang dalam observasi saat ini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="text-amber-500" size={24} />
            Observasi Recovery Room (RR)
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Pemantauan tanda-tanda vital pasca tindakan
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded-full border border-amber-100 uppercase tracking-wider">
            {recovery.length} Pasien
          </span>
        </div>
      </div>

      {/* List Pasien Recovery */}
      <div className="grid grid-cols-1 gap-4">
        {recovery.map((pasien: any) => (
          <div
            key={pasien.id}
            className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-300 overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center">
              {/* Sisi Kiri: Info Utama Pasien */}
              <div className="p-5 flex-1 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-100 group-hover:text-amber-600 transition-colors">
                  <User size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">
                    {pasien.namaPasien}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                      {pasien.idKunjungan || "No ID"}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 font-medium">
                      Dari: {pasien.asalRuangan}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sisi Tengah: Detail Tindakan & DPJP */}
              <div className="px-5 py-3 lg:py-5 border-t lg:border-t-0 lg:border-x border-slate-100 flex-1 flex flex-col justify-center">
                <div className="text-sm font-bold text-slate-700 mb-1 line-clamp-1 italic">
                  "{pasien.rencanaTindakan}"
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Stethoscope size={14} className="text-amber-500" />
                  <span className="font-medium">
                    Operator: {pasien.operator || pasien.dpjp}
                  </span>
                </div>
              </div>

              {/* Sisi Kanan: Status Observasi & Action */}
              <div className="p-5 bg-slate-50/50 lg:w-72 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-600">
                    <Timer size={16} className="animate-pulse" />
                    <span className="text-sm font-black font-mono">
                      00:45:00
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                    Durasi Observasi
                  </p>
                </div>

                <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-amber-600 hover:border-amber-200 hover:shadow-sm transition-all group-hover:translate-x-1">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Bottom Alert (Jika ada instruksi khusus) */}
            <div className="px-5 py-2 bg-amber-50/30 border-t border-amber-50 flex items-center gap-2">
              <AlertCircle size={12} className="text-amber-500" />
              <span className="text-[10px] font-bold text-amber-700/70 uppercase">
                Monitoring Aldrete Score & Tanda Vital
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
