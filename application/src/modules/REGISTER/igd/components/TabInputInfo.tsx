"use client";

import { useState } from "react";
import {
  Star,
  X,
  Hospital,
  User,
  ClipboardList,
  Phone,
  MessageSquare,
  Info,
  Save,
} from "lucide-react";
import { useInstansiSearch } from "../hooks/useInstansiSearch";
import { dummyData } from "../data/dummyData";

export default function TabInputInfo() {
  const [rating, setRating] = useState(0);
  const {
    query,
    setQuery,
    selected,
    isOpen,
    setIsOpen,
    filtered,
    handleSelect,
    handleClear,
  } = useInstansiSearch(dummyData);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mx-full pb-10">
      {/* Header Form */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">
            Form Info Rujukan Pasien
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Dokumentasikan data rujukan dan evaluasi layanan penerimaan pasien
            IGD.
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-2 bg-rose-50 text-black px-4 py-2 rounded-2xl border border-rose-100">
          <Info size={18} />
          <span className="text-xs font-black uppercase tracking-widest">
            Wajib diisi lengkap
          </span>
        </div>
      </div>

      <form className="space-y-8 bg-white dark:bg-gray-900 rounded-[2rem] p-6 lg:p-10 border border-slate-200 dark:border-gray-800 shadow-xl shadow-slate-200/50">
        {/* SECTION 1: DATA INSTANSI & PASIEN */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-black mb-4">
            <div className="bg-rose-50 p-2 rounded-xl">
              <Hospital size={20} />
            </div>
            <h3 className="font-black text-xs uppercase tracking-[0.2em]">
              Data Perujuk & Pasien
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Instansi Perujuk */}
            <div className="space-y-2 relative">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Instansi Perujuk
              </label>
              <div className="relative group">
                <Hospital
                  className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-rose-500 transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIsOpen(true);
                    if (selected) handleClear();
                  }}
                  onFocus={() => {
                    if (query) setIsOpen(true);
                  }}
                  onBlur={() => setTimeout(() => setIsOpen(false), 150)}
                  placeholder="Ketik nama instansi / puskesmas..."
                  className="w-full pl-10 pr-10 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Dropdown Custom */}
              {isOpen && query && (
                <ul className="absolute z-[60] w-full mt-2 bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-700 rounded-2xl shadow-2xl max-h-64 overflow-y-auto no-scrollbar py-2">
                  {filtered.length === 0 ? (
                    <li className="px-6 py-8 text-center">
                      <p className="text-sm font-bold text-slate-300 uppercase tracking-widest">
                        Tidak ditemukan
                      </p>
                    </li>
                  ) : (
                    filtered.map((item) => (
                      <li
                        key={item.id}
                        onMouseDown={() => handleSelect(item)}
                        className="px-6 py-4 cursor-pointer hover:bg-rose-50 dark:hover:bg-gray-800 transition-colors group border-b border-slate-50 last:border-0"
                      >
                        <p className="text-sm font-black text-slate-700 group-hover:text-rose-600 uppercase">
                          {item.nama}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
                          {item.kode} • {item.kabupaten}
                        </p>
                      </li>
                    ))
                  )}
                </ul>
              )}

              {/* Card Instansi Terpilih */}
              {selected && (
                <div className="p-5 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 rounded-[1.5rem] mt-3 animate-in zoom-in-95">
                  <p className="text-xs font-black text-rose-600 uppercase tracking-widest mb-1">
                    {selected.kode} — {selected.marketingArea}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    📞 {selected.noTelp} • {selected.kecamatan},{" "}
                    {selected.kabupaten}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-2 italic">
                    {selected.alamat}
                  </p>
                </div>
              )}
            </div>

            {/* Nama Pasien */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Nama Pasien
              </label>
              <div className="relative group">
                <User
                  className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-rose-500 transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap pasien"
                  className="w-full pl-10 px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium uppercase"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: MEDIS */}
        <div className="space-y-6 pt-6 border-t border-slate-50">
          <div className="flex items-center gap-2 text-black mb-4">
            <div className="bg-rose-50 p-2 rounded-xl">
              <ClipboardList size={20} />
            </div>
            <h3 className="font-black text-xs uppercase tracking-[0.2em]">
              Detail Kondisi Medis
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Riwayat Terapi
              </label>
              <textarea
                rows={3}
                placeholder="Tuliskan riwayat terapi sebelumnya..."
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Kondisi Pasien (Saat Dirujuk)
              </label>
              <textarea
                rows={3}
                placeholder="TTV, Kesadaran, dll..."
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium resize-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: PETUGAS & EVALUASI */}
        <div className="space-y-6 pt-6 border-t border-slate-50">
          <div className="flex items-center gap-2 text-black mb-4">
            <div className="bg-rose-100 p-2 rounded-xl">
              <Star size={20} />
            </div>
            <h3 className="font-black text-xs uppercase tracking-[0.2em]">
              Petugas & Evaluasi Layanan
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Petugas Perujuk
              </label>
              <div className="relative group">
                <User
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Nama petugas perujuk"
                  className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                No HP Petugas
              </label>
              <div className="relative group">
                <Phone
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  type="tel"
                  placeholder="08xxxx"
                  className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium"
                />
              </div>
            </div>

            {/* Evaluasi Bintang */}
            <div className="space-y-3 md:col-span-2 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block text-center mb-2">
                Evaluasi Kualitas Penerimaan Layanan Rujukan
              </label>
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform active:scale-90 hover:scale-110"
                    >
                      <Star
                        className={`w-10 h-10 ${
                          star <= rating
                            ? "text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                            : "text-slate-200"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span
                  className={`text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full ${rating > 0 ? "bg-white text-rose-600 shadow-sm border border-rose-100" : "text-slate-300 italic"}`}
                >
                  {rating === 0
                    ? "Belum dipilih"
                    : rating === 1
                      ? "Kurang"
                      : rating === 2
                        ? "Cukup"
                        : rating === 3
                          ? "Baik"
                          : rating === 4
                            ? "Sangat Baik"
                            : "Excellent"}
                </span>
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Ulasan / Catatan Tambahan
              </label>
              <div className="relative group">
                <MessageSquare
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={18}
                />
                <textarea
                  rows={3}
                  placeholder="Berikan ulasan Anda di sini..."
                  className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
          <button
            type="button"
            className="px-8 py-3.5 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-rose-600 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            className="px-10 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-emerald-600 hover:bg-emerald-700 rounded-[1.2rem] transition-all shadow-lg shadow-emerald-100 active:scale-95 flex items-center gap-2 group"
          >
            <Save size={18} />
            Simpan Data Rujukan
          </button>
        </div>
      </form>
    </div>
  );
}
