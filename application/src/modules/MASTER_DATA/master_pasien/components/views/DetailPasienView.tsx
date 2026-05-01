"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  UserCircle2,
  History,
  Save,
  Clock,
  Fingerprint,
} from "lucide-react";
import PasienForm from "../ui/PasienForm";
import { usePatientDetail } from "../../hooks/usePasienDetail";
import { useUpdatePatient } from "../../hooks/useUpdatePasien";

export default function DetailPasienView() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { data, isLoading } = usePatientDetail(id);
  const { handleUpdate, isUpdating } = useUpdatePatient();

  // 1. SKELETON LOADING (Tampilan saat data diambil)
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50/50 p-8 md:p-12 animate-pulse">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="h-4 w-32 bg-slate-200 rounded-full mb-8" />
          <div className="h-32 bg-white rounded-3xl border border-slate-200" />
          <div className="h-[500px] bg-white rounded-3xl border border-slate-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 p-4 md:p-8 lg:p-12">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft size={18} />
            Kembali
          </button>

          <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Fingerprint size={12} className="text-blue-500" />
            UUID: {id.slice(0, 8)}...
          </div>
        </div>

        {/* 2. Profil Summary Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600">
                <UserCircle2 size={48} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-white dark:border-slate-900 rounded-full shadow-sm" />
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
                {data?.namaPasien || "Detail Pasien"}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock size={14} /> Terdaftar:{" "}
                  {new Date().toLocaleDateString("id-ID")}
                </span>
                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[11px] font-bold uppercase">
                  NIK: {data?.nik || "N/A"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 md:flex-none px-4 py-2 text-sm font-bold text-slate-600 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              <History size={16} /> Riwayat
            </button>
          </div>
        </div>

        {/* 3. Main Form Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden transition-all">
          <div className="px-8 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
              Informasi Rekam Medis
            </div>
          </div>

          <div className="p-8">
            <PasienForm
              defaultValues={data}
              onSubmit={(val) => handleUpdate(id, val)}
              isSubmitting={isUpdating} // Pastikan prop ini ada di PasienForm untuk handle loader tombol
            />
          </div>
        </div>

        {/* Disclaimer Card */}
        <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl">
          <Save size={18} className="text-amber-600" />
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
            <strong>Catatan:</strong> Perubahan data ini akan langsung
            mempengaruhi riwayat kunjungan pasien. Pastikan data sudah
            divalidasi oleh petugas medis terkait sebelum menekan tombol simpan.
          </p>
        </div>
      </div>
    </div>
  );
}
