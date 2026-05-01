"use client";

import { useState, useEffect } from "react";
import {
  Siren,
  PlusCircle,
  Users,
  ExternalLink,
  FileBarChart,
  ArrowRightCircle,
} from "lucide-react";

// Import sub-modul
import TabInputInfo from "../components/tabs/TabInputInfo";
import TabDaftarPasien from "../components/tabs/TabDaftarPasien";
import TabPasienRujukan from "../components/tabs/TabPasienRujukan";
import TabLaporan from "../components/tabs/TabLaporan";

const menuItems = [
  {
    id: "input-info",
    label: "Input info perujuk",
    icon: <PlusCircle size={18} />,
    color: "hover:text-indigo-700 dark:hover:text-indigo-400",
    description: "Pendaftaran pasien baru & triase awal",
  },
  {
    id: "daftar-pasien",
    label: "Daftar Pasien",
    icon: <Users size={18} />,
    color: "hover:text-blue-600 dark:hover:text-blue-400",
    description: "Monitoring antrean pasien IGD aktif",
  },
  {
    id: "pasien-rujukan",
    label: "Pasien Rujukan",
    icon: <ExternalLink size={18} />,
    color: "hover:text-emerald-600 dark:hover:text-emerald-400",
    description: "Manajemen rujukan masuk & keluar",
  },
  {
    id: "laporan",
    label: "Laporan IGD",
    icon: <FileBarChart size={18} />,
    color: "hover:text-amber-600 dark:hover:text-amber-400",
    description: "Rekapitulasi kunjungan harian IGD",
  },
];

export default function RegistrasiIGDPage() {
  const [activeTab, setActiveTab] = useState("input-info");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    // Set initial time on client
    setCurrentTime(new Date().toLocaleTimeString("id-ID"));
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString("id-ID"));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Cari item menu yang aktif untuk menampilkan deskripsi
  const activeMenuInfo = menuItems.find((item) => item.id === activeTab);

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-gray-950 flex flex-col transition-colors duration-300">
      {/* NAVIGASI HEADER STICKY */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-slate-200 dark:border-gray-800 px-6 py-2 transition-colors duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full px-0 py-2">
          {/* Logo & Judul Modul */}
          <div className="flex items-center gap-4">
            <div className="bg-indigo-500 p-2.5 rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 text-white animate-pulse">
              <Siren size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-slate-800 dark:text-white tracking-tight uppercase">
                  Register IGD
                </h1>
                <span className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-[9px] font-black px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800 tracking-widest">
                  EMERGENCY
                </span>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 mt-1">
                <ArrowRightCircle size={12} className="text-indigo-500 dark:text-indigo-400" />
                {activeMenuInfo?.description}
              </p>
            </div>
          </div>

          {/* Navigasi Tab Modern */}
          <nav className="flex items-center bg-slate-100 dark:bg-gray-800 p-1 rounded-2xl border border-slate-200 dark:border-gray-700">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300
                  ${
                    activeTab === item.id
                      ? "bg-white dark:bg-gray-700 text-indigo-700 dark:text-indigo-300 shadow-sm border border-slate-200 dark:border-gray-600 ring-1 ring-black/5 dark:ring-white/10"
                      : `text-slate-500 dark:text-slate-400 ${item.color} hover:bg-white/50 dark:hover:bg-gray-700/50`
                  }
                `}
              >
                <span
                  className={
                    activeTab === item.id
                      ? "text-indigo-700 dark:text-indigo-400"
                      : "opacity-70"
                  }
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
      <main className="flex-1 w-full pt-4 px-2 md:px-6 lg:px-8 animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-full">
          {activeTab === "input-info" && <TabInputInfo />}
          {activeTab === "daftar-pasien" && <TabDaftarPasien />}
          {activeTab === "pasien-rujukan" && <TabPasienRujukan />}
          {activeTab === "laporan" && <TabLaporan />}
        </div>
      </main>

      {/* FOOTER STATUS */}
      <footer className="px-8 py-3 bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-gray-800 flex justify-between items-center transition-colors duration-300">
        <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            System Live: {currentTime}
          </div>
          <span className="hidden sm:inline opacity-30">|</span>
          <div className="hidden sm:block italic lowercase text-slate-300 dark:text-slate-600">
            igd-v2.1-stable
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">
          <span className="opacity-50">Copyright:</span>
          <span className="text-slate-600 dark:text-slate-400">2026</span>
        </div>
      </footer>
    </div>
  );
}
