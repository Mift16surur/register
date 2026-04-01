"use client";

import { IBSRencanaOperasi } from "../../types/ibs.type";
import { User, Stethoscope, ChevronRight } from "lucide-react";

export default function TableRencanaOperasi({
  data,
}: {
  data: IBSRencanaOperasi[];
}) {
  return (
    <div className="w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/80 border-b border-slate-200">
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Pasien
            </th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Diagnosa & Tindakan
            </th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
              DPJP / Operator
            </th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
              Aksi
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length > 0 ? (
            data.map((d) => (
              <tr
                key={d.id}
                className="group hover:bg-emerald-50/30 transition-all duration-200 cursor-default"
              >
                {/* Kolom Nama Pasien */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-700 group-hover:text-emerald-700 transition-colors">
                        {d.namaPasien}
                      </div>
                      <div className="text-xs text-slate-400 font-medium">
                        ID: {d.idKunjungan || "N/A"}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Kolom Diagnosa */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-slate-600 line-clamp-1">
                      {d.diagnosa}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase tracking-tight">
                        {d.jenisTindakan || "Elektif"}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Kolom DPJP */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Stethoscope size={16} className="text-slate-400" />
                    <span className="font-medium">{d.dpjp}</span>
                  </div>
                </td>

                {/* Kolom Aksi */}
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-emerald-600 transition-all border border-transparent hover:border-slate-200">
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={4}
                className="px-6 py-12 text-center text-slate-400 italic"
              >
                Tidak ada data rencana operasi saat ini.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
