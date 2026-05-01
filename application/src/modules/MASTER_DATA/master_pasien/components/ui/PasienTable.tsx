"use client";

import React from "react";
import {
  MoreVertical,
  User,
  Calendar,
  MoreHorizontal,
  ChevronRight,
  UserCircle2,
  Pencil,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { usePatients } from "../../hooks/usePasien";
import { Pasien } from "../../types/pasien.type";
import { useDeletePatient } from "../../hooks/useDeletePasien";

interface Props {
  searchTerm?: string;
  data: Pasien[];
  loading: boolean;
  onRefresh?: () => void;
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function PasienTable({
  searchTerm,
  data,
  loading,
  onRefresh,
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}: Props) {
  const { handleDelete, isDeleting } = useDeletePatient();

  // 1. SKELETON LOADING STATE
  if (loading) {
    return (
      <div className="w-full space-y-4 p-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-16 w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  // 2. PAGINATION CALCULATIONS
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  // Use data directly as it's already paginated from server
  const tableData = data || [];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar flex-1">
        <table className="w-full border-collapse text-left min-w-[1600px]">
          {/* Header Tabel */}
          <thead className="bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[60px] text-center">
                No
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[280px]">
                Identitas Pasien
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[150px]">
                NIK
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[180px]">
                Kontak & Info Dasar
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[350px]">
                Alamat Domisili
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[220px]">
                Jaminan & No. Kartu
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[120px] text-center sticky right-[100px] bg-white dark:bg-slate-900 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.05)] border-l border-slate-100 dark:border-slate-800 z-20">
                Status
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 w-[100px] text-center sticky right-0 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 z-20">
                Aksi
              </th>
            </tr>
          </thead>

          {/* Isi Tabel */}
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {tableData.length > 0 ? (
              tableData.map((p, index) => (
                <tr
                  key={p.id}
                  className="group hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all duration-200"
                >
                  {/* Column No */}
                  <td className="px-4 py-4 text-center">
                    <span className="text-xs font-bold text-slate-400">
                      {startIndex + index + 1}
                    </span>
                  </td>

                  {/* Identitas Pasien (No RM & Nama) */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                        <User size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-blue-500 uppercase tracking-tighter mb-0.5">
                          {p.noRM || "RM-XXXX"}
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {p.namaPasien}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* NIK */}
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                      {p.nik || "N/A"}
                    </span>
                  </td>

                  {/* Kontak & Info Dasar (JK, Tgl Lahir, Umur) */}
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${p.jenisKelamin === "Laki-laki" ? "bg-blue-400" : "bg-pink-400"}`}
                        />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          {p.jenisKelamin}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                        <Calendar size={12} />
                        {p.tanggalLahir} ({p.umur} Thn)
                      </div>
                    </div>
                  </td>

                  {/* Alamat Domisili */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col max-w-[300px]">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200 line-clamp-1">
                        {p.kelurahan}, {p.kecamatan}
                      </span>
                      <span className="text-[11px] text-slate-400 italic mb-1">
                        {p.kota}, {p.provinsi}
                      </span>
                      <span className="text-[10px] text-slate-500 line-clamp-1 border-t border-slate-50 dark:border-slate-800 pt-1">
                        {p.alamatLengkap}
                      </span>
                    </div>
                  </td>

                  {/* Jaminan & No. Kartu */}
                  <td className="px-6 py-4">
                    <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 group-hover:border-blue-200 transition-colors">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                        {p.jaminan || "UMUM"}
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {p.noAsuransi || "-"}
                      </div>
                    </div>
                  </td>

                  {/* Status (Sticky) */}
                  <td className="px-6 py-4 text-center sticky right-[100px] bg-white dark:bg-slate-900 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-900/10 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.05)] border-l border-slate-50 dark:border-slate-800 z-10 transition-colors">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                      ${
                        p.status === 1
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                          : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                      }`}
                    >
                      {p.status === 1 ? "Aktif" : "Non-Aktif"}
                    </span>
                  </td>

                  {/* Tombol Navigasi Detail (Sticky) */}
                  <td className="px-6 py-4 text-center sticky right-0 bg-white dark:bg-slate-900 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-900/10 transition-colors border-l border-slate-50 dark:border-slate-800 z-10">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/master/pasien/${p.id}`}
                        className="inline-flex items-center justify-center w-9 h-9 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all shadow-sm border border-blue-100 dark:border-blue-900/50"
                        title="Edit / Detail"
                      >
                        <Pencil size={14} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id!, onRefresh)}
                        disabled={isDeleting}
                        className="inline-flex items-center justify-center w-9 h-9 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all shadow-sm border border-red-100 dark:border-red-900/50 disabled:opacity-50"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center gap-3 opacity-30">
                    <UserCircle2 size={56} className="text-slate-400" />
                    <div className="space-y-1">
                      <p className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                        Database Kosong
                      </p>
                      <p className="text-xs font-medium text-slate-500 italic">
                        Klik tombol di pojok kanan atas untuk registrasi pasien.
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER: PAGINATION CONTROLS */}
      <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Menampilkan{" "}
          <span className="font-bold text-slate-900 dark:text-white">
            {totalItems > 0 ? startIndex + 1 : 0}
          </span>{" "}
          sampai{" "}
          <span className="font-bold text-slate-900 dark:text-white">
            {Math.min(startIndex + itemsPerPage, totalItems)}
          </span>{" "}
          dari{" "}
          <span className="font-bold text-slate-900 dark:text-white">
            {totalItems}
          </span>{" "}
          pasien terdaftar
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm active:scale-95"
          >
            Sebelumnya
          </button>

          <div className="flex items-center gap-1">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => onPageChange(i + 1)}
                className={`w-8 h-8 rounded-xl text-xs font-black transition-all active:scale-90 ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none"
                    : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm active:scale-95"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
