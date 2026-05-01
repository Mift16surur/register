"use client";

import { useState, useEffect } from "react";
import { PlusCircle } from "lucide-react";
import ModalInputRujukan from "../forms/ModalInputRujukan";
import TableRujukan from "../tables/TableRujukan";

export default function TabInputInfo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<any>(null); // Untuk keperluan Edit
  const [dataRujukan, setDataRujukan] = useState<any[]>([]);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit] = useState(10);

  const fetchRujukan = async (page: number = 1) => {
    try {
      const res = await fetch(
        `/api/register/rujukan?page=${page}&limit=${limit}`,
      );
      const result = await res.json();

      if (res.ok && result.data) {
        setDataRujukan(result.data || []);
        setCurrentPage(Number(result.page) || page);
        setTotalPages(
          Number(result.totalPages) ||
            Math.ceil((result.total || 0) / limit) ||
            1,
        );
        setTotalItems(Number(result.total) || 0);
      }
    } catch (error) {
      console.error("Gagal mengambil data rujukan:", error);
    }
  };

  useEffect(() => {
    fetchRujukan(currentPage);
  }, [currentPage]);

  const handleEdit = (data: any) => {
    setSelectedData(data);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedData(null);
    setIsModalOpen(true);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      try {
        const res = await fetch(`/api/register/rujukan/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          fetchRujukan(currentPage); // Refresh data setelah hapus
        }
      } catch (error) {
        console.error("Gagal menghapus data:", error);
      }
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-gray-800 pb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">
            Data Rujukan Masuk
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Manajemen informasi rujukan pasien dari instansi luar.
          </p>
        </div>

        <button
          onClick={handleAddNew}
          className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95 group"
        >
          <PlusCircle
            size={20}
            className="group-hover:rotate-90 transition-transform"
          />
          <span className="text-xs font-black uppercase tracking-widest">
            Tambah Info Rujukan
          </span>
        </button>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-slate-200 dark:border-gray-700 shadow-xl shadow-slate-200/50 overflow-hidden">
        <TableRujukan
          data={dataRujukan}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={totalItems}
          limit={limit}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* MODAL FORM */}
      {isModalOpen && (
        <ModalInputRujukan
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            fetchRujukan(currentPage); // Refresh tabel secara otomatis saat modal ditutup
          }}
          editData={selectedData}
        />
      )}
    </div>
  );
}
