"use client";

import React from "react";
import { ArrowLeft, UserPlus, ShieldCheck, Info } from "lucide-react";
import Link from "next/link";
import PasienForm from "../ui/PasienForm";
import { useCreatePatient } from "../../hooks/useCreatePasien";

export default function CreatePasienView() {
  const { handleCreate, isSubmitting } = useCreatePatient();

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 p-4 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* 1. Navigation & Back Button */}
        <nav className="flex items-center gap-4 text-sm text-slate-500 mb-2">
          <Link
            href="/master/pasien"
            className="flex items-center gap-1 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Kembali ke Daftar
          </Link>
          <span className="text-slate-300">/</span>
          <span className="font-medium text-slate-900 dark:text-slate-100">
            Registrasi Baru
          </span>
        </nav>

        {/* 2. Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
              <UserPlus size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Registrasi Pasien Baru
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Pastikan data identitas sesuai dengan KTP/Kartu Keluarga untuk
                validasi BPJS & Asuransi.
              </p>
            </div>
          </div>

          {/* Quick Info Badge */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 rounded-xl">
            <ShieldCheck size={18} className="text-emerald-600" />
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Data Terenkripsi
            </span>
          </div>
        </div>

        {/* 3. Form Section Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
          {/* Form Header Info */}
          <div className="px-8 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-2">
            <Info size={16} className="text-blue-500" />
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
              Formulir Identitas Pasien
            </span>
          </div>

          {/* Integrasi PasienForm */}
          <div className="p-8">
            <PasienForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
          </div>
        </div>

        {/* 4. Footer Note */}
        <p className="text-center text-slate-400 text-xs italic">
          Sistem Informasi Rumah Sakit V.2.0 • Seluruh input data dicatat oleh
          sistem secara otomatis.
        </p>
      </div>
    </div>
  );
}
