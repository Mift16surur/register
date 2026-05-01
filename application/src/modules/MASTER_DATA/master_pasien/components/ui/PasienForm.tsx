"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { User, Calendar, Users, Save, Loader2, Info } from "lucide-react";
import { Pasien } from "../../types/pasien.type";

interface PasienFormProps {
  onSubmit: (data: Pasien) => void;
  defaultValues?: Pasien | null;
  isSubmitting?: boolean;
}

export default function PasienForm({
  onSubmit,
  defaultValues,
  isSubmitting = false,
}: PasienFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Pasien>({
    defaultValues: defaultValues || {
      noRM: "",
      namaPasien: "",
      nik: "",
      tanggalLahir: "",
      umur: 0,
      jenisKelamin: "Laki-laki",
      provinsi: "",
      kota: "",
      kecamatan: "",
      kelurahan: "",
      alamatLengkap: "",
      jaminan: "",
      noAsuransi: "",
      status: 1,
    },
  });

  // Amati perubahan tanggal lahir
  const birthDate = watch("tanggalLahir");

  useEffect(() => {
    if (birthDate) {
      const birth = new Date(birthDate);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      setValue("umur", age > 0 ? age : 0);
    }
  }, [birthDate, setValue]);

  // Sinkronisasi form saat data asinkron masuk
  useEffect(() => {
    if (defaultValues) {
      // Pastikan format tanggal lahir sesuai dengan input type="date" (YYYY-MM-DD)
      let formattedValues = { ...defaultValues };
      if (defaultValues.tanggalLahir) {
        try {
          const date = new Date(defaultValues.tanggalLahir);
          if (!isNaN(date.getTime())) {
            formattedValues.tanggalLahir = date.toISOString().split("T")[0];
          }
        } catch (e) {
          console.error("Format tanggal lahir tidak valid:", e);
        }
      }
      reset(formattedValues);
    }
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      {/* 1. Section: Identitas Utama */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="w-1.5 h-4 bg-blue-500 rounded-full" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Identitas Utama
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              No. RM
            </label>
            <input
              {...register("noRM", { required: "No. RM wajib diisi" })}
              placeholder="Contoh: 000424242"
              className={`w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all ${
                errors.noRM ? "border-red-500" : ""
              }`}
            />
            {errors.noRM && (
              <span className="text-[10px] text-red-500 font-bold ml-1 uppercase">
                {errors.noRM.message}
              </span>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Nama Lengkap Pasien
            </label>
            <input
              {...register("namaPasien", { required: "Nama wajib diisi" })}
              placeholder="Masukkan nama sesuai KTP..."
              className={`w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all ${
                errors.namaPasien ? "border-red-500" : ""
              }`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              NIK (Nomor Induk Kependudukan)
            </label>
            <input
              {...register("nik", {
                required: "NIK wajib diisi",
                pattern: {
                  value: /^\d{16}$/,
                  message: "NIK harus 16 digit angka",
                },
              })}
              placeholder="16 digit angka..."
              maxLength={16}
              className={`w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all ${
                errors.nik ? "border-red-500" : ""
              }`}
            />
            {errors.nik && (
              <span className="text-[10px] text-red-500 font-bold ml-1 uppercase">
                {errors.nik.message}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Tanggal Lahir
            </label>
            <input
              type="date"
              {...register("tanggalLahir", { required: "Wajib diisi" })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Umur (Tahun)
            </label>
            <input
              type="number"
              {...register("umur")}
              readOnly
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 font-bold text-slate-600 outline-none cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Jenis Kelamin
            </label>
            <select
              {...register("jenisKelamin")}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all appearance-none"
            >
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. Section: Alamat Domisili */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="w-1.5 h-4 bg-emerald-500 rounded-full" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Alamat Domisili
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Provinsi
            </label>
            <input
              {...register("provinsi")}
              placeholder="Contoh: Jawa Barat"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Kota / Kabupaten
            </label>
            <input
              {...register("kota")}
              placeholder="Contoh: Bandung"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Kecamatan
            </label>
            <input
              {...register("kecamatan")}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Kelurahan
            </label>
            <input
              {...register("kelurahan")}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Alamat Lengkap
            </label>
            <textarea
              {...register("alamatLengkap")}
              rows={3}
              placeholder="Nama jalan, nomor rumah, RT/RW..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all resize-none"
            />
          </div>
        </div>
      </div>

      {/* 3. Section: Informasi Jaminan */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="w-1.5 h-4 bg-amber-500 rounded-full" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Informasi Jaminan
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Jenis Jaminan / Instansi
            </label>
            <input
              {...register("jaminan")}
              list="jaminan-list"
              placeholder="Ketik atau pilih jaminan..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
            <datalist id="jaminan-list">
              <option value="BPJS Kesehatan" />
              <option value="BPJS" />
              <option value="Asuransi Swasta" />
              <option value="Umum / Mandiri" />
              <option value="Mandiri" />
              <option value="Perusahaan" />
              <option value="Lainnya" />
            </datalist>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Nomor Asuransi / Peserta
            </label>
            <input
              {...register("noAsuransi")}
              placeholder="Contoh: 000123456789"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">
              Status Pasien
            </label>
            <select
              {...register("status", { valueAsNumber: true })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all appearance-none font-bold"
            >
              <option value={1}>✅ Aktif</option>
              <option value={0}>❌ Non-Aktif</option>
            </select>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-200 dark:shadow-none hover:-translate-y-0.5 active:scale-95"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Memproses Data...</span>
            </>
          ) : (
            <>
              <Save size={18} />
              <span>Simpan Rekam Medis Pasien</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
