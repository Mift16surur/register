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
    color: "hover:text-blue-600",
  },
  {
    label: "Daftar Pasien",
    icon: <Users2 size={18} />,
    color: "hover:text-emerald-600",
  },
  {
    label: "Display Antrean",
    icon: <MonitorPlay size={18} />,
    color: "hover:text-rose-600",
  },
  {
    label: "Laporan IBS",
    icon: <BarChart3 size={18} />,
    color: "hover:text-purple-600",
  },
];

export default function IBSPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-[#fcfcfd] flex flex-col">
      {/* NAVIGASI HEADER 
          Dibuat sticky agar saat scroll konten, menu tetap mudah diakses
      */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 max-w-[1600px] mx-auto w-full">
          {/* Logo & Judul Modul */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-xl text-white shadow-lg">
              <Stethoscope size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight leading-none">
                IBS MODULE
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
                Instalasi Bedah Sentral
              </p>
            </div>
          </div>

          {/* Navigasi Tab Modern */}
          <nav className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
            {menuItems.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300
                  ${
                    activeTab === i
                      ? "bg-white text-slate-900 shadow-sm border border-slate-200 ring-1 ring-black/5"
                      : `text-slate-500 ${item.color} hover:bg-white/50`
                  }
                `}
              >
                <span
                  className={activeTab === i ? "text-blue-600" : "opacity-70"}
                >
                  {item.icon}
                </span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTENT AREA 
          Menggunakan transisi fade-in untuk pengalaman pengguna yang lebih halus
      */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-full rounded-[2.5rem] bg-transparent">
          {activeTab === 0 && <InputRencanaOperasiPage />}
          {activeTab === 1 && <DaftarPasienPage />}
          {activeTab === 2 && <DisplayRencanaPage />}
          {activeTab === 3 && <LaporanIBSPage />}
        </div>
      </main>

      {/* Info Status Kecil di Footer Page */}
      <footer className="px-8 py-3 bg-white border-t border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Database Connected
          </div>
          <span className="hidden sm:inline opacity-30">|</span>
          <div className="hidden sm:block italic lowercase">
            ibs-v2.0-stable
          </div>
        </div>
        <div className="text-[10px] font-bold text-slate-300 uppercase">
          © 2026 RS Digital System
        </div>
      </footer>
    </div>
  );
}
