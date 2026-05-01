"use client";

import { X } from "lucide-react";
import FormRujukan from "./FormRujukan";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  editData?: any;
}

export default function ModalInputRujukan({
  isOpen,
  onClose,
  editData,
}: ModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Overlay Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between px-10 py-6 border-b border-slate-50">
          <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            {editData ? "Edit Data Rujukan" : "Input Rujukan Baru"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          <FormRujukan
            editData={editData}
            onSuccess={onClose}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
