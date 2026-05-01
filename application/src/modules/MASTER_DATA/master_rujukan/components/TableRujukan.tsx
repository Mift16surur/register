"use client";

import React from "react";
import { Edit2, Trash2, MapPin, Phone, ExternalLink } from "lucide-react";
import { StatusBadge } from "./master/shared"; // Import Badge yang sudah kita buat

interface TableRujukanProps {
  data: any[];
  onDelete: (id: number) => void;
  onEdit: (item: any) => void;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export default function TableRujukan({
  data,
  onDelete,
  onEdit,
  currentPage,
  itemsPerPage,
  totalPages,
  totalItems,
  onPageChange,
}: TableRujukanProps) {
  return (
    <div className="flex flex-col bg-white dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          {/* Header dengan background tipis dan teks tebal */}
          <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                No
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Instansi & Alamat
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Wilayah
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Kontak
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Lokasi (Maps)
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                Status
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider text-[11px] text-center">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group"
                >
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    <div className="text-xs font-bold text-slate-400">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </div>
                  </td>
                  {/* Kolom Nama & Alamat Gabungan agar ringkas */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {item.nama}
                      </span>
                      <span className="text-slate-500 text-xs mt-0.5 line-clamp-1 italic">
                        {item.alamat}
                      </span>
                    </div>
                  </td>

                  {/* Kolom Wilayah */}
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    <div className="text-xs uppercase font-medium">
                      {item.kecamatan}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.kota}, {item.provinsi}
                    </div>
                  </td>

                  {/* Kolom Kontak */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <Phone size={14} className="text-blue-500" />
                      <span className="text-xs">{item.noTelp || "-"}</span>
                    </div>
                  </td>

                  {/* Kolom Maps Modern */}
                  <td className="px-6 py-4">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${item.latitude},${item.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-all text-[11px]"
                    >
                      <MapPin size={12} />
                      <span>Lihat Map</span>
                      <ExternalLink size={10} />
                    </a>
                  </td>

                  {/* Kolom Status (Menggunakan Badge yang kita buat sebelumnya) */}
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  {/* Kolom Aksi */}
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onEdit(item)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all"
                        title="Edit Data"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-all"
                        title="Hapus Data"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-10 text-center text-slate-400 italic"
                >
                  Data tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalItems > 0 && (
        <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/20 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            Menampilkan <span className="text-slate-700 dark:text-slate-200">{(currentPage - 1) * itemsPerPage + 1}</span> sampai <span className="text-slate-700 dark:text-slate-200">{Math.min(currentPage * itemsPerPage, totalItems)}</span> dari <span className="text-slate-700 dark:text-slate-200">{totalItems}</span> data
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-400 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Sebelumnya
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(page => {
                  if (totalPages <= 5) return true;
                  return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                })
                .map((page, index, array) => (
                  <React.Fragment key={page}>
                    {index > 0 && array[index - 1] !== page - 1 && (
                      <span className="text-slate-400 px-1 text-xs">...</span>
                    )}
                    <button
                      onClick={() => onPageChange(page)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                        currentPage === page
                          ? "bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none"
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}
            </div>

            <button
              onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-1.5 rounded-lg border border-slate-400 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Selanjutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
