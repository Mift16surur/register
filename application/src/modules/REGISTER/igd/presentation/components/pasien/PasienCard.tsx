"use client";

import { CheckCircle2, Pencil, Star } from "lucide-react";
import { PasienRujukan, ITEMS_PER_PAGE } from "../../../data/types/rujukan.types";
import { DetailItem } from "../rujukan/DetailItem";

interface PasienCardProps {
  pasien: PasienRujukan;
  index: number;
  currentPage: number;
  isExpanded: boolean;
  onToggleExpand: (id: string) => void;
  onOpenModal: (pasien: PasienRujukan) => void;
}

export function PasienCard({
  pasien: p,
  index,
  currentPage,
  isExpanded,
  onToggleExpand,
  onOpenModal,
}: PasienCardProps) {
  const isVerified = p.status === "Terverifikasi";
  const isFromPerujuk = p.sumber === "perujuk";

  const displayNum = ((currentPage - 1) * ITEMS_PER_PAGE + index + 1)
    .toString()
    .padStart(2, "0");

  return (
    <div
      className={`group bg-white border rounded-2xl transition-all duration-300 ${
        isVerified
          ? "border-emerald-100 hover:border-emerald-200 shadow-sm hover:shadow-emerald-100/50"
          : "border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/50"
      }`}
    >
      {/* Baris Utama */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 px-6 py-5">
        {/* Nama & NIK */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span
              className={`text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full ${
                isFromPerujuk
                  ? "bg-orange-100 text-orange-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {displayNum}
            </span>
            <span className="font-black text-slate-800 text-sm uppercase truncate">
              {p.nama}
            </span>
            {isVerified && (
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                NIK: {p.nik || "-"}
              </p>
            )}
          </div>
        </div>

        {/* Instansi & Rating */}
        <div className="w-48 hidden md:block">
          <p className="text-xs font-bold text-slate-700 truncate">
            {p.instansi ?? "Umum / Mandiri"}
          </p>
          <div className="flex gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                className={
                  star <= (p.ratting || 0)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-slate-200 fill-transparent"
                }
              />
            ))}
          </div>
        </div>

        {/* Status / ID Kunjungan */}
        <div className="w-32 flex justify-center">
          {isVerified ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 border border-green-200">
              <CheckCircle2 size={12} />
              {p.idKunjungan}
            </span>
          ) : (
            <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-500 border border-slate-200 whitespace-nowrap">
              Belum Verif
            </span>
          )}
        </div>

        {/* Aksi */}
        <div className="flex items-center gap-2">
          {!isVerified ? (
            <button
              onClick={() => onOpenModal(p)}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
            >
              {isFromPerujuk ? "Verif Pasien" : "Link Data"}
            </button>
          ) : (
            <button
              onClick={() => onOpenModal(p)}
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Edit Verifikasi"
            >
              <Pencil size={14} />
            </button>
          )}
        </div>

        {/* Expand Toggle */}
        <button
          onClick={() => onToggleExpand(p.id)}
          className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-colors ${
            isExpanded
              ? "bg-slate-800 text-white border-slate-800"
              : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"
          }`}
        >
          {isExpanded ? "▲" : "▼"}
        </button>
      </div>

      {/* Detail Expand */}
      {isExpanded && (
        <div className="border-t border-slate-100 bg-slate-100/100 p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DetailItem label="Petugas Perujuk" value={p.petugasPerujuk} />
            <DetailItem label="No. Handphone" value={p.noHp} isLink />
            <DetailItem label="Kondisi" value={p.kondisi} />
            <DetailItem
              label="Riwayat Terapi"
              value={p.riwayatTerapi}
              className="md:col-span-2 lg:col-span-1"
            />
          </div>
        </div>
      )}
    </div>
  );
}
