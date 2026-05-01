"use client";

import { useMemo } from "react";
import { Pencil, Star } from "lucide-react";
import { PasienRujukan, ITEMS_PER_PAGE } from "../../../data/types/rujukan.types";
import { useGetIgdRegistrations } from "../../hooks/useIgdRegistration";

const TABLE_HEADERS = [
  "No",
  "Nama Pasien (IGD)",
  "Nama Singkat",
  "No RM",
  "JK",
  "Tgl Lahir",
  "Umur",
  "NIK",
  "Instansi",
  "ID Kunjungan",
  "Waktu",
  "Kondisi",
  "Riwayat",
  "Petugas",
  "No HP",
  "Rating",
  "Aksi",
];

interface VerifikasiTableProps {
  data: PasienRujukan[];
  currentPage: number;
  onOpenModal: (pasien: PasienRujukan) => void;
}

export function VerifikasiTable({
  data,
  currentPage,
  onOpenModal,
}: VerifikasiTableProps) {
  const { data: igdList } = useGetIgdRegistrations();

  // Lookup map: idKunjungan → data dari daftar pasien IGD yang di-import
  const igdMap = useMemo(() => {
    const map = new Map<
      string,
      {
        namaPasien: string;
        noRM: string;
        nik: string;
        jenisKelamin: string;
        tanggalLahir: string;
        umur: string;
      }
    >();
    igdList?.forEach((igd: any) => {
      if (igd.idKunjungan) {
        map.set(igd.idKunjungan, {
          namaPasien: igd.namaPasien ?? "",
          noRM: igd.noRM ?? "",
          nik: igd.nik ?? "",
          jenisKelamin: igd.jenisKelamin ?? "",
          tanggalLahir: igd.tanggalLahir
            ? new Date(igd.tanggalLahir).toLocaleDateString("id-ID")
            : "",
          umur: igd.umur != null ? String(igd.umur) : "",
        });
      }
    });
    return map;
  }, [igdList]);

  return (
    <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {TABLE_HEADERS.map((header) => (
              <th
                key={header}
                className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((p, idx) => {
            // Ambil nama dari data IGD jika sudah terverifikasi (ada idKunjungan)
            const igdData = p.idKunjungan
              ? igdMap.get(p.idKunjungan)
              : undefined;
            const namaIgd = igdData?.namaPasien || p.nama;
            const namaSingkat = p.nama.split(" ")[0];
            const noRM = igdData?.noRM || "-";
            const jenisKelamin = igdData?.jenisKelamin || "-";
            const tanggalLahir = igdData?.tanggalLahir || "-";
            const umur = igdData?.umur || "-";
            const nik = igdData?.nik || "-";

            return (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3 text-xs font-mono text-slate-400">
                  {((currentPage - 1) * ITEMS_PER_PAGE + idx + 1)
                    .toString()
                    .padStart(2, "0")}
                </td>
                {/* Nama lengkap dari data IGD yang di-import */}
                <td className="px-4 py-3 text-xs font-bold text-slate-700 uppercase whitespace-nowrap">
                  {namaIgd}
                </td>
                {/* Nama singkat (kata pertama dari nama IGD) */}
                <td className="px-4 py-3 text-xs text-slate-500">
                  {namaSingkat}
                </td>
                {/* No RM dari data IGD */}
                <td className="px-4 py-3 text-xs font-medium text-indigo-600">
                  {noRM}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {jenisKelamin}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {tanggalLahir}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{umur}</td>
                <td className="px-4 py-3 text-xs text-slate-600">{nik}</td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {p.instansi ?? "-"}
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-md bg-green-50 text-green-700 text-[10px] font-bold border border-green-100">
                    {p.idKunjungan || "BELUM"}
                  </span>
                </td>
                <td className="px-4 py-3 text-[10px] text-slate-500 whitespace-nowrap">
                  {p.tanggalMasuk}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 truncate max-w-[100px]">
                  {p.kondisi ?? "-"}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 truncate max-w-[100px]">
                  {p.riwayatTerapi ?? "-"}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {p.petugasPerujuk ?? "-"}
                </td>
                <td className="px-4 py-3 text-xs text-indigo-600 font-medium">
                  {p.noHp ?? "-"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star size={10} fill="currentColor" />
                    <span className="text-[10px] font-bold text-slate-700">
                      {p.ratting ?? 0}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => onOpenModal(p)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    title="Edit Verifikasi"
                  >
                    <Pencil size={14} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
