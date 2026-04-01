"use client";

import { usePasienOperasi } from "../../../hooks/usePasienOperasi";
import TableRencanaOperasi from "../../../components/tables/TableRencanaOperasi";
import { CalendarDays, Clock, Users, Search } from "lucide-react";

export default function RencanaOperasiTab() {
  const { rencana } = usePasienOperasi();

  // Hitung ringkasan data (Opsional, sesuaikan dengan struktur data Anda)
  const totalPasien = rencana?.length || 0;
  const citoCount =
    rencana?.filter((p: any) => p.jenisTindakan?.toLowerCase() === "cito")
      .length || 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* STATS SECTION - Memberikan ringkasan cepat */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Antrean
            </p>
            <h3 className="text-2xl font-black text-slate-800">
              {totalPasien}{" "}
              <span className="text-sm font-medium text-slate-400">Pasien</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-xl text-rose-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Status Cito
            </p>
            <h3 className="text-2xl font-black text-slate-800">
              {citoCount}{" "}
              <span className="text-sm font-medium text-slate-400">Urgent</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
            <CalendarDays size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Jadwal Hari Ini
            </p>
            <h3 className="text-2xl font-black text-slate-800">
              {new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
              })}
            </h3>
          </div>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Table Header / Toolbar */}
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-800">Daftar Antrean Operasi</h2>
            <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
              Live Data
            </span>
          </div>

          {/* Mockup Search Bar */}
          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors"
              size={16}
            />
            <input
              type="text"
              placeholder="Cari Nama atau No. RM..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 w-full md:w-64 transition-all"
            />
          </div>
        </div>

        {/* The Actual Table Component */}
        <div className="overflow-x-auto">
          {/* Kita bungkus TableRencanaOperasi Anda */}
          <TableRencanaOperasi data={rencana} />
        </div>

        {/* Table Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-medium">
          <p>Menampilkan {totalPasien} data rencana tindakan</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
              Previous
            </button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
