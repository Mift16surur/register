import { IBSRencanaOperasi } from "../../../types/ibs.type";
import {
  CheckCircle2,
  User,
  History,
  ExternalLink,
  Calendar,
  ArrowUpRight,
  ClipboardList,
} from "lucide-react";

export default function SelesaiTab({
  selesai,
  onRefresh,
}: {
  selesai: IBSRencanaOperasi[];
  onRefresh: () => void;
}) {
  if (!selesai || selesai.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-slate-200 border-dashed mt-4">
        <div className="bg-slate-50 p-4 rounded-full text-slate-300 mb-4">
          <History size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
          Belum Ada Data Selesai
        </h3>
        <p className="text-slate-400 text-sm">
          Data pasien yang sudah menyelesaikan prosedur akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700 mt-4">
      {/* Header Ringkasan */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
            <CheckCircle2 size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Riwayat Selesai Hari Ini
          </h2>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Total Pasien
          </p>
          <p className="text-2xl font-black text-emerald-600 leading-none">
            {selesai.length}
          </p>
        </div>
      </div>

      {/* Tabel Selesai */}
      <div className="bg-white dark:bg-gray-900 border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  Pasien
                </th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  ID Kunjungan
                </th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  Rencana Tindakan
                </th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  Waktu Selesai
                </th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {selesai.map((pasien: any) => (
                <tr
                  key={pasien.id}
                  className="hover:bg-emerald-50/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                        <User size={16} />
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                        {pasien.namaPasien}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {pasien.idKunjungan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-slate-600 line-clamp-1 italic max-w-xs">
                      {pasien.rencanaTindakan}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Calendar size={12} />
                      <span className="text-xs font-medium">
                        {new Date().toLocaleDateString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-1.5 text-[11px] font-black text-emerald-600 hover:text-emerald-700 uppercase tracking-wider transition-colors group/btn">
                      <span>Resume</span>
                      <ArrowUpRight
                        size={14}
                        className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
