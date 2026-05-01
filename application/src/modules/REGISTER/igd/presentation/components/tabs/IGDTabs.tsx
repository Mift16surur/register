"use client";

import React from "react";
import {
  FileText,
  Users,
  UserPlus,
  FileBarChart,
  LucideIcon,
} from "lucide-react";

interface TabItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

const tabs: TabItem[] = [
  { id: "input-info", label: "Input Info Rujukan", icon: UserPlus },
  { id: "daftar-pasien", label: "Daftar Pasien", icon: Users },
  { id: "pasien-rujukan", label: "Pasien Rujukan", icon: FileText },
  { id: "laporan", label: "Laporan", icon: FileBarChart },
];

interface IGDTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function IGDTabs({ activeTab, setActiveTab }: IGDTabsProps) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto px-4 py-2 custom-scrollbar">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              group relative flex items-center gap-2.5 px-6 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap outline-none
              ${
                isActive
                  ? "bg-rose-50 text-black shadow-sm border border-rose-100"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }
            `}
          >
            {/* Icon dengan Animasi Bounce saat Active */}
            <Icon
              size={18}
              className={`
                transition-all duration-300 
                ${isActive ? "scale-110 stroke-[2.5px]" : "group-hover:scale-110 opacity-70"}
              `}
            />

            {/* Label dengan Font Bold */}
            <span
              className={`text-xs font-black uppercase tracking-wider transition-colors ${isActive ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`}
            >
              {tab.label}
            </span>

            {/* Active Indicator Dot */}
            {isActive && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500 border-2 border-white"></span>
              </span>
            )}

            {/* Subtle Glow Effect saat Active */}
            {isActive && (
              <div className="absolute inset-0 bg-rose-500/5 blur-xl rounded-2xl -z-10 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}
