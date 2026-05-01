"use client";

import { useState, useMemo } from "react";
import { FileSpreadsheet, Search } from "lucide-react";

// Types
import {
  PasienRujukan,
  TabType,
  ITEMS_PER_PAGE,
} from "../../../data/types/rujukan.types";

// Hook
import { useRujukanData } from "../../hooks/useRujukanData";

// Components
import { PasienCard } from "../pasien/PasienCard";
import { VerifikasiTable } from "../rujukan/VerifikasiTable";
import { ModalSelectPasienIgd } from "../rujukan/ModalSelectPasienIgd";
import { ModalExportRujukan } from "../rujukan/ModalExportRujukan";

// ─── Primitives ───────────────────────────────

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16 gap-2 text-slate-400 text-sm">
      <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      Memuat data...
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-16 text-slate-400 text-sm">{message}</div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
      {text}
    </p>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-2">
      <div className="flex-1 h-px bg-slate-200" />
      <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
        {label}
      </span>
      <div className="flex-1 h-px bg-slate-200" />
    </div>
  );
}

// ─── Tab Pills ────────────────────────────────

const TAB_CONFIG = [
  { key: "belum" as TabType, label: "Belum verifikasi" },
  { key: "sudah" as TabType, label: "Sudah verifikasi" },
  { key: "semua" as TabType, label: "Semua" },
] as const;

// ─── Main Component ───────────────────────────

export default function TabPasienRujukan() {
  const { pasienData, isLoading, handleVerify } = useRujukanData();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("belum");
  const [currentPage, setCurrentPage] = useState(1);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Modal verifikasi
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPasien, setSelectedPasien] = useState<PasienRujukan | null>(
    null,
  );

  // Modal export
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const openModal = (p: PasienRujukan) => {
    setSelectedPasien(p);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPasien(null);
  };

  const toggleExpand = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  // ── Derived data ─────────────────────────────

  const filtered = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return pasienData.filter(
      (p) =>
        p.nama.toLowerCase().includes(q) ||
        (p.instansi?.toLowerCase().includes(q) ?? false) ||
        p.nik.includes(searchTerm),
    );
  }, [pasienData, searchTerm]);

  const belumList = useMemo(
    () => filtered.filter((p) => p.status === "Belum Verifikasi"),
    [filtered],
  );
  const sudahList = useMemo(
    () =>
      filtered
        .filter((p) => p.status === "Terverifikasi")
        .sort((a, b) => (b.waktu > a.waktu ? 1 : -1)),
    [filtered],
  );
  const semuaList = useMemo(
    () => [...filtered].sort((a, b) => (b.waktu > a.waktu ? 1 : -1)),
    [filtered],
  );

  const belumFromPerujuk = useMemo(
    () => belumList.filter((p) => p.sumber === "perujuk"),
    [belumList],
  );
  const belumFromDaftar = useMemo(
    () => belumList.filter((p) => p.sumber === "daftar"),
    [belumList],
  );

  const activeList = useMemo(() => {
    if (activeTab === "belum") return belumList;
    if (activeTab === "sudah") return sudahList;
    return semuaList;
  }, [activeTab, belumList, sudahList, semuaList]);

  const totalPages = Math.ceil(activeList.length / ITEMS_PER_PAGE);

  const paginated = useMemo(
    () =>
      activeList.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
      ),
    [activeList, currentPage],
  );

  const paginatedBelumFromPerujuk = useMemo(
    () => paginated.filter((p) => p.sumber === "perujuk"),
    [paginated],
  );
  const paginatedBelumFromDaftar = useMemo(
    () => paginated.filter((p) => p.sumber === "daftar"),
    [paginated],
  );

  const belumCount = pasienData.filter(
    (p) => p.status === "Belum Verifikasi",
  ).length;
  const sudahCount = pasienData.filter(
    (p) => p.status === "Terverifikasi",
  ).length;

  const tabCounts: Record<TabType, number> = {
    belum: belumCount,
    sudah: sudahCount,
    semua: pasienData.length,
  };

  // ── Content renderer ─────────────────────────

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;

    if (activeTab === "belum") {
      if (belumList.length === 0)
        return <EmptyState message="Tidak ada data belum verifikasi." />;
      return (
        <div className="space-y-3">
          {paginatedBelumFromPerujuk.length > 0 && (
            <>
              <SectionLabel text="Info perujuk masuk — belum ada ID kunjungan" />
              {paginatedBelumFromPerujuk.map((p, i) => (
                <PasienCard
                  key={p.id}
                  pasien={p}
                  index={i}
                  currentPage={currentPage}
                  isExpanded={!!expanded[p.id]}
                  onToggleExpand={toggleExpand}
                  onOpenModal={openModal}
                />
              ))}
            </>
          )}

          {paginatedBelumFromPerujuk.length > 0 &&
            paginatedBelumFromDaftar.length > 0 && (
              <Divider label="Pasien dari daftar IGD — belum ada info perujuk" />
            )}

          {paginatedBelumFromDaftar.map((p, i) => (
            <PasienCard
              key={p.id}
              pasien={p}
              index={paginatedBelumFromPerujuk.length + i}
              currentPage={currentPage}
              isExpanded={!!expanded[p.id]}
              onToggleExpand={toggleExpand}
              onOpenModal={openModal}
            />
          ))}
        </div>
      );
    }

    if (activeTab === "sudah" || activeTab === "semua") {
      if (activeList.length === 0)
        return (
          <EmptyState
            message={
              searchTerm
                ? `Tidak ada data untuk "${searchTerm}"`
                : "Tidak ada data di kategori ini."
            }
          />
        );
      return (
        <div className="space-y-3">
          <SectionLabel
            text={
              activeTab === "sudah"
                ? "Sudah Terverifikasi"
                : "Semua Data Pasien"
            }
          />
          <VerifikasiTable
            data={paginated}
            currentPage={currentPage}
            onOpenModal={openModal}
          />
        </div>
      );
    }
  };

  // ── JSX ───────────────────────────────────────

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-8">
      <div>
        {/* Header */}
        <div className="mb-4 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
              Verifikasi Pasien Rujukan
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Cocokkan info perujuk dengan data kunjungan IGD
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Cari pasien / instansi..."
                className="pl-9 pr-4 py-2 w-full md:w-60 bg-white dark:bg-gray-900 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 text-xs font-bold rounded-xl transition-all active:scale-95 whitespace-nowrap"
            >
              <FileSpreadsheet size={16} />
              Export
            </button>
          </div>
        </div>

        {/* Tabs & Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 mb-5 gap-4">
          <div className="flex items-center gap-1">
            {TAB_CONFIG.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => {
                  setActiveTab(key);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px ${
                  activeTab === key
                    ? "border-slate-800 text-slate-800 dark:text-white"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                {label}
                <span
                  className={`ml-2 text-[10px] font-black px-2 py-0.5 rounded-full ${
                    activeTab === key
                      ? "bg-indigo-100 text-indigo-600"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {tabCounts[key]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {renderContent()}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-gray-800">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Menampilkan{" "}
            <span className="text-slate-700">
              {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, activeList.length)}
            </span>{" "}
            dari <span className="text-slate-700">{activeList.length}</span>{" "}
            pasien
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 h-8 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-all"
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  Math.abs(page - currentPage) <= 1,
              )
              .reduce<(number | "...")[]>((acc, page, idx, arr) => {
                if (idx > 0 && page - (arr[idx - 1] as number) > 1)
                  acc.push("...");
                acc.push(page);
                return acc;
              }, [])
              .map((page, idx) =>
                page === "..." ? (
                  <span
                    key={`e-${idx}`}
                    className="px-2 text-slate-400 text-[10px]"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page as number)}
                    className={`w-8 h-8 rounded-xl text-[10px] font-black transition-all ${
                      page === currentPage
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                        : "bg-white dark:bg-gray-900 border border-slate-200 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 h-8 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-all"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Modal Verifikasi */}
      <ModalSelectPasienIgd
        isOpen={isModalOpen}
        onClose={closeModal}
        onSelect={(idKunjungan: string) => {
          if (selectedPasien) handleVerify(selectedPasien.id, idKunjungan);
        }}
        pasienName={selectedPasien?.nama || ""}
      />

      {/* Modal Export */}
      <ModalExportRujukan
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        pasienData={pasienData}
      />
    </div>
  );
}
