// tabs/daftar/DaftarRanap.tsx
"use client";

import { useState } from "react";
import DirawatTab from "./tabs/SedangDirawatTab";
import SelesaiTab from "./tabs/SelesaiDirawatTab";
import PerUnitTab from "./tabs/PerUnitTab";
import { useRanap } from "../../hooks/useRanap";
import { Activity, CheckCircle2, LayoutGrid } from "lucide-react";

const tabs = [
  {
    label: "Dirawat",
    icon: Activity,
    color: "text-amber-500",
    activeBorder: "border-amber-500",
    activeBg: "bg-amber-50/50 dark:bg-amber-900/10",
    activeText: "text-amber-600 dark:text-amber-400",
  },
  {
    label: "Selesai",
    icon: CheckCircle2,
    color: "text-green-500",
    activeBorder: "border-green-500",
    activeBg: "bg-green-50/50 dark:bg-green-900/10",
    activeText: "text-green-600 dark:text-green-400",
  },
  {
    label: "Per Unit",
    icon: LayoutGrid,
    color: "text-violet-500",
    activeBorder: "border-violet-500",
    activeBg: "bg-violet-50/50 dark:bg-violet-900/10",
    activeText: "text-violet-600 dark:text-violet-400",
  },
];

export default function DaftarRanap() {
  const [activeTab, setActiveTab] = useState(0);
  const { dirawat, selesaiList, data } = useRanap();

  // Jumlah badge per tab
  const counts = [dirawat.length, selesaiList.length, data.length];

  const content = [
    <DirawatTab key="dirawat" />,
    <SelesaiTab key="selesai" />,
    <PerUnitTab key="perunit" />,
  ];

  return (
    <div className="space-y-4">
      {/* Sub-tab navigation */}
      <div className="flex items-center gap-1 border-b border-slate-100 dark:border-gray-800">
        {tabs.map(
          ({ label, icon: Icon, activeBorder, activeBg, activeText }, i) => {
            const isActive = activeTab === i;
            return (
              <button
                key={label}
                onClick={() => setActiveTab(i)}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg border-b-2 transition-all ${
                  isActive
                    ? `${activeBorder} ${activeBg} ${activeText}`
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-gray-800/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}

                {/* Badge count */}
                <span
                  className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold transition-colors ${
                    isActive
                      ? "bg-white dark:bg-gray-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-gray-700"
                      : "bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {counts[i]}
                </span>
              </button>
            );
          },
        )}
      </div>

      {/* Tab content */}
      <div>{content[activeTab]}</div>
    </div>
  );
}
