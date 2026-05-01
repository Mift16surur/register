"use client";

import { Edit3, Trash2, Star, ChevronLeft, ChevronRight } from "lucide-react";

interface TableRujukanProps {
  data: any[]; // Menampung data rujukan dari API
  onEdit: (data: any) => void;
  onDelete: (id: string) => void | Promise<void>;

  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  limit: number;
}

export default function TableRujukan({
  data,
  onEdit,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  limit,
}: TableRujukanProps) {
  return (
    <div className="flex flex-col">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-separate border-spacing-y-2 px-4 whitespace-nowrap">
          <thead>
            <tr className="text-slate-400 uppercase">
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-center w-12">
                No
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-left">
                Instansi Perujuk
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-left">
                Nama Pasien
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-left">
                Petugas & No.HP
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-left">
                Riwayat
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-left">
                Kondisi
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-center">
                Evaluasi
              </th>
              <th className="px-4 py-4 text-[10px] font-black tracking-widest text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-gray-800">
            {data && data.length > 0 ? (
              data.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/50 transition-colors group text-xs bg-white dark:bg-gray-900 rounded-xl shadow-sm"
                >
                  {/* 1. No */}
                  <td className="px-4 py-4 text-center font-medium text-slate-400">
                    {(currentPage - 1) * limit + index + 1}
                  </td>

                  {/* 2. Instansi Perujuk */}
                  <td className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 uppercase">
                    {item.instalasiPerujuk || "-"}
                  </td>

                  {/* 3. Nama Pasien */}
                  <td className="px-6 py-4 font-black text-rose-600 uppercase">
                    {item.namaPasien || "-"}
                  </td>

                  {/* 4. Petugas & No HP */}
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800 dark:text-white text-xs uppercase">
                      {item.petugasPerujuk || "-"}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {item.noHp || item.noHpPerujuk || "-"}
                    </p>
                  </td>

                  {/* 5. Riwayat */}
                  <td className="px-6 py-4 max-w-xs">
                    <p
                      className="truncate font-medium text-slate-600 uppercase"
                      title={item.riwayatTerapi}
                    >
                      {item.riwayatTerapi || "-"}
                    </p>
                  </td>

                  {/* 6. Kondisi */}
                  <td className="px-6 py-4 max-w-xs">
                    <p
                      className="truncate font-medium text-slate-600 uppercase"
                      title={item.kondisiPasien}
                    >
                      {item.kondisiPasien || "-"}
                    </p>
                  </td>

                  {/* 7. Bintang Evaluasi */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={12}
                          className={`${
                            star <= (item.ratting ?? item.rating ?? 0)
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  </td>

                  {/* 8. Aksi */}
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(item)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-all"
                        title="Edit Data"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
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
                <td colSpan={8} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center gap-2 opacity-20">
                    <Star size={40} />
                    <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                      Data Tidak Ditemukan
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- FOOTER PAGINATION --- */}
      <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Menampilkan <span className="text-slate-700">{data.length}</span> dari <span className="text-slate-700">{totalItems}</span> Pasien
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="p-2 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-all font-black uppercase text-[10px] px-3 h-8 flex items-center gap-1"
          >
            <ChevronLeft size={14} />
            Prev
          </button>
          
          <div className="flex items-center gap-1">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => onPageChange(i + 1)}
                className={`w-8 h-8 rounded-xl text-[10px] font-black transition-all ${
                  currentPage === i + 1
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 border-none"
                    : "bg-white dark:bg-gray-900 border border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="p-2 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-all font-black uppercase text-[10px] px-3 h-8 flex items-center gap-1"
          >
            Next
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
