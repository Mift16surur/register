"use client";

import { useState, useEffect } from "react";
import {
  Hospital,
  User,
  ClipboardList,
  Phone,
  MessageSquare,
  Star,
  X,
  Save,
  UserCheck,
} from "lucide-react";
import { useInstansiSearch } from "../../hooks/useInstansiSearch";

interface FormRujukanProps {
  editData?: any;
  onSuccess: () => void;
  onCancel: () => void;
}

const STATUS_OPTIONS = [
  { label: "Aktif", value: 1 },
  { label: "Non-Aktif", value: 0 },
  { label: "Selesai", value: 2 },
];

export default function FormRujukan({
  editData,
  onSuccess,
  onCancel,
}: FormRujukanProps) {
  const [ratting, setRatting] = useState(0);
  const [hover, setHover] = useState(0);
  const [formData, setFormData] = useState({
    namaPasien: "",
    petugasPerujuk: "",
    noHp: "",
    riwayatTerapi: "",
    kondisiPasien: "",
  });

  const {
    query,
    setQuery,
    selected,
    isOpen,
    setIsOpen,
    filtered,
    handleSelect,
    handleClear,
  } = useInstansiSearch();
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<number | string>(1);

  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (editData) {
      setQuery(editData.instalasiPerujuk || "");
      setRatting(editData.ratting || 0);
      setSelectedStatus(editData.status ?? 1);
      setFormData({
        namaPasien: editData.namaPasien || "",
        petugasPerujuk: editData.petugasPerujuk || "",
        noHp: editData.noHp || "",
        riwayatTerapi: editData.riwayatTerapi || "",
        kondisiPasien: editData.kondisiPasien || "",
      });
    } else {
      setQuery("");
      setRatting(0);
      setSelectedStatus(1);
      setFormData({
        namaPasien: "",
        petugasPerujuk: "",
        noHp: "",
        riwayatTerapi: "",
        kondisiPasien: "",
      });
    }
  }, [editData, setQuery]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      instalasiPerujuk: query,
      ...formData,
      ratting: Number(ratting),
      status: Number(selectedStatus),
    };

    try {
      const isEdit = !!editData?.id;
      const url = isEdit
        ? `/api/register/rujukan/${editData.id}`
        : "/api/register/rujukan";
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        onSuccess();
      } else {
        const errorData = await response.json();
        console.error("Gagal simpan:", errorData);
        alert(
          "Gagal menyimpan data: " + (errorData.message || "Unknown error"),
        );
      }
    } catch (error) {
      console.error("Gagal simpan:", error);
      alert("Terjadi kesalahan koneksi saat menyimpan data.");
    } finally {
      setLoading(false);
    }
  };

  const getRatingLabel = (value: number) => {
    switch (value) {
      case 1:
        return "Kurang";
      case 2:
        return "Cukup";
      case 3:
        return "Baik";
      case 4:
        return "Sangat Baik";
      case 5:
        return "Excellent";
      default:
        return "Beri Rating";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      // Geser highlight ke bawah
      setActiveIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      // Geser highlight ke atas
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === "Enter") {
      // Pilih item yang sedang di-highlight
      if (activeIndex >= 0 && filtered[activeIndex]) {
        handleSelect(filtered[activeIndex]);
        setIsOpen(false);
      }
      e.preventDefault(); // Cegah submit form jika ada
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* SECTION 1: PERUJUK & PASIEN */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-800 dark:text-white border-b border-slate-100 pb-3">
          <div className="bg-rose-50 p-1.5 rounded-lg text-rose-600">
            <Hospital size={18} />
          </div>
          <h3 className="font-black text-[11px] uppercase tracking-[0.2em]">
            Data Perujuk & Pasien
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Instansi Perujuk */}
          <div className="space-y-2 relative">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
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
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                  setActiveIndex(-1);
                  if (selected) handleClear();
                }}
                placeholder="Cari Puskesmas / RS..."
                className="w-full pl-10 pr-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none transition-all font-medium"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-rose-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {isOpen && query && (
              <ul className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-900 border border-slate-100 rounded-2xl shadow-2xl max-h-52 overflow-y-auto py-2">
                {filtered.length > 0 ? (
                  filtered.map((item, index) => (
                    <li
                      key={item.id}
                      onMouseDown={() => handleSelect(item)}
                      className={`px-6 py-3 cursor-pointer transition-colors border-b border-slate-50 last:border-0 ${
                        activeIndex === index
                          ? "bg-rose-100"
                          : "hover:bg-rose-50"
                      }`}
                    >
                      <p
                        className={`text-sm font-bold uppercase ${activeIndex === index ? "text-rose-700" : "text-slate-700"}`}
                      >
                        {item.nama}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">
                        {item.kabupaten}
                      </p>
                    </li>
                  ))
                ) : (
                  <li className="px-6 py-4 text-xs text-slate-400 italic">
                    Data tidak ditemukan...
                  </li>
                )}
              </ul>
            )}
          </div>

          {/* 2. Nama Pasien */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
              Nama Pasien
            </label>
            <div className="relative group">
              <User
                className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-rose-500 transition-colors"
                size={18}
              />
              <input
                name="namaPasien"
                type="text"
                value={formData.namaPasien}
                onChange={handleInputChange}
                placeholder="Nama Lengkap Pasien"
                className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium uppercase"
              />
            </div>
          </div>

          {/* 3. Petugas Perujuk */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
              Petugas Perujuk
            </label>
            <div className="relative group">
              <UserCheck
                className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-rose-500 transition-colors"
                size={18}
              />
              <input
                name="petugasPerujuk"
                type="text"
                value={formData.petugasPerujuk}
                onChange={handleInputChange}
                placeholder="Nama Bidan / Perawat / Dokter"
                className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium uppercase"
              />
            </div>
          </div>

          {/* 4. No. HP Perujuk */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
              No. HP Perujuk
            </label>
            <div className="relative group">
              <Phone
                className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-rose-500 transition-colors"
                size={18}
              />
              <input
                name="noHp"
                type="tel"
                value={formData.noHp}
                onChange={handleInputChange}
                placeholder="Contoh: 08123456789"
                className="w-full pl-10 py-3.5 bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/10 rounded-2xl text-sm outline-none font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MEDIS */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-800 dark:text-white border-b border-slate-100 pb-3">
          <div className="bg-blue-50 p-1.5 rounded-lg text-blue-600">
            <ClipboardList size={18} />
          </div>
          <h3 className="font-black text-[11px] uppercase tracking-[0.2em]">
            Kondisi Medis
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
              Riwayat Terapi
            </label>
            <textarea
              name="riwayatTerapi"
              value={formData.riwayatTerapi}
              onChange={handleInputChange}
              placeholder="Riwayat Terapi sebelumnya..."
              rows={3}
              className="w-full px-5 py-4 bg-slate-50 border-none focus:ring-2 focus:ring-blue-500/10 rounded-2xl text-sm outline-none resize-none font-medium uppercase"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
              Kondisi Pasien
            </label>
            <textarea
              name="kondisiPasien"
              value={formData.kondisiPasien}
              onChange={handleInputChange}
              placeholder="Kondisi Terkini (TTV/Kesadaran)..."
              rows={3}
              className="w-full px-5 py-4 bg-slate-50 border-none focus:ring-2 focus:ring-blue-500/10 rounded-2xl text-sm outline-none resize-none font-medium uppercase"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: EVALUASI */}
      <section className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 space-y-6 text-center">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block">
          Evaluasi Layanan Penerimaan
        </label>
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRatting(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className="transition-transform active:scale-90 hover:scale-110 outline-none"
              >
                <Star
                  size={36}
                  className={`transition-all duration-200 ${
                    star <= (hover || ratting)
                      ? "text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                      : "text-slate-200 fill-transparent"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="h-6">
            <span
              className={`text-[10px] font-black uppercase tracking-widest px-5 py-1.5 rounded-full transition-all duration-300 ${
                ratting > 0
                  ? "bg-rose-500 text-white shadow-md shadow-rose-100"
                  : "bg-white dark:bg-gray-800 text-slate-300 dark:text-slate-600 border border-slate-100 dark:border-gray-700 italic"
              }`}
            >
              {getRatingLabel(hover || ratting)}
            </span>
          </div>
        </div>
      </section>

      {/* ACTIONS */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 text-xs font-black uppercase tracking-widest text-rose-400 hover:text-rose-700 transition-colors bg-rose-100 rounded-2xl"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl shadow-lg shadow-blue-100 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            "Menyimpan..."
          ) : (
            <>
              <Save size={18} /> Simpan Data
            </>
          )}
        </button>
      </div>
    </form>
  );
}
