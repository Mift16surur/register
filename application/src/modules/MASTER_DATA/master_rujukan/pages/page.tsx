"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form"; // Import Hook Form
import { toast, Toaster } from "sonner"; // Import Notifikasi
import { Plus, Edit2, Trash2, X, Loader2 } from "lucide-react";
import { useMasterRujukan } from "../hooks/useMasterRujukan";
import { SearchInput, StatusBadge } from "../components/master/shared";
import { dummyData, RujukanItem } from "@/modules/REGISTER/igd/data/dummyData";


// Tipe data untuk Form
type RujukanFormData = {
  kode: string;
  nama: string;
  noTelp: string;
  marketingArea: string;
  kabupaten: string;
  kecamatan: string;
  koordinat: string;
  status: string;
  alamat: string;
};

export default function MasterRujukanPage() {
  const { searchTerm, setSearchTerm, filteredData, handleAdd, handleEdit, handleDelete } =
    useMasterRujukan(dummyData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editItem, setEditItem] = useState<RujukanItem | null>(null);

  // Inisialisasi React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RujukanFormData>({
    defaultValues: { status: "Aktif" },
  });

  const openEditModal = (item: RujukanItem) => {
    setEditItem(item);
    reset({
      kode: item.kode,
      nama: item.nama,
      noTelp: item.noTelp,
      marketingArea: item.marketingArea,
      kabupaten: item.kabupaten,
      kecamatan: item.kecamatan,
      koordinat: item.koordinat,
      status: item.status,
      alamat: item.alamat,
    });
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditItem(null);
    reset({
      kode: "",
      nama: "",
      noTelp: "",
      marketingArea: "",
      kabupaten: "",
      kecamatan: "",
      koordinat: "",
      status: "Aktif",
      alamat: "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditItem(null);
    reset();
  };

  // Fungsi saat Form di-submit
  const onSubmit = async (data: RujukanFormData) => {
    setIsSubmitting(true);

    // Simulasi API Call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Data Tersimpan:", data);

    if (editItem) {
      handleEdit({ ...editItem, ...data });
      toast.success("Data Berhasil Diperbarui", {
        description: `${data.nama} telah diperbarui.`,
      });
    } else {
      handleAdd(data);
      toast.success("Data Berhasil Disimpan", {
        description: `${data.nama} telah ditambahkan ke database.`,
      });
    }


    setIsSubmitting(false);
    closeModal();
  };

  return (
    <div className="p-6 space-y-6 relative">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Master Rujukan
          </h1>
          <p className="text-sm text-slate-500">
            Manajemen data instansi rujukan dan area marketing.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" /> Tambah Rujukan
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white dark:bg-gray-900 p-4 border border-slate-200 dark:border-gray-800 rounded-xl shadow-sm">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-gray-800/50 border-b border-slate-200 dark:border-gray-800">
            <tr>
              <th className="px-4 py-4 text-sm font-semibold">Kode</th>
              <th className="px-4 py-4 text-sm font-semibold">Nama Instansi</th>
              <th className="px-4 py-4 text-sm font-semibold">No. Telepon</th>
              <th className="px-4 py-4 text-sm font-semibold">
                Marketing Area
              </th>
              <th className="px-4 py-4 text-sm font-semibold">
                Kabupaten/Kota
              </th>
              <th className="px-4 py-4 text-sm font-semibold">Kecamatan</th>
              <th className="px-4 py-4 text-sm font-semibold">Status</th>
              <th className="px-4 py-4 text-sm font-semibold text-center">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-gray-800">
            {filteredData.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-6 py-10 text-center text-sm text-slate-400"
                >
                  Tidak ada data ditemukan.
                </td>
              </tr>
            ) : (
              filteredData.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50 dark:hover:bg-gray-800/30 transition-colors"
                >
                  <td className="px-4 py-4 text-sm font-medium text-blue-600">
                    {item.kode}
                  </td>
                  <td className="px-4 py-4 text-sm">{item.nama}</td>
                  <td className="px-4 py-4 text-sm">{item.noTelp || "-"}</td>
                  <td className="px-4 py-4 text-sm">
                    {item.marketingArea || "-"}
                  </td>
                  <td className="px-4 py-4 text-sm">{item.kabupaten || "-"}</td>
                  <td className="px-4 py-4 text-sm">{item.kecamatan || "-"}</td>
                  <td className="px-4 py-4 text-sm">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-gray-700 rounded-md"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL FORM DENGAN REACT HOOK FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-xl shadow-2xl border border-slate-200 dark:border-gray-800 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-gray-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {editItem ? "Edit Data Rujukan" : "Tambah Data Rujukan"}
              </h2>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Kolom Kiri */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Kode Instansi
                    </label>
                    <input
                      {...register("kode", { required: "Kode wajib diisi" })}
                      className={`w-full px-3 py-2 border rounded-lg dark:bg-gray-800 text-sm outline-none focus:ring-2 ${errors.kode ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 dark:border-gray-700"}`}
                    />
                    {errors.kode && (
                      <p className="text-red-500 text-[10px] mt-1">
                        {errors.kode.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Nama Instansi
                    </label>
                    <input
                      {...register("nama", { required: "Nama wajib diisi" })}
                      className={`w-full px-3 py-2 border rounded-lg dark:bg-gray-800 text-sm outline-none focus:ring-2 ${errors.nama ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-500 dark:border-gray-700"}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      No. Telepon
                    </label>
                    <input
                      {...register("noTelp")}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Marketing Area
                    </label>
                    <select
                      {...register("marketingArea")}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Pilih Area</option>
                      <option value="Area I">Area I (Pusat)</option>
                      <option value="Area II">Area II (Utara)</option>
                    </select>
                  </div>
                </div>

                {/* Kolom Kanan */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Kabupaten/Kota
                    </label>
                    <input
                      {...register("kabupaten")}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Kecamatan
                    </label>
                    <input
                      {...register("kecamatan")}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Koordinat Maps
                    </label>
                    <input
                      {...register("koordinat")}
                      placeholder="-6.xxx, 106.xxx"
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Status
                    </label>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          {...register("status")}
                          type="radio"
                          value="Aktif"
                          className="w-4 h-4 text-blue-600"
                        />{" "}
                        Aktif
                      </label>
                      <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          {...register("status")}
                          type="radio"
                          value="Non-Aktif"
                          className="w-4 h-4 text-blue-600"
                        />{" "}
                        Non-Aktif
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                  Alamat Lengkap
                </label>
                <textarea
                  {...register("alamat")}
                  rows={2}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Menyimpan...
                    </>
                  ) : editItem ? (
                    "Simpan Perubahan"
                  ) : (
                    "Simpan Data"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
