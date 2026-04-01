"use client";

import { LayoutDashboard, Bell, Settings, HelpCircle } from "lucide-react";

export default function IBSLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans selection:bg-blue-100 selection:text-blue-700">
      {/* TOP DECORATIVE BAR (Opsional) */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500"></div>

      {/* SUB-HEADER / BREADCRUMB AREA */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-slate-400">
            <LayoutDashboard size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">
              Registrasi
            </span>
          </div>
          <span className="text-slate-300 text-xs">/</span>
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
            Instalasi Bedah Sentral
          </span>
        </div>

        {/* TOP RIGHT UTILS */}
        <div className="flex items-center gap-5 text-slate-400">
          <button className="hover:text-blue-600 transition-colors relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="hover:text-slate-600 transition-colors">
            <HelpCircle size={18} />
          </button>
          <button className="hover:text-slate-600 transition-colors">
            <Settings size={18} />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-700 leading-none uppercase">
                Admin Surur
              </p>
              <p className="text-[9px] font-bold text-emerald-500 leading-none mt-1 uppercase">
                Petugas IBS
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-white font-bold text-xs shadow-md group-hover:bg-blue-600 transition-all">
              AS
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="relative overflow-hidden">
        {/* Decorative Background Elements (Glassmorphism) */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-emerald-200/20 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Children Render */}
        <div className="relative z-10">{children}</div>
      </div>

      {/* GLOBAL NOTIFICATION AREA (DUMMY) */}
      <div className="fixed bottom-6 right-6 z-[60]">
        <div className="bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right-10 duration-500 border border-slate-700/50 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <p className="text-[10px] font-bold tracking-wider uppercase">
            Monitoring IBS Aktif
          </p>
        </div>
      </div>
    </div>
  );
}
