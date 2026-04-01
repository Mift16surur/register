// pages/page.tsx
"use client";

import { useState } from "react";
import TabsRanap from "./components/ui/TabsRanap";
import InputRanap from "./tabs/input-pasien/InputPasienRanap";
import DaftarRanap from "./tabs/daftar-pasien/DaftarPasienRanap";
import { useRanap } from "./hooks/useRanap";
import {
  ClipboardList,
  UserPlus,
  Users,
  CheckCircle2,
  Activity,
} from "lucide-react";

export default function RanapPage() {
  const [tab, setTab] = useState(0);
  const { data, dirawat, selesaiList } = useRanap();

  const tabs = ["Input Pasien", "Daftar Pasien"];

  const content = [<InputRanap key="input" />, <DaftarRanap key="daftar" />];

  const stats = [
    {
      label: "Total Pasien",
      value: data.length,
      icon: Users,
      bg: "bg-blue-50 dark:bg-blue-900/30",
      iconColor: "text-blue-600 dark:text-blue-400",
      accent: "border-l-blue-500",
    },
    {
      label: "Sedang Dirawat",
      value: dirawat.length,
      icon: Activity,
      bg: "bg-amber-50 dark:bg-amber-900/30",
      iconColor: "text-amber-600 dark:text-amber-400",
      accent: "border-l-amber-500",
    },
    {
      label: "Selesai Dirawat",
      value: selesaiList.length,
      icon: CheckCircle2,
      bg: "bg-green-50 dark:bg-green-900/30",
      iconColor: "text-green-600 dark:text-green-400",
      accent: "border-l-green-500",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
            <ClipboardList className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Rawat Inap
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Manajemen pasien rawat inap — input, monitoring, dan rekap per
              unit
            </p>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon, bg, iconColor, accent }) => (
          <div
            key={label}
            className={`bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 border-l-4 ${accent} rounded-xl px-4 py-3.5 flex items-center gap-4 shadow-sm`}
          >
            <div
              className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center shrink-0`}
            >
              <Icon className={`w-5 h-5 ${iconColor}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tab navigation + content */}
      <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        {/* Tab header */}
        <div className="px-6 pt-4 border-b border-slate-100 dark:border-gray-800">
          <div className="flex items-center gap-1">
            {tabs.map((t, i) => {
              const Icon = i === 0 ? UserPlus : Users;
              const isActive = tab === i;
              return (
                <button
                  key={t}
                  onClick={() => setTab(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-all ${
                    isActive
                      ? "border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/10"
                      : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-gray-800/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <div className="p-6">{content[tab]}</div>
      </div>
    </div>
  );
}
