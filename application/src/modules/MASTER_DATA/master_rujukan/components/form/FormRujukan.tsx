"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Building2,
  MapPin,
  Phone,
  Navigation,
  Map as MapIcon,
  CheckCircle2,
  Circle,
} from "lucide-react";

interface FormRujukanProps {
  onSubmit: (data: any) => void;
  defaultValues?: any;
  isSubmitting?: boolean;
}

export default function FormRujukan({
  onSubmit,
  defaultValues,
  isSubmitting = false,
}: FormRujukanProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      status: "Aktif",
    },
  });

  // Sinkronisasi data saat defaultValues berubah (misal saat Edit)
  useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  // Reusable Input Component untuk kerapihan kode
  const InputField = ({
    label,
    icon: Icon,
    name,
    placeholder,
    type = "text",
    required = false,
  }: any) => (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
          <Icon size={18} />
        </div>
        <input
          {...register(name, {
            required: required ? `${label} wajib diisi` : false,
          })}
          type={type}
          placeholder={placeholder}
          className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border rounded-xl outline-none transition-all duration-200
            ${
              errors[name]
                ? "border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900/20"
                : "border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20"
            }`}
        />
      </div>
      {errors[name] && (
        <p className="text-[11px] text-red-500 ml-1">
          {errors[name]?.message as string}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Nama Instansi - Full Width */}
        <div className="md:col-span-2">
          <InputField
            label="Nama Instansi"
            icon={Building2}
            name="nama"
            placeholder="Contoh: RSUD Banyumas"
            required
          />
        </div>

        {/* Alamat - Full Width */}
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            Alamat Lengkap
          </label>
          <div className="relative">
            <div className="absolute left-3 top-3 text-slate-400">
              <MapPin size={18} />
            </div>
            <textarea
              {...register("alamat")}
              rows={3}
              placeholder="Jl. Raya Utama No. 123..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20 transition-all resize-none"
            />
          </div>
        </div>

        {/* Baris 2: No Telp & Kota */}
        <InputField
          label="Kecamatan"
          icon={Navigation}
          name="kecamatan"
          placeholder="Masukkan Kecamatan"
        />
        <InputField
          label="Kota / Kabupaten"
          icon={Navigation}
          name="kota"
          placeholder="Masukkan Kota"
        />

        {/* Baris 3: Kecamatan & Provinsi */}
        <InputField
          label="No. Telepon"
          icon={Phone}
          name="noTelp"
          placeholder="021-xxxx"
        />
        <InputField
          label="Provinsi"
          icon={Navigation}
          name="provinsi"
          placeholder="Masukkan Provinsi"
        />

        {/* Baris 4: Koordinat (Geolokasi) */}
        <div className="p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800 md:col-span-2 grid grid-cols-2 gap-4">
          <InputField
            label="Latitude"
            icon={MapIcon}
            name="latitude"
            placeholder="-7.xxxx"
          />
          <InputField
            label="Longitude"
            icon={MapIcon}
            name="longitude"
            placeholder="109.xxxx"
          />
        </div>

        {/* Status - Modern Radio Button */}
        <div className="md:col-span-2 space-y-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            Status Operasional
          </label>
          <div className="flex gap-4">
            {["Aktif", "Non-Aktif"].map((val) => (
              <label key={val} className="flex-1 cursor-pointer group">
                <input
                  type="radio"
                  value={val}
                  {...register("status")}
                  className="peer hidden"
                />
                <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 peer-checked:border-blue-500 peer-checked:bg-blue-50 dark:peer-checked:bg-blue-900/20 transition-all group-hover:bg-slate-50 dark:group-hover:bg-slate-800">
                  <div className="peer-checked:text-blue-600">
                    {val === "Aktif" ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <Circle size={18} />
                    )}
                  </div>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 peer-checked:text-blue-700">
                    {val}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold rounded-xl shadow-lg shadow-blue-200 dark:shadow-none transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Simpan Data Perujuk"
          )}
        </button>
      </div>
    </form>
  );
}
