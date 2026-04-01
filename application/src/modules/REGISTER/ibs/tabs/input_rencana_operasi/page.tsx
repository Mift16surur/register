"use client";

import { useState } from "react";
import {
  ClipboardList,
  User,
  Activity,
  Calendar,
  Save,
  Hospital,
} from "lucide-react";

export default function InputRencanaOperasiPage() {
  const [form, setForm] = useState({
    namaPasien: "",
    idKunjungan: "",
    jaminan: "",
    asalRuangan: "",
    diagnosa: "",
    dpjp: "",
    rencanaTindakan: "",
    waktuPuasa: "",
    lamaPuasa: "",
    operator: "",
    jenisTindakan: "",
    waktuOperasi: "",
    konsulOperator: "",
    konsulAnestesi: "",
    keterangan: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("SUBMIT:", form);
    alert("Data Rencana Operasi Berhasil Disimpan!");
  };

  const formatLabel = (text: string) => {
    const result = text.replace(/([A-Z])/g, " $1");
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] w-full">
      {/* Top Header / Navbar Simulation */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-lg text-white">
            <Hospital size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Sistem Manajemen Operasi
            </h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              Formulir Input Rencana Tindakan
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95"
        >
          <Save size={18} />
          Simpan Data
        </button>
      </header>

      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* SECTION LEFT: DATA PASIEN (Takes 5 columns on large screens) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                <User className="text-emerald-600" size={20} />
                <h2 className="font-bold text-slate-700">
                  Identitas & Data Pasien
                </h2>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: "namaPasien",
                    placeholder: "Contoh: Budi Santoso",
                    full: true,
                  },
                  { name: "idKunjungan", placeholder: "No. RM / ID" },
                  { name: "jaminan", placeholder: "BPJS / Umum / Asuransi" },
                  { name: "asalRuangan", placeholder: "Nama Bangsal/Poli" },
                  { name: "dpjp", placeholder: "Nama Dokter DPJP" },
                  {
                    name: "diagnosa",
                    placeholder: "Diagnosa Medis",
                    full: true,
                  },
                ].map((field) => (
                  <div
                    key={field.name}
                    className={`${field.full ? "md:col-span-2" : ""}`}
                  >
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                      {formatLabel(field.name)}
                    </label>
                    <input
                      name={field.name}
                      placeholder={field.placeholder}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION RIGHT: INFORMASI TINDAKAN (Takes 7 columns on large screens) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                <Activity className="text-emerald-600" size={20} />
                <h2 className="font-bold text-slate-700">
                  Detail Rencana Operasi
                </h2>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                    Rencana Tindakan
                  </label>
                  <input
                    name="rencanaTindakan"
                    placeholder="Sebutkan jenis tindakan operasi"
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                    Waktu Operasi
                  </label>
                  <input
                    type="datetime-local"
                    name="waktuOperasi"
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                    Operator / Bedah
                  </label>
                  <input
                    name="operator"
                    placeholder="Nama Dokter Operator"
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                  />
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-orange-700 mb-1.5 uppercase ml-1">
                      Mulai Puasa
                    </label>
                    <input
                      type="datetime-local"
                      name="waktuPuasa"
                      onChange={handleChange}
                      className="w-full bg-white border border-orange-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-orange-700 mb-1.5 uppercase ml-1">
                      Lama Puasa (Jam)
                    </label>
                    <input
                      name="lamaPuasa"
                      placeholder="Contoh: 8 Jam"
                      onChange={handleChange}
                      className="w-full bg-white border border-orange-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>

                {[
                  { name: "jenisTindakan", placeholder: "Elektif / Cito" },
                  {
                    name: "konsulOperator",
                    placeholder: "Status Konsul Operator",
                  },
                  {
                    name: "konsulAnestesi",
                    placeholder: "Status Konsul Anestesi",
                  },
                ].map((item) => (
                  <div key={item.name}>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                      {formatLabel(item.name)}
                    </label>
                    <input
                      name={item.name}
                      placeholder={item.placeholder}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                    />
                  </div>
                ))}

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase ml-1">
                    Keterangan Tambahan
                  </label>
                  <textarea
                    name="keterangan"
                    rows={2}
                    placeholder="Catatan khusus instrumen, alkes, atau kondisi pasien..."
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
