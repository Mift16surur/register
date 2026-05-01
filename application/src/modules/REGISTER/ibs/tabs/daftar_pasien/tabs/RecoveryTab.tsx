import { IBSRencanaOperasi } from "../../../types/ibs.type";
import { Timer, Activity } from "lucide-react";
import TableRecovery from "../../../components/tables/TableRecovery";

export default function RecoveryTab({ 
  recovery, 
  onRefresh 
}: { 
  recovery: IBSRencanaOperasi[], 
  onRefresh: () => void 
}) {
  if (!recovery || recovery.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-slate-200 border-dashed">
        <div className="bg-amber-50 p-4 rounded-full text-amber-300 mb-4">
          <Timer size={48} />
        </div>
        <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
          Ruang Pemulihan Kosong
        </h3>
        <p className="text-slate-400 text-sm">
          Tidak ada pasien yang sedang dalam observasi saat ini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Activity className="text-amber-500" size={24} />
            Observasi Recovery Room (RR)
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Pemantauan tanda-tanda vital pasca tindakan
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded-full border border-amber-100 uppercase tracking-wider">
            {recovery.length} Pasien
          </span>
        </div>
      </div>

      {/* Table Layout */}
      <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-slate-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <TableRecovery recovery={recovery} onRefresh={onRefresh} />
      </div>
    </div>
  );
}
