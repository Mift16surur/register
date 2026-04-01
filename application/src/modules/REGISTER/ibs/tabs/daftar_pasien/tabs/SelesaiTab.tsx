"use client";

import { usePasienOperasi } from "../../../hooks/usePasienOperasi";
import {
  CheckCircle2,
  User,
  History,
  ExternalLink,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

export default function SelesaiTab() {
  const { selesai } = usePasienOperasi();

  if (!selesai || selesai.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed mt-4">
        <div className="bg-slate-50 p-4 rounded-full text-slate-300 mb-4">
          <History size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700">
          Belum Ada Data Selesai
        </h3>
        <p className="text-slate-400 text-sm">
          Data pasien yang sudah menyelesaikan prosedur akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700 mt-4">
      {/* Header Ringkasan */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
            <CheckCircle2 size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Riwayat Selesai Hari Ini
          </h2>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Total Pasien
          </p>
          <p className="text-2xl font-black text-emerald-600 leading-none">
            {selesai.length}
          </p>
        </div>
      </div>

      {/* Grid List Selesai */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {selesai.map((pasien: any) => (
          <div
            key={pasien.id}
            className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 relative overflow-hidden"
          >
            {/* Dekorasi Pojok */}
            <div className="absolute -top-4 -right-4 bg-emerald-50 w-12 h-12 rounded-full flex items-end justify-start p-2 text-emerald-200 group-hover:text-emerald-400 transition-colors">
              <CheckCircle2 size={24} />
            </div>

            <div className="flex flex-col h-full">
              {/* Identitas Pasien */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-700 group-hover:text-emerald-700 transition-colors truncate w-40">
                    {pasien.namaPasien}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    {pasien.idKunjungan}
                  </p>
                </div>
              </div>

              {/* Detail Singkat Tindakan */}
              <div className="flex-1 bg-slate-50/50 rounded-xl p-3 mb-4 border border-slate-50">
                <p className="text-xs font-semibold text-slate-600 line-clamp-2 leading-relaxed italic">
                  {pasien.rencanaTindakan}
                </p>
              </div>

              {/* Footer Kartu: Waktu & Navigasi */}
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Calendar size={14} />
                  <span className="text-[11px] font-bold tracking-tight">
                    {new Date().toLocaleDateString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <button className="flex items-center gap-1 text-[11px] font-black text-emerald-600 hover:text-emerald-700 uppercase tracking-wider transition-colors group/btn">
                  Lihat Resume
                  <ArrowUpRight
                    size={14}
                    className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
