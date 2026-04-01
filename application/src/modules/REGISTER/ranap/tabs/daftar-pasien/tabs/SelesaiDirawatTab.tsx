// tabs/daftar/tabs/SelesaiTab.tsx
"use client";

import { useState } from "react";
import { useRanap } from "../../../hooks/useRanap";
import TableRanap from "../../../components/tables/TableRanap";
import FilterRanap from "../../../components/ui/FilterRanap";
import { CheckCircle2, Users, Search, BarChart2 } from "lucide-react";

export default function SelesaiTab() {
  const { selesaiList } = useRanap();
  const [filter, setFilter] = useState("");

  const filtered = selesaiList.filter((p) =>
    `${p.nama} ${p.diagnosa} ${p.unit}`
      .toLowerCase()
      .includes(filter.toLowerCase()),
  );

  // Statistik per unit
  const unitCount = selesaiList.reduce<Record<string, number>>((acc, p) => {
    acc[p.unit] = (acc[p.unit] ?? 0) + 1;
    return acc;
  }, {});
  const topUnits = Object.entries(unitCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2);

  return (
    <div className="space-y-5">
      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Total selesai */}
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total Selesai
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {selesaiList.length}
            </p>
          </div>
        </div>

        {/* Hasil filter */}
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
            <Search className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hasil Filter
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {filtered.length}
            </p>
          </div>
        </div>

        {/* Top 2 unit */}
        {topUnits.map(([unit, count]) => (
          <div
            key={unit}
            className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
              <BarChart2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {unit}
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {count}
                <span className="text-xs font-normal text-slate-400 ml-1">
                  pasien
                </span>
              </p>
            </div>
          </div>
        ))}

        {/* Placeholder jika unit kurang dari 2 */}
        {topUnits.length < 2 &&
          Array.from({ length: 2 - topUnits.length }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="bg-slate-50 dark:bg-gray-800/50 border border-dashed border-slate-200 dark:border-gray-700 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-slate-300 dark:text-slate-600" />
              </div>
              <div>
                <p className="text-xs text-slate-300 dark:text-slate-600">
                  Unit
                </p>
                <p className="text-xl font-bold text-slate-200 dark:text-slate-700">
                  —
                </p>
              </div>
            </div>
          ))}
      </div>

      {/* Filter + info */}
      <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 shadow-sm">
        <FilterRanap onChange={setFilter} />
        {filter && (
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Menampilkan{" "}
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {filtered.length}
            </span>{" "}
            dari{" "}
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {selesaiList.length}
            </span>{" "}
            pasien untuk kata kunci &quot;{filter}&quot;
          </p>
        )}
      </div>

      {/* Tabel atau empty state */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl py-14 flex flex-col items-center justify-center gap-3 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-400 dark:text-green-600" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {filter ? "Pasien tidak ditemukan" : "Belum ada pasien selesai"}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {filter
                ? `Tidak ada hasil untuk "${filter}"`
                : "Riwayat pasien yang telah selesai dirawat akan muncul di sini"}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
          <TableRanap data={filtered} />
        </div>
      )}
    </div>
  );
}
