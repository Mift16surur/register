// components/tables/TableRanap.tsx
"use client";

import { useState } from "react";
import { RanapPasien } from "../../types/ranap.type";
import { BedDouble, CalendarDays, CheckCircle2, UserRound } from "lucide-react";
import Pagination from "../ui/Pagination";

const PAGE_SIZE = 10;

const JAMINAN_BADGE: Record<string, string> = {
  BPJS: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Umum: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "Asuransi Swasta":
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

const KATEGORI_BADGE: Record<string, string> = {
  Dewasa: "bg-slate-100 text-slate-600 dark:bg-gray-700 dark:text-slate-300",
  Anak: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
};

function formatTanggal(val: string) {
  if (!val) return <span className="text-slate-300 dark:text-slate-600">—</span>;
  return new Date(val).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const thClass =
  "px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide whitespace-nowrap";

export default function TableRanap({
  data,
  onSelesai,
}: {
  data: RanapPasien[];
  onSelesai?: (id: string) => void;
}) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset ke halaman 1 jika data berubah dan halaman saat ini melebihi total halaman
  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedData = data.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  if (data.length === 0) {
    return (
      <div className="py-14 flex flex-col items-center gap-3 text-slate-400 dark:text-slate-600">
        <BedDouble className="w-8 h-8" />
        <p className="text-sm font-medium">Tidak ada data pasien</p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 dark:border-gray-800 bg-slate-50/80 dark:bg-gray-800/60">
            <tr>
              <th className={thClass}>#</th>
              <th className={thClass}>
                <span className="flex items-center gap-1.5">
                  <UserRound className="w-3.5 h-3.5" />
                  Nama | No. RM
                </span>
              </th>
              <th className={thClass}>ID Kunjungan</th>
              <th className={thClass}>Kategori</th>
              <th className={thClass}>Penjamin</th>
              <th className={thClass}>Diagnosa Masuk</th>
              <th className={thClass}>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  Tgl Masuk
                </span>
              </th>
              <th className={thClass}>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  Tgl Keluar
                </span>
              </th>
              <th className={thClass}>Ruang</th>
              <th className={thClass}>
                <span className="flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5" />
                  Bed
                </span>
              </th>
              <th className={`${thClass} text-center`}>Status</th>
              {onSelesai && <th className={`${thClass} text-center`}>Aksi</th>}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50 dark:divide-gray-800/60">
            {paginatedData.map((p, idx) => (
              <tr
                key={p.id}
                className="hover:bg-slate-50/70 dark:hover:bg-gray-800/40 transition-colors"
              >
                {/* No urut global */}
                <td className="px-4 py-3 text-xs text-slate-400 dark:text-slate-600 font-mono">
                  {(safePage - 1) * PAGE_SIZE + idx + 1}
                </td>

                {/* Nama | No. RM */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                    {p.nama || "—"}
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

                {/* Kategori */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      KATEGORI_BADGE[p.kategori ?? ""] ??
                      "bg-slate-100 text-slate-500 dark:bg-gray-700 dark:text-slate-400"
                    }`}
                  >
                    {p.kategori || "—"}
                  </span>
                </td>

                {/* Penjamin */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      JAMINAN_BADGE[p.jaminan ?? ""] ??
                      "bg-slate-100 text-slate-500 dark:bg-gray-700 dark:text-slate-400"
                    }`}
                  >
                    {p.jaminan || "—"}
                  </span>
                </td>

                {/* Diagnosa */}
                <td className="px-4 py-3 max-w-[200px]">
                  <p
                    className="text-xs text-slate-600 dark:text-slate-300 truncate"
                    title={p.diagnosa}
                  >
                    {p.diagnosa || "—"}
                  </p>
                </td>

                {/* Tanggal Masuk */}
                <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300">
                  {formatTanggal(p.tanggalMasuk)}
                </td>

                {/* Tanggal Keluar */}
                <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300">
                  {formatTanggal(p.tanggalKeluar)}
                </td>

                {/* Ruang */}
                <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-700 dark:text-slate-200 font-medium">
                  {p.unit || "—"}
                </td>

                {/* Bed */}
                <td className="px-4 py-3 whitespace-nowrap text-center">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                    {p.bed || "—"}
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

                {/* Aksi */}
                {onSelesai && (
                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    {p.status === "DIRAWAT" ? (
                      <button
                        onClick={() => onSelesai(p.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white transition-colors shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selesai
                      </button>
                    ) : (
                      <span className="text-slate-300 dark:text-slate-600 text-xs">
                        —
                      </span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={data.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
