"use client";

import { usePasienOperasi } from "../../hooks/usePasienOperasi";
import CardDisplayOperasi from "../../components/cards/CardDisplayOperasi";
import {
  CalendarClock,
  PlayCircle,
  Activity,
  CheckCircle2,
  Layout,
} from "lucide-react";

export default function DisplayBoard() {
  const { rencana, operasi, recovery, selesai } = usePasienOperasi();

  const columns = [
    {
      title: "Rencana",
      data: rencana,
      icon: <CalendarClock size={20} />,
      color: "border-blue-500",
      bg: "bg-blue-50/50",
      accent: "bg-blue-500",
    },
    {
      title: "Sedang Operasi",
      data: operasi,
      icon: <PlayCircle size={20} className="animate-pulse" />,
      color: "border-rose-500",
      bg: "bg-rose-50/50",
      accent: "bg-rose-500",
    },
    {
      title: "Recovery Room",
      data: recovery,
      icon: <Activity size={20} />,
      color: "border-amber-500",
      bg: "bg-amber-50/50",
      accent: "bg-amber-500",
    },
    {
      title: "Selesai",
      data: selesai,
      icon: <CheckCircle2 size={20} />,
      color: "border-emerald-500",
      bg: "bg-emerald-50/50",
      accent: "bg-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100/50 p-6 w-full overflow-hidden flex flex-col">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
          <div className="bg-slate-800 p-2.5 rounded-xl text-white shadow-lg">
            <Layout size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
              Display Antrean Kamar Operasi
            </h1>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
              Update Terakhir: {new Date().toLocaleTimeString("id-ID")}
            </p>
          </div>
        </div>

        <div className="hidden md:flex gap-4">
          <div className="bg-white dark:bg-gray-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-gray-700 shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs font-bold text-slate-600 tracking-wider">
              LIVE MONITORING
            </span>
          </div>
        </div>
      </div>

      {/* Kanban Board Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1 h-full items-start">
        {columns.map((col) => (
          <div
            key={col.title}
            className={`flex flex-col h-full rounded-3xl border-t-4 ${col.color} ${col.bg} p-4 transition-all duration-300 shadow-sm`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-6 px-2">
              <div className="flex items-center gap-2.5 text-slate-700">
                <div className={`${col.accent} p-1.5 rounded-lg text-white`}>
                  {col.icon}
                </div>
                <h3 className="font-black text-sm uppercase tracking-wider">
                  {col.title}
                </h3>
              </div>
              <span className="bg-white dark:bg-gray-900 border border-slate-200 text-slate-600 px-2.5 py-0.5 rounded-full text-xs font-black shadow-sm">
                {col.data.length}
              </span>
            </div>

            {/* Cards Container */}
            <div className="space-y-4 overflow-y-auto max-h-[70vh] custom-scrollbar px-1">
              {col.data.length > 0 ? (
                col.data.map((d: any) => (
                  <div
                    key={d.id}
                    className="transition-transform duration-200 hover:-translate-y-1"
                  >
                    <CardDisplayOperasi data={d} />
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 opacity-30 border-2 border-dashed border-slate-300 rounded-2xl">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest italic">
                    Tidak ada data
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info (Opsional, untuk display publik) */}
      <div className="mt-8 py-3 px-6 bg-slate-800 rounded-2xl text-white flex justify-between items-center shadow-xl">
        <p className="text-xs font-medium opacity-80 italic italic">
          Harap keluarga pasien menunggu di ruang tunggu yang telah disediakan.
        </p>
        <div className="flex gap-4 text-[10px] font-black tracking-widest uppercase">
          <span className="text-blue-400">Rencana</span>
          <span className="text-rose-400">Operasi</span>
          <span className="text-amber-400">Recovery</span>
          <span className="text-emerald-400">Selesai</span>
        </div>
      </div>
    </div>
  );
}
