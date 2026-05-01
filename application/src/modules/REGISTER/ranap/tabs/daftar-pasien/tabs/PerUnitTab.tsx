// tabs/daftar/tabs/PerUnitTab.tsx
"use client";

import { useState } from "react";
import { useRanap } from "../../../hooks/useRanap";
import TablePerUnit from "../../../components/tables/TablePerUnit";
import FilterRanap from "../../../components/ui/FilterRanap";
import { Building2, Search, Users, LayoutGrid, BedDouble } from "lucide-react";

// Kapasitas bed per unit (mock — ganti dari API saat backend tersedia)
const UNIT_KAPASITAS: Record<string, number> = {
  Mawar: 10,
  Melati: 8,
  Cempaka: 6,
  Anggrek: 8,
  ICU: 4,
  ICCU: 4,
  NICU: 6,
  PICU: 6,
  Bedah: 10,
  Interna: 12,
  Anak: 8,
  Kebidanan: 10,
};
const DEFAULT_KAPASITAS = 10; // fallback jika unit belum terdaftar

export default function PerUnitTab() {
  const { data } = useRanap();
  const [filter, setFilter] = useState("");

  const filtered = data.filter((p) =>
    `${p.nama} ${p.diagnosa} ${p.unit}`
      .toLowerCase()
      .includes(filter.toLowerCase()),
  );

  // Statistik per unit dari semua data (bukan filtered)
  const unitStats = Object.entries(
    data.reduce<
      Record<string, { total: number; dirawat: number; selesai: number }>
    >((acc, p) => {
      if (!acc[p.unit]) acc[p.unit] = { total: 0, dirawat: 0, selesai: 0 };
      acc[p.unit].total += 1;
      if (p.status === "DIRAWAT") acc[p.unit].dirawat += 1;
      if (p.status === "SELESAI") acc[p.unit].selesai += 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1].total - a[1].total);

  const totalUnit = unitStats.length;
  const totalPasien = data.length;

  return (
    <div className="space-y-5">
      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Total unit aktif */}
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center shrink-0">
            <LayoutGrid className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total Unit
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {totalUnit}
            </p>
          </div>
        </div>

        {/* Total semua pasien */}
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total Pasien
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {totalPasien}
            </p>
          </div>
        </div>

        {/* Top 2 unit terbanyak */}
        {unitStats.slice(0, 2).map(([unit, stat]) => (
          <div
            key={unit}
            className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm"
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {unit}
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {stat.total}
                <span className="text-xs font-normal text-slate-400 ml-1">
                  pasien
                </span>
              </p>
            </div>
          </div>
        ))}

        {/* Placeholder jika unit kurang dari 2 */}
        {unitStats.length < 2 &&
          Array.from({ length: 2 - unitStats.length }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="bg-slate-50 dark:bg-gray-800/50 border border-dashed border-slate-200 dark:border-gray-700 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4 text-slate-300 dark:text-slate-600" />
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

      {/* Sebaran kapasitas per unit (bar visual) */}
      {unitStats.length > 0 && (
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl px-5 py-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Sebaran Pasien per Unit
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 italic">
              Berdasarkan okupansi bed
            </p>
          </div>
          <div className="space-y-3">
            {unitStats.map(([unit, stat]) => {
              const kapasitas = UNIT_KAPASITAS[unit] ?? DEFAULT_KAPASITAS;
              const pct = Math.min(100, Math.round((stat.dirawat / kapasitas) * 100));
              const sisaBed = Math.max(0, kapasitas - stat.dirawat);

              // Warna bar berdasarkan tingkat hunian
              const barColor =
                pct >= 90
                  ? "bg-red-500 dark:bg-red-400"
                  : pct >= 70
                  ? "bg-amber-500 dark:bg-amber-400"
                  : "bg-violet-500 dark:bg-violet-400";

              const pctColor =
                pct >= 90
                  ? "text-red-600 dark:text-red-400"
                  : pct >= 70
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-slate-400 dark:text-slate-500";

              return (
                <div key={unit}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        {unit}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded font-medium">
                        {stat.dirawat} dirawat
                      </span>
                      {stat.selesai > 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded font-medium">
                          {stat.selesai} selesai
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                        <BedDouble className="w-3 h-3" />
                        {stat.dirawat}/{kapasitas} bed
                      </span>
                      <span className={`text-xs font-semibold ${pctColor} w-9 text-right`}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColor} rounded-full transition-all duration-700`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {sisaBed === 0 && (
                    <p className="text-[10px] text-red-500 dark:text-red-400 mt-0.5 font-medium">
                      ⚠ Kapasitas penuh
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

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
              {data.length}
            </span>{" "}
            pasien untuk kata kunci &quot;{filter}&quot;
          </p>
        )}
      </div>

      {/* Tabel atau empty state */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl py-14 flex flex-col items-center justify-center gap-3 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-violet-400 dark:text-violet-600" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {filter ? "Pasien tidak ditemukan" : "Belum ada data pasien"}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {filter
                ? `Tidak ada hasil untuk "${filter}"`
                : "Data pasien per unit akan muncul di sini"}
            </p>
          </div>
        </div>
      ) : (
        <div>
          <TablePerUnit data={filtered} />
        </div>
      )}
    </div>
  );
}
