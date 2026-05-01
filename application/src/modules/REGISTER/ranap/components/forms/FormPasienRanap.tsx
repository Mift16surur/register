// components/forms/FormPasienRanap.tsx
"use client";

import { useState } from "react";
import { useRanap } from "../../hooks/useRanap";
import {
  User,
  Stethoscope,
  Building2,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Hash,
  Users2,
  CreditCard,
  Calendar,
  Bed,
} from "lucide-react";

const unitOptions = [
  "ICU",
  "ICCU",
  "NICU",
  "PICU",
  "Bedah",
  "Interna",
  "Anak",
  "Kebidanan",
  "Orthopedi",
  "Saraf",
  "Jantung",
  "Onkologi",
];

const diagnosaContoh = [
  "Demam Berdarah Dengue",
  "Pneumonia",
  "Appendisitis Akut",
  "Stroke Iskemik",
  "Gagal Jantung Kongestif",
];

export default function FormPasienRanap() {
  const { create } = useRanap();

  const [form, setForm] = useState({
    nama_rm: "",
    idKunjungan: "",
    dpjp: "",
    kategori: "Dewasa",
    penjamin: "BPJS",
    diagnosa: "",
    tanggalMasuk: new Date().toISOString().split("T")[0],
    tanggalKeluar: "",
    tindakLanjut: "",
    ruang: "",
    bed: "",
    unit: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nama_rm.trim()) newErrors.nama_rm = "Nama / No. RM wajib diisi";
    if (!form.idKunjungan.trim()) newErrors.idKunjungan = "ID Kunjungan wajib diisi";
    if (!form.diagnosa.trim()) newErrors.diagnosa = "Diagnosa wajib diisi";
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      // Parse nama | noRM dari field gabungan
      const [nama, noRM] = form.nama_rm.split("|").map((s) => s.trim());
      // Hitung LOS otomatis
      const tglMasuk = new Date(form.tanggalMasuk);
      const tglKeluar = form.tanggalKeluar ? new Date(form.tanggalKeluar) : new Date();
      const los = Math.max(
        0,
        Math.floor((tglKeluar.getTime() - tglMasuk.getTime()) / (1000 * 60 * 60 * 24)),
      );

      await create({
        id: crypto.randomUUID(),
        nama: nama || form.nama_rm,
        noRM: noRM ?? "",
        idKunjungan: form.idKunjungan,
        dpjp: form.dpjp,
        jaminan: form.penjamin,
        bed: form.bed,
        unit: form.ruang || form.unit || "Umum",
        diagnosa: form.diagnosa,
        tanggalMasuk: form.tanggalMasuk,
        tanggalKeluar: form.tanggalKeluar,
        tindakLanjut: form.tindakLanjut,
        los,
        status: "DIRAWAT",
      });
      setIsSuccess(true);
      setForm({
        nama_rm: "",
        idKunjungan: "",
        dpjp: "",
        kategori: "Dewasa",
        penjamin: "BPJS",
        diagnosa: "",
        tanggalMasuk: new Date().toISOString().split("T")[0],
        tanggalKeluar: "",
        tindakLanjut: "",
        ruang: "",
        bed: "",
        unit: "",
      });
      setErrors({});
      setTimeout(() => setIsSuccess(false), 3000);
    } catch {
      setErrors({ submit: "Gagal menyimpan data. Silakan coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormDirty = form.nama_rm || form.diagnosa || form.idKunjungan;

  const handleReset = () => {
    setForm({
      nama_rm: "",
      idKunjungan: "",
      dpjp: "",
      kategori: "Dewasa",
      penjamin: "BPJS",
      diagnosa: "",
      tanggalMasuk: new Date().toISOString().split("T")[0],
      tanggalKeluar: "",
      tindakLanjut: "",
      ruang: "",
      bed: "",
      unit: "",
    });
    setErrors({});
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-100 dark:border-gray-800 bg-slate-50 dark:bg-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Pendaftaran Pasien Rawat Inap
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Lengkapi data pasien untuk proses admisi
            </p>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="px-6 py-6 space-y-5">
        {/* Baris 1: Nama & No RM (2 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <User className="w-3.5 h-3.5" />
              Nama Pasien | No. RM
              <span className="text-red-500">*</span>
            </label>
            <input
              name="nama_rm"
              value={form.nama_rm}
              onChange={handleChange}
              placeholder="Contoh: Budi Santoso | 12-34-56"
              className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white dark:bg-gray-800 dark:text-white outline-none transition-all focus:ring-2 ${
                errors.nama_rm
                  ? "border-red-400 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-blue-100 dark:border-gray-700"
              }`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <Hash className="w-3.5 h-3.5" />
              ID Kunjungan
              <span className="text-red-500">*</span>
            </label>
            <input
              name="idKunjungan"
              value={form.idKunjungan}
              onChange={handleChange}
              placeholder="Masukkan nomor registrasi"
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            />
          </div>
        </div>

        {/* Baris 2: Kategori & Penjamin (2 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <Users2 className="w-3.5 h-3.5" />
              Kategori Pasien
            </label>
            <select
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Dewasa">Dewasa</option>
              <option value="Anak">Anak</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <CreditCard className="w-3.5 h-3.5" />
              Penjamin
            </label>
            <select
              name="penjamin"
              value={form.penjamin}
              onChange={handleChange}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="BPJS">BPJS Kesehatan</option>
              <option value="Umum">Umum / Mandiri</option>
              <option value="Asuransi Lain">Asuransi Swasta</option>
            </select>
          </div>
        </div>

        {/* Diagnosa Masuk (Full Width) */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
            <Stethoscope className="w-3.5 h-3.5" />
            Diagnosa Masuk
            <span className="text-red-500">*</span>
          </label>
          <textarea
            name="diagnosa"
            rows={2}
            value={form.diagnosa}
            onChange={handleChange}
            placeholder="Masukkan diagnosa awal pasien..."
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>

        {/* Baris 3: Tanggal Masuk, Ruang & Bed (3 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <Calendar className="w-3.5 h-3.5" />
              Tanggal Masuk
            </label>
            <input
              type="date"
              name="tanggalMasuk"
              value={form.tanggalMasuk}
              onChange={handleChange}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <Building2 className="w-3.5 h-3.5" />
              Ruang
            </label>
            <input
              name="ruang"
              value={form.ruang}
              onChange={handleChange}
              placeholder="Nama Bangsal"
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
              <Bed className="w-3.5 h-3.5" />
              Bed
            </label>
            <input
              name="bed"
              value={form.bed}
              onChange={handleChange}
              placeholder="No. Bed"
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Status & Alerts (Tetap di bawah) */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center gap-2 px-3 py-2.5 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-xs text-blue-700 dark:text-blue-300">
              Status pasien akan otomatis diset ke{" "}
              <span className="font-semibold">DIRAWAT</span>
            </p>
          </div>

          {isSuccess && (
            <div className="flex items-center gap-2 px-3 py-2.5 bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900 rounded-lg text-green-700 dark:text-green-400">
              <CheckCircle2 className="w-4 h-4" />
              <p className="text-xs font-medium">
                Pasien berhasil didaftarkan ke rawat inap!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleReset}
          disabled={!isFormDirty || isSubmitting}
          className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Simpan Pasien
            </>
          )}
        </button>
      </div>
    </div>
  );
}
