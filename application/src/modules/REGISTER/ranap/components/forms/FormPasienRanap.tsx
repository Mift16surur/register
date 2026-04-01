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

  const [form, setForm] = useState({ nama: "", diagnosa: "", unit: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nama.trim()) newErrors.nama = "Nama pasien wajib diisi";
    else if (form.nama.trim().length < 3)
      newErrors.nama = "Nama minimal 3 karakter";
    if (!form.diagnosa.trim()) newErrors.diagnosa = "Diagnosa wajib diisi";
    if (!form.unit) newErrors.unit = "Unit perawatan wajib dipilih";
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
      await create({
        id: crypto.randomUUID(),
        ...form,
        status: "DIRAWAT",
      });
      setIsSuccess(true);
      setForm({ nama: "", diagnosa: "", unit: "" });
      setErrors({});
      setTimeout(() => setIsSuccess(false), 3000);
    } catch {
      setErrors({ submit: "Gagal menyimpan data. Silakan coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormDirty = form.nama || form.diagnosa || form.unit;

  const handleReset = () => {
    setForm({ nama: "", diagnosa: "", unit: "" });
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
        {/* Nama Pasien */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
            <User className="w-3.5 h-3.5" />
            Nama Pasien
            <span className="text-red-500">*</span>
          </label>
          <input
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap pasien"
            autoComplete="off"
            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white dark:bg-gray-800 dark:text-white placeholder:text-slate-400 outline-none transition-all focus:ring-2 ${
              errors.nama
                ? "border-red-400 focus:ring-red-100 dark:focus:ring-red-900/30"
                : "border-slate-200 dark:border-gray-700 focus:border-blue-500 focus:ring-blue-100 dark:focus:ring-blue-900/30"
            }`}
          />
          {errors.nama && (
            <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.nama}
            </p>
          )}
        </div>

        {/* Diagnosa */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
            <Stethoscope className="w-3.5 h-3.5" />
            Diagnosa
            <span className="text-red-500">*</span>
          </label>
          <input
            name="diagnosa"
            value={form.diagnosa}
            onChange={handleChange}
            placeholder="Masukkan diagnosa utama"
            autoComplete="off"
            list="diagnosa-list"
            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white dark:bg-gray-800 dark:text-white placeholder:text-slate-400 outline-none transition-all focus:ring-2 ${
              errors.diagnosa
                ? "border-red-400 focus:ring-red-100 dark:focus:ring-red-900/30"
                : "border-slate-200 dark:border-gray-700 focus:border-blue-500 focus:ring-blue-100 dark:focus:ring-blue-900/30"
            }`}
          />
          {/* Datalist untuk autocomplete diagnosa */}
          <datalist id="diagnosa-list">
            {diagnosaContoh.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
          {errors.diagnosa && (
            <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.diagnosa}
            </p>
          )}
        </div>

        {/* Unit Perawatan */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
            <Building2 className="w-3.5 h-3.5" />
            Unit Perawatan
            <span className="text-red-500">*</span>
          </label>
          <select
            name="unit"
            value={form.unit}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-white dark:bg-gray-800 dark:text-white outline-none transition-all focus:ring-2 ${
              errors.unit
                ? "border-red-400 focus:ring-red-100 dark:focus:ring-red-900/30"
                : "border-slate-200 dark:border-gray-700 focus:border-blue-500 focus:ring-blue-100 dark:focus:ring-blue-900/30"
            } ${!form.unit ? "text-slate-400" : "text-slate-900 dark:text-white"}`}
          >
            <option value="" disabled>
              Pilih unit perawatan
            </option>
            {unitOptions.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
          {errors.unit && (
            <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
              <AlertCircle className="w-3 h-3" /> {errors.unit}
            </p>
          )}
        </div>

        {/* Status default info */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-lg">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <p className="text-xs text-blue-700 dark:text-blue-300">
            Status pasien akan otomatis diset ke{" "}
            <span className="font-semibold">DIRAWAT</span>
          </p>
        </div>

        {/* Error submit */}
        {errors.submit && (
          <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 rounded-lg">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.submit}
            </p>
          </div>
        )}

        {/* Success */}
        {isSuccess && (
          <div className="flex items-center gap-2 px-3 py-2.5 bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
            <p className="text-xs text-green-700 dark:text-green-400 font-medium">
              Pasien berhasil didaftarkan ke rawat inap!
            </p>
          </div>
        )}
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
