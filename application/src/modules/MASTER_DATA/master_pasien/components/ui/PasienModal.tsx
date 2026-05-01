"use client";

import React from "react";
import { X } from "lucide-react";
import PasienForm from "./PasienForm";
import { Pasien } from "../../types/pasien.type";

interface PasienModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Pasien, onSuccess?: () => void) => void;
  isSubmitting?: boolean;
  onSuccess?: () => void;
}

export default function PasienModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  onSuccess,
}: PasienModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop with Blur */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Registrasi Pasien Baru
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Lengkapi formulir di bawah untuk menambah data rekam medis pasien.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full text-slate-400 hover:text-slate-600 transition-colors shadow-sm border border-transparent hover:border-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Form) */}
        <div className="max-h-[80vh] overflow-y-auto p-8 custom-scrollbar">
          <PasienForm
            onSubmit={(data) => onSubmit(data, onSuccess)}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
}
