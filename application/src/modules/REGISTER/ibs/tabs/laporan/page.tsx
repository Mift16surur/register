"use client";

import {
  FileText,
  Download,
  Filter,
  Calendar as CalendarIcon,
  Search,
  User,
  Activity,
  ChevronRight,
  Printer,
} from "lucide-react";

export default function LaporanIBSPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-gray-950 p-6 lg:p-10 w-full animate-in fade-in duration-700">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200 text-white">
            <FileText size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
              Laporan Tindakan IBS
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Rekapitulasi data operasional Instalasi Bedah Sentral
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 dark:bg-gray-800 dark:hover:bg-gray-700 transition-all shadow-sm">
            <Printer size={18} />
            Cetak Laporan
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-lg shadow-emerald-200 active:scale-95">
            <Download size={18} />
            Export PDF / Excel
          </button>
        </div>
      </div>

      {/* FILTER PANEL */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-slate-200 mb-8">
        <div className="flex items-center gap-2 mb-4 text-slate-800">
          <Filter size={18} className="text-blue-600" />
          <h2 className="font-bold text-sm uppercase tracking-wider">
            Filter Data Laporan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Tanggal Mulai
            </label>
            <div className="relative">
              <CalendarIcon
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Tanggal Akhir
            </label>
            <div className="relative">
              <CalendarIcon
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Cari Nama / RM
            </label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Masukkan kata kunci..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl transition-all shadow-lg shadow-slate-200">
              Terapkan Filter
            </button>
          </div>
        </div>
      </div>

      {/* SUMMARY MINI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          {
            label: "Total Tindakan",
            value: "124",
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "Rata-rata Durasi",
            value: "1j 45m",
            color: "text-amber-600",
            bg: "bg-amber-50",
          },
          {
            label: "Efisiensi Ruangan",
            value: "92%",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm"
          >
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <h3 className={`text-2xl font-black ${stat.color} mt-1`}>
                {stat.value}
              </h3>
            </div>
            <div className={`${stat.bg} p-3 rounded-2xl`}>
              <Activity size={24} className={stat.color} />
            </div>
          </div>
        ))}
      </div>

      {/* DATA TABLE */}
      <div className="bg-white dark:bg-gray-900 rounded-[2rem] shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 dark:bg-gray-800/60 border-b border-slate-100 dark:border-gray-800">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                  Data Pasien
                </th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                  Tindakan Medis
                </th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                  Waktu Selesai
                </th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] text-center">
                  Status
                </th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] text-right">
                  Detail
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-gray-800">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr
                  key={item}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                        <User size={18} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 dark:text-white">
                          BUDI SANTOSO {item}
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                          RM-442129
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="font-semibold text-slate-700 dark:text-slate-200">
                      Debridement Lokal ODC
                    </div>
                    <div className="text-[10px] text-slate-400 italic">
                      Dr. Suroso, Sp.B
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-500 dark:text-slate-400 font-medium tracking-tight">
                    31 Mar 2026, 13:45
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1 rounded-full border border-emerald-100 uppercase">
                      Sukses
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-300 hover:text-blue-600 transition-all border border-transparent hover:border-slate-100">
                      <ChevronRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION INFO */}
        <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
            Menampilkan 1-10 dari 124 data
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl text-xs font-bold text-slate-400 cursor-not-allowed">
              Prev
            </button>
            <button className="px-4 py-2 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl text-xs font-bold text-blue-600 hover:border-blue-600 transition-all">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
