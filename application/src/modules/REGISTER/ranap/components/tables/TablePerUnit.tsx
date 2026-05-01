// components/tables/TablePerUnit.tsx
"use client";

import { useState } from "react";
import { RanapPasien } from "../../types/ranap.type";
import { BedDouble, CalendarDays, UserRound, Clock3, ArrowRightCircle } from "lucide-react";
import Pagination from "../ui/Pagination";

const JAMINAN_BADGE: Record<string, string> = {
  BPJS: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Umum: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "Asuransi Swasta": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

const TINDAK_LANJUT_BADGE: Record<string, string> = {
  Pulang: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400",
  "Rujuk RS": "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
  Meninggal: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  APS: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
};

function formatTanggal(val: string) {
  if (!val) return <span className="text-slate-300 dark:text-slate-600">—</span>;
  return new Date(val).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const PAGE_SIZE = 5;

// Sub-komponen per unit — punya state pagination sendiri
function UnitTable({ unit, pasien }: { unit: string; pasien: RanapPasien[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(pasien.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = pasien.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden">
      {/* Unit Header */}
      <div className="flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-gray-800/60 border-b border-slate-200 dark:border-gray-700">
        <BedDouble className="w-4 h-4 text-violet-500" />
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {unit}
        </span>
        <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 font-medium">
          {pasien.length} pasien
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-100 dark:border-gray-800">
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    #
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <UserRound className="w-3.5 h-3.5" />
                      Nama Pasien / No. RM
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    ID Kunjungan
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    DPJP
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    Jaminan
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5" />
                      Bed
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5" />
                      Tgl Masuk
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5" />
                      Tgl Keluar
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <ArrowRightCircle className="w-3.5 h-3.5" />
                      Tindak Lanjut
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap text-center">
                    <span className="flex items-center gap-1.5 justify-center">
                      <Clock3 className="w-3.5 h-3.5" />
                      LOS
                    </span>
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap text-center">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-gray-800/60">
                {rows.map((p, idx) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-gray-800/40 transition-colors"
                  >
                    {/* No urut global */}
                    <td className="px-4 py-3 text-xs text-slate-400 dark:text-slate-600 font-mono">
                      {(safePage - 1) * PAGE_SIZE + idx + 1}
                    </td>

                    {/* Nama / No RM */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {p.nama}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                        {p.noRM || "—"}
                      </p>
                    </td>

                    {/* ID Kunjungan */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                        {p.idKunjungan || "—"}
                      </span>
                    </td>

                    {/* DPJP */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        {p.dpjp || <span className="text-slate-300 dark:text-slate-600">—</span>}
                      </p>
                    </td>

                    {/* Jaminan */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                          JAMINAN_BADGE[p.jaminan] ??
                          "bg-slate-100 text-slate-600 dark:bg-gray-700 dark:text-slate-300"
                        }`}
                      >
                        {p.jaminan || "—"}
                      </span>
                    </td>

                    {/* Bed */}
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                        {p.bed || "—"}
                      </span>
                    </td>

                    {/* Tanggal Masuk */}
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300">
                      {formatTanggal(p.tanggalMasuk)}
                    </td>

                    {/* Tanggal Keluar */}
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300">
                      {formatTanggal(p.tanggalKeluar)}
                    </td>

                    {/* Tindak Lanjut */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      {p.tindakLanjut ? (
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                            TINDAK_LANJUT_BADGE[p.tindakLanjut] ??
                            "bg-slate-100 text-slate-600 dark:bg-gray-700 dark:text-slate-300"
                          }`}
                        >
                          {p.tindakLanjut}
                        </span>
                      ) : (
                        <span className="text-slate-300 dark:text-slate-600 text-xs">—</span>
                      )}
                    </td>

                    {/* LOS */}
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          p.los >= 7
                            ? "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                            : p.los >= 4
                            ? "bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                            : "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                        }`}
                      >
                        {p.los ?? 0} hr
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                      {p.status === "DIRAWAT" ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                          Dirawat
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Selesai
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination per unit */}
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={pasien.length}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
  );
}

// ── Export default ──────────────────────────────────────
export default function TablePerUnit({ data }: { data: RanapPasien[] }) {
  const grouped = data.reduce<Record<string, RanapPasien[]>>((acc, curr) => {
    if (!acc[curr.unit]) acc[curr.unit] = [];
    acc[curr.unit].push(curr);
    return acc;
  }, {});

  if (Object.keys(grouped).length === 0) {
    return (
      <div className="py-12 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600">
        <BedDouble className="w-8 h-8" />
        <p className="text-sm">Tidak ada data pasien</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([unit, pasien]) => (
        <UnitTable key={unit} unit={unit} pasien={pasien} />
      ))}
    </div>
  );
}
