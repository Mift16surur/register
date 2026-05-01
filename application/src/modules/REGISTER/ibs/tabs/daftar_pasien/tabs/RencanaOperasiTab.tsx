import { IBSRencanaOperasi } from "../../../types/ibs.type";
import TableRencanaOperasi from "../../../components/tables/TableRencanaOperasi";
import { CalendarDays, Users, Search, ArrowRightCircle, PauseCircle, XCircle } from "lucide-react";

export default function RencanaOperasiTab({ 
  rencana, 
  onRefresh, 
  setActiveTab 
}: { 
  rencana: IBSRencanaOperasi[], 
  onRefresh: () => void,
  setActiveTab: (val: number) => void
}) {
  // Hitung ringkasan data
  const totalPasien = rencana?.length || 0;
  const transitCount =
    rencana?.filter((p: any) => p.status === "TRANSIT")
      .length || 0;
  const tundaCount =
    rencana?.filter((p: any) => p.status === "TUNDA")
      .length || 0;
  const batalCount =
    rencana?.filter((p: any) => p.status === "BATAL")
      .length || 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* STATS SECTION - Memberikan ringkasan cepat */}
      {/* STATS SECTION - Desain yang lebih "Floating" */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          {
            label: "Total Antrean",
            value: totalPasien,
            unit: "Pasien",
            icon: <Users size={22} />,
            color: "bg-blue-500",
          },
          {
            label: "Transit",
            value: transitCount,
            unit: "Pasien",
            icon: <ArrowRightCircle size={22} />,
            color: "bg-blue-500",
          },
          {
            label: "Tunda",
            value: tundaCount,
            unit: "Pasien",
            icon: <PauseCircle size={22} />,
            color: "bg-amber-500",
          },
          {
            label: "Batal",
            value: batalCount,
            unit: "Pasien",
            icon: <XCircle size={22} />,
            color: "bg-rose-500",
          },
          {
            label: "Jadwal Hari Ini",
            value: new Date().toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
            }),
            unit: new Date().getFullYear(),
            icon: <CalendarDays size={22} />,
            color: "bg-emerald-500",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="group bg-white dark:bg-gray-900 p-6 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-5"
          >
            <div
              className={`${stat.color} p-4 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">
                {stat.label}
              </p>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white leading-none">
                {stat.value}{" "}
                <span className="text-sm font-bold text-slate-300 ml-1">
                  {stat.unit}
                </span>
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
        {/* Table Header / Toolbar */}
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-800 dark:text-white">Daftar Antrean Operasi</h2>
            <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
              Live Data
            </span>
          </div>

          {/* Mockup Search Bar */}
          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors"
              size={16}
            />
            <input
              type="text"
              placeholder="Cari Nama atau No. RM..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 w-full md:w-64 transition-all"
            />
          </div>
        </div>

        {/* The Actual Table Component */}
        <div className="overflow-x-auto">
          {/* Kita bungkus TableRencanaOperasi Anda */}
          <TableRencanaOperasi 
            rencana={rencana} 
            onRefresh={onRefresh} 
            onStatusChange={(newStatus) => {
              if (newStatus === "OPERASI") {
                setActiveTab(1); // Pindah ke tab Sedang Operasi
              }
            }}
          />
        </div>

        {/* Pagination yang lebih modern */}
        <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            Showing <span className="text-slate-800">{totalPasien}</span>{" "}
            Entries
          </p>
          <div className="flex items-center gap-1.5">
            <button className="px-4 py-2 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl hover:bg-slate-50 font-bold text-slate-600 transition-all disabled:opacity-50">
              Previous
            </button>
            <div className="flex gap-1 px-2">
              <span className="w-8 h-8 flex items-center justify-center bg-emerald-600 text-white rounded-xl font-bold">
                1
              </span>
            </div>
            <button className="px-4 py-2 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl hover:bg-slate-50 font-bold text-slate-600 transition-all">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
