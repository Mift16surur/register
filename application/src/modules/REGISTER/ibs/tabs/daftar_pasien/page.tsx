"use client";

import { useState } from "react";
import { usePasienOperasi } from "../../hooks/usePasienOperasi";
import {
  CalendarClock,
  Stethoscope,
  Activity,
  CheckCircle2,
  LayoutDashboard,
} from "lucide-react"; // Import ikon untuk kesan modern

// Import komponen tab Anda
import RencanaOperasiTab from "./tabs/RencanaOperasiTab";
import PasienOperasiTab from "./tabs/PasienOperasiTab";
import RecoveryTab from "./tabs/RecoveryTab";
import SelesaiTab from "./tabs/SelesaiTab";


export default function Page() {
  const [activeTab, setActiveTab] = useState(0);
  const { rencana, operasi, recovery, selesai, refresh } = usePasienOperasi();

  const tabMenu = [
    {
      label: "Rencana Operasi",
      icon: <CalendarClock size={18} />,
      color: "text-blue-600",
      bg: "bg-blue-50",
      count: rencana.length,
    },
    {
      label: "Sedang Operasi",
      icon: <Stethoscope size={18} />,
      color: "text-rose-600",
      bg: "bg-rose-50",
      count: operasi.length,
    },
    {
      label: "Recovery Room",
      icon: <Activity size={18} />,
      color: "text-amber-600",
      bg: "bg-amber-50",
      count: recovery.length,
    },
    {
      label: "Selesai",
      icon: <CheckCircle2 size={18} />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      count: selesai.length,
    },
  ];

  const tabContent = [
    <RencanaOperasiTab 
      key="rencana" 
      rencana={rencana} 
      onRefresh={refresh} 
      setActiveTab={setActiveTab} 
    />,
    <PasienOperasiTab 
      key="operasi" 
      operasi={operasi} 
      onRefresh={refresh} 
    />,
    <RecoveryTab 
      key="recovery" 
      recovery={recovery} 
      onRefresh={refresh} 
    />,
    <SelesaiTab 
      key="selesai" 
      selesai={selesai} 
      onRefresh={refresh} 
    />,
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-gray-950 w-full">
      {/* Header Area */}
      <div className="bg-white dark:bg-gray-900 border-b border-slate-200 px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-lg shadow-emerald-100">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                Monitoring Pasien OK
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Pantau alur kerja kamar operasi secara real-time
              </p>
            </div>
          </div>

          {/* Tab Navigation Container */}
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200/60 overflow-x-auto">
            {tabMenu.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                  ${activeTab === i ? `bg-white ${item.color} shadow-sm border border-slate-200` : "text-slate-500 hover:bg-slate-200/50"}
                `}
              >
                {item.icon}
                {item.label}
                {item.count > 0 && (
                  <span
                    className={`ml-1 px-2 py-0.5 rounded-full text-[10px] ${activeTab === i ? "bg-slate-100" : "bg-slate-200 text-slate-600"}`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="p-8 animate-in fade-in duration-500">
        {/* Wrapper untuk konten tab agar seragam dengan desain form sebelumnya */}
        <div className="w-full transition-all">{tabContent[activeTab]}</div>
      </main>

      {/* Footer Info (Opsional) */}
      <footer className="px-8 py-4 border-t border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Sistem Online
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-400 font-medium">
          Terakhir diperbarui: {new Date().toLocaleTimeString("id-ID")}
        </p>
      </footer>
    </div>
  );
}
