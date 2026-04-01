"use client";

import { FileBarChart } from "lucide-react";

export default function TabLaporan() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h2 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Laporan</h2>
      <div className="h-64 rounded-xl border-2 border-dashed border-slate-200 dark:border-gray-800 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 dark:bg-gray-900/50">
        <FileBarChart className="w-10 h-10 mb-2 opacity-20" />
        Data Laporan
      </div>
    </div>
  );
}
