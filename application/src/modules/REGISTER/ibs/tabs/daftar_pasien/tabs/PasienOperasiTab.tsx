import { IBSRencanaOperasi } from "../../../types/ibs.type";
import { PlayCircle, Activity } from "lucide-react";
import TablePasienOperasi from "../../../components/tables/TablePasienOperasi";

export default function PasienOperasiTab({ 
  operasi, 
  onRefresh 
}: { 
  operasi: IBSRencanaOperasi[], 
  onRefresh: () => void 
}) {
  if (!operasi || operasi.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-900 rounded-3xl border-2 border-dashed border-slate-200">
        <div className="bg-slate-50 p-4 rounded-full text-slate-300 mb-4">
          <Activity size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
          Tidak Ada Tindakan Berlangsung
        </h3>
        <p className="text-slate-400 text-sm">
          Saat ini tidak ada pasien di dalam ruang operasi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <PlayCircle className="text-rose-500 animate-pulse" size={24} />
            Sedang Dalam Tindakan
          </h2>
          <p className="text-xs text-slate-500 font-medium">Monitoring real-time aktivitas kamar operasi</p>
        </div>
        <span className="px-4 py-1.5 bg-rose-100 text-rose-600 text-[10px] font-black rounded-full border border-rose-200 uppercase tracking-widest">
          {operasi.length} PASIEN AKTIF
        </span>
      </div>

      {/* Table Layout */}
      <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-slate-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <TablePasienOperasi operasi={operasi} onRefresh={onRefresh} />
      </div>
    </div>
  );
}
