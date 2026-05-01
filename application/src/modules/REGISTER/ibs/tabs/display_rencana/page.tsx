"use client";

import { usePasienOperasi } from "../../hooks/usePasienOperasi";
import {
  CalendarClock,
  PlayCircle,
  Activity,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default function DisplayBoard() {
  const { rencana, operasi, recovery, selesai } = usePasienOperasi();

  const stats = [
    {
      title: "RENCANA OPERASI",
      count: rencana?.length || 0,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "PROSES OPERASI",
      count: operasi?.length || 0,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      title: "RECOVERY ROOM (RR)",
      count: recovery?.length || 0,
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      title: "SELESAI",
      count: selesai?.length || 0,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 w-full overflow-hidden flex flex-col font-sans">
      {/* HEADER ORANGE (Sesuai Gambar) */}
      <div className="bg-orange-500 p-4 shadow-lg text-center relative">
        <h1 className="text-white text-2xl font-black tracking-tight uppercase">
          Rencana Tindakan Operasi RSU Siaga Medika Banyumas
        </h1>
        <p className="text-orange-100 text-sm font-bold mt-1">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          pukul {new Date().toLocaleTimeString("id-ID")}
        </p>
      </div>

      {/* 4 SUMMARY CARDS */}
      <div className="grid grid-cols-4 gap-4 p-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-md border-b-4 border-orange-400 p-4 flex flex-col items-center justify-center transition-transform hover:scale-105"
          >
            <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mb-1">
              {s.title}
            </p>
            <span className={`text-5xl font-black ${s.color}`}>{s.count}</span>
          </div>
        ))}
      </div>

      {/* AUTO SCROLLING TABLE CONTAINER */}
      <div className="flex-1 overflow-hidden relative px-4 pb-4">
        <div className="animate-scroll-vertical space-y-8 py-4">
          {/* SECTION: UNIT ORTHOPAEDI (Contoh Pengelompokan) */}
          <TableGroup
            title="Orthopaedi dan Traumatologi"
            data={[...rencana, ...operasi].filter(
              (d) => d.spesialis === "Ortho",
            )} // Filter sesuai logika Anda
            color="border-emerald-500"
          />

          {/* SECTION: REKONTRUKSI DEWASA */}
          <TableGroup
            title="Rekontruksi Dewasa/Hip & Knee"
            data={rencana}
            color="border-orange-500"
          />

          {/* Tambahkan Section Lain di sini */}
          <TableGroup
            title="Bedah Umum"
            data={operasi}
            color="border-blue-500"
          />
        </div>
      </div>

      {/* CSS UNTUK AUTO SCROLL */}
      <style jsx global>{`
        @keyframes scroll-vertical {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 40s linear infinite;
        }
        .animate-scroll-vertical:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

// Komponen Kecil untuk Group Tabel per Spesialisasi
function TableGroup({ title, data, color }: any) {
  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-xl shadow-sm border-l-8 ${color} overflow-hidden`}
    >
      <div className="bg-slate-50 px-4 py-2 border-b">
        <h2 className="font-black text-emerald-700 text-sm uppercase flex items-center gap-2">
          <div className={`w-2 h-4 ${color.replace("border", "bg")}`}></div>
          {title}
        </h2>
      </div>
      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr className="bg-slate-100 text-slate-600 font-bold uppercase border-b">
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Nama Pasien</th>
            <th className="p-2">No. RM</th>
            <th className="p-2">Umur</th>
            <th className="p-2 text-left">Diagnosa</th>
            <th className="p-2 text-left">Tindakan</th>
            <th className="p-2 text-left">DPJP</th>
            <th className="p-2">Waktu Operasi</th>
            <th className="p-2">Jaminan</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d: any, i: number) => (
            <tr
              key={i}
              className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
            >
              <td className="p-2">
                <span
                  className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                    d.status === "Operasi"
                      ? "bg-orange-50 text-orange-600 border-orange-200"
                      : "bg-emerald-50 text-emerald-600 border-emerald-200"
                  }`}
                >
                  {d.status || "Rencana"}
                </span>
              </td>
              <td className="p-2 font-bold text-slate-700 dark:text-slate-200 uppercase">
                {d.namaPasien}
              </td>
              <td className="p-2 text-center text-slate-500 font-mono">
                {d.idKunjungan}
              </td>
              <td className="p-2 text-center text-slate-500">
                {d.umur || "40 Thn"}
              </td>
              <td className="p-2 text-slate-600 italic leading-tight">
                {d.diagnosa}
              </td>
              <td className="p-2 font-semibold text-slate-600 uppercase">
                {d.rencanaTindakan}
              </td>
              <td className="p-2 text-slate-500">{d.dpjp}</td>
              <td className="p-2 text-center font-bold text-blue-600 italic">
                {d.waktuOperasi
                  ? new Date(d.waktuOperasi).toLocaleTimeString("id-ID")
                  : "--:--"}
              </td>
              <td className="p-2 text-center">
                <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-[9px] font-black border border-blue-100 uppercase">
                  {d.jaminan || "BPJS KESEHATAN"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
