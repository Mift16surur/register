"use client";

import { useState } from "react";
import {
  PlusCircle,
  Users,
  ExternalLink,
  FileBarChart,
  Siren,
  ArrowRightCircle,
} from "lucide-react";

import IGDTabs from "../components/IGDTabs";
import TabInputInfo from "../components/TabInputInfo";
import TabDaftarPasien from "../components/TabDaftarPasien";
import TabPasienRujukan from "../components/TabPasienRujukan";
import TabLaporan from "../components/TabLaporan";

export default function RegistrasiIGDPage() {
  const [activeTab, setActiveTab] = useState("input-info");

  // Helper untuk deskripsi dinamis berdasarkan tab
  const getTabInfo = () => {
    switch (activeTab) {
      case "input-info":
        return "Pendaftaran pasien baru & triase awal";
      case "daftar-pasien":
        return "Monitoring antrean pasien IGD aktif";
      case "pasien-rujukan":
        return "Manajemen rujukan masuk & keluar";
      case "laporan":
        return "Rekapitulasi kunjungan harian IGD";
      default:
        return "";
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8fafc] overflow-hidden">
      {/* HEADER SECTION - Compact & Professional */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="bg-rose-300 p-2.5 rounded-2xl shadow-lg shadow-rose-200 text-white animate-pulse">
            <Siren size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">
                Register IGD
              </h1>
              <span className="bg-rose-100 text-rose-600 text-[9px] font-black px-2 py-0.5 rounded-full border border-rose-200 tracking-widest">
                EMERGENCY
              </span>
            </div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
              <ArrowRightCircle size={12} className="text-rose-500" />
              {getTabInfo()}
            </p>
          </div>
        </div>

        {/* Quick Actions (Contoh: Status Online) */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col items-end">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
              Petugas Aktif
            </p>
            <p className="text-sm font-bold text-slate-700 leading-none mt-1.5 uppercase tracking-tighter">
              Surur, S.Kom
            </p>
          </div>
          <div className="h-10 w-px bg-slate-200"></div>
          <div className="bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">
              Live System
            </span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="flex-1 p-4 lg:p-6 overflow-hidden flex flex-col">
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col overflow-hidden relative">
          {/* TABS NAVIGATION BAR */}
          <div className="px-6 py-2 bg-slate-50/50 border-b border-slate-100">
            <IGDTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* CONTENT AREA - Smooth Transition */}
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="max-w-[1600px] mx-auto h-full">
              {activeTab === "input-info" && <TabInputInfo />}
              {activeTab === "daftar-pasien" && <TabDaftarPasien />}
              {activeTab === "pasien-rujukan" && <TabPasienRujukan />}
              {activeTab === "laporan" && <TabLaporan />}
            </div>
          </div>

          {/* Ticker Kecil di dalam Container (Optional) */}
          <div className="bg-slate-900 px-6 py-2 flex items-center justify-between text-white overflow-hidden">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-80">
                Update Terakhir: {new Date().toLocaleTimeString("id-ID")}
              </span>
            </div>
            <div className="flex gap-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
              <span>IGD v2.1</span>
              <span>Siaga Medika</span>
            </div>
          </div>
        </div>
      </div>

      {/* CSS untuk Scrollbar Cantik */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
