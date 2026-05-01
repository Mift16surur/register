"use client";

import { useState } from "react";
import {
  FilePlus2,
  Users2,
  MonitorPlay,
  BarChart3,
  Stethoscope,
} from "lucide-react";

// Import sub-modul
import InputRencanaOperasiPage from "./tabs/input_rencana_operasi/page";
import DaftarPasienPage from "./tabs/daftar_pasien/page";
import DisplayRencanaPage from "./tabs/display_rencana/page";
import LaporanIBSPage from "./tabs/laporan/page";

const menuItems = [
  {
    label: "Input Rencana",
    icon: <FilePlus2 size={18} />,
    color: "hover:text-blue-600 dark:hover:text-blue-400",
  },
  {
    label: "Daftar Pasien",
    icon: <Users2 size={18} />,
    color: "hover:text-emerald-600 dark:hover:text-emerald-400",
  },
  {
    label: "Display Antrean",
    icon: <MonitorPlay size={18} />,
    color: "hover:text-rose-600 dark:hover:text-rose-400",
  },
  {
    label: "Laporan IBS",
    icon: <BarChart3 size={18} />,
    color: "hover:text-purple-600 dark:hover:text-purple-400",
  },
];

export default function IBSPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-gray-950 flex flex-col transition-colors duration-300">
      {/* NAVIGASI HEADER STICKY */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-slate-200 dark:border-gray-800 px-6 py-4 transition-colors duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full">
          {/* Logo & Judul Modul */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 dark:bg-slate-700 p-2 rounded-xl text-white shadow-lg">
              <Stethoscope size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 dark:text-white tracking-tight leading-none">
                IBS MODULE
              </h1>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mt-1">
                Instalasi Bedah Sentral
              </p>
            </div>
          </div>

          {/* Navigasi Tab Modern */}
          <nav className="flex items-center bg-slate-100 dark:bg-gray-800 p-1 rounded-2xl border border-slate-200 dark:border-gray-700">
            {menuItems.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300
                  ${
                    activeTab === i
                      ? "bg-white dark:bg-gray-700 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-gray-600 ring-1 ring-black/5 dark:ring-white/10"
                      : `text-slate-500 dark:text-slate-400 ${item.color} hover:bg-white/50 dark:hover:bg-gray-700/50`
                  }
                `}
              >
                <span
                  className={activeTab === i ? "text-blue-600 dark:text-blue-400" : "opacity-70"}
                >
                  {item.icon}
                </span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTENT AREA */}
      <main className="flex-1 w-full p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-full rounded-[2.5rem] bg-transparent">
          {activeTab === 0 && <InputRencanaOperasiPage />}
          {activeTab === 1 && <DaftarPasienPage />}
          {activeTab === 2 && <DisplayRencanaPage />}
          {activeTab === 3 && <LaporanIBSPage />}
        </div>
      </main>

      {/* FOOTER STATUS */}
      <footer className="px-8 py-3 bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-gray-800 flex justify-between items-center transition-colors duration-300">
        <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Database Connected
          </div>
          <span className="hidden sm:inline opacity-30">|</span>
          <div className="hidden sm:block italic lowercase">
            ibs-v2.0-stable
          </div>
        </div>
        <div className="text-[10px] font-bold text-slate-300 dark:text-slate-600 uppercase">
          © 2026 Siaga Digital Inovasi
        </div>
      </footer>
    </div>
  );
}
