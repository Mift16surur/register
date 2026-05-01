"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Search, X } from "lucide-react";
import { useGetIgdRegistrations } from "../../hooks/useIgdRegistration";

interface ModalSelectPasienIgdProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (idKunjungan: string) => void;
  pasienName: string;
}

export function ModalSelectPasienIgd({
  isOpen,
  onClose,
  onSelect,
  pasienName,
}: ModalSelectPasienIgdProps) {
  const [search, setSearch] = useState("");
  const { data: listPasien, isLoading } = useGetIgdRegistrations();

  // Reset pencarian setiap kali modal dibuka
  useEffect(() => {
    if (isOpen) setSearch("");
  }, [isOpen]);

  const filteredList = useMemo(() => {
    if (!listPasien) return [];
    const q = search.toLowerCase();
    return listPasien.filter(
      (p) =>
        p.namaPasien?.toLowerCase().includes(q) ||
        p.noRM?.toLowerCase().includes(q) ||
        p.idKunjungan?.toLowerCase().includes(q),
    );
  }, [listPasien, search]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">
              Pilih Pasien IGD
            </h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
              Verifikasi untuk:{" "}
              <span className="text-indigo-600">{pasienName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="p-6 bg-slate-50/50 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Nama, No. RM atau ID Kunjungan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
              autoFocus
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
              <p className="text-xs font-black uppercase tracking-widest">
                Memuat daftar pasien...
              </p>
            </div>
          ) : filteredList.length > 0 ? (
            <div className="grid grid-cols-1 gap-2">
              {filteredList.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelect(p.idKunjungan || "");
                    onClose();
                  }}
                  className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors uppercase">
                      {p.namaPasien?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-700 uppercase leading-none mb-1 group-hover:text-indigo-600 transition-colors">
                        {p.namaPasien}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        RM: {p.noRM} • {p.jaminan || "UMUM"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-100 uppercase">
                      ID: {p.idKunjungan}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-xs font-bold uppercase tracking-widest">
                Pasien tidak ditemukan
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-center shrink-0">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Klik pada pasien untuk memilih dan memverifikasi
          </p>
        </div>
      </div>
    </div>
  );
}
