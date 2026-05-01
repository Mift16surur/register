"use client";

import { useState, useEffect, useRef } from "react";
import { User, Activity, Save, Hospital, Loader2, Search, X } from "lucide-react";
import axios from "axios";
import { usePatients } from "@/modules/MASTER_DATA/master_pasien/hooks/usePasien";
import { Pasien } from "@/modules/MASTER_DATA/master_pasien/types/pasien.type";
import { toast } from "sonner";
import { useRencanaOperasi } from "../../hooks/useRencanaOperasi";
import { IBSRencanaOperasi } from "../../types/ibs.type";
import { useMasters } from "@/modules/MASTER_DATA/hooks/useMasters";
import { useDokters } from "@/modules/MASTER_DATA/hooks/useDokters";

// Mock API function (sesuaikan dengan path file asli anda)
const getPatientById = async (id: string) => {
  const res = await axios.get(`/api/pasien/${id}`);
  return res.data;
};

// --- Types ---
interface RencanaOperasi {
  id?: string;
  namaPasien: string;
  idKunjungan: string;
  jaminan: string;
  asalRuangan: string;
  diagnosa: string;
  dpjp: string;
  rencanaTindakan: string;
  waktuPuasa: string;
  lamaPuasa: string;
  operator: string;
  jenisTindakan: string;
  waktuOperasi: string;
  konsulOperator: string;
  konsulAnestesi: string;
  keterangan: string;
}

export default function InputRencanaOperasiPage() {
  const [loadingPatient, setLoadingPatient] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [daftarOperasi, setDaftarOperasi] = useState<RencanaOperasi[]>([]);

  const { data: allPatients, loading: loadingPatients } = usePatients();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const initialFormState = {
    namaPasien: "",
    idKunjungan: "",
    jaminan: "",
    asalRuangan: "",
    diagnosa: "",
    dpjp: "",
    rencanaTindakan: "",
    waktuPuasa: "",
    lamaPuasa: "",
    operator: "",
    jenisTindakan: "",
    waktuOperasi: "",
    konsulOperator: "",
    konsulAnestesi: "",
    keterangan: "",
  };

  const [form, setForm] = useState(initialFormState);
  const { create: saveRencana } = useRencanaOperasi();
  
  // Real Data Hooks
  const { data: units } = useMasters("masterUnit");
  const { data: jaminans } = useMasters("masterJaminan");
  const { data: dokters } = useDokters();

  // Filter pasien berdasarkan search term
  const filteredPatients = allPatients.filter(
    (p) =>
      p.noRM.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.namaPasien.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 10); // Ambil 10 teratas saja untuk performa

  // Handle klik di luar untuk menutup suggestion
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionRef.current &&
        !suggestionRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectPatient = (pasien: Pasien) => {
    // Find matching jaminan ID from the name if possible
    // We MUST use a valid UUID from the master jaminan list
    const matchingJaminan = jaminans.find(j => 
        j.desc?.toLowerCase() === pasien.jaminan?.toLowerCase() ||
        j.id === pasien.jaminan // fallback in case pasien.jaminan is already an ID
    );
    
    setForm((prev) => ({
      ...prev,
      idKunjungan: pasien.noRM,
      namaPasien: pasien.namaPasien,
      // If matching ID not found, set to empty to force user to select from dropdown
      jaminan: matchingJaminan?.id || "",
    }));

    if (!matchingJaminan && pasien.jaminan) {
        toast.warning(`Jaminan "${pasien.jaminan}" tidak ditemukan di master data. Silakan pilih manual.`);
    }

    setSearchTerm(pasien.noRM);
    setShowSuggestions(false);
  };

  // 1. Kalkulasi Lama Puasa Otomatis via useEffect
  useEffect(() => {
    if (form.waktuPuasa && form.waktuOperasi) {
      const start = new Date(form.waktuPuasa).getTime();
      const end = new Date(form.waktuOperasi).getTime();
      const diffMs = end - start;

      if (!isNaN(diffMs) && diffMs > 0) {
        const totalMinutes = Math.floor(diffMs / (1000 * 60));
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        setForm((prev) => ({
          ...prev,
          lamaPuasa: `${hours} Jam ${minutes} Menit`,
        }));
      } else if (!isNaN(diffMs) && diffMs <= 0) {
        setForm((prev) => ({ ...prev, lamaPuasa: "(Waktu Tidak Valid)" }));
      }
    } else {
      // Clear jika salah satu kosong
      setForm((prev) => ({ ...prev, lamaPuasa: "" }));
    }
  }, [form.waktuPuasa, form.waktuOperasi]);

  // 2. Fetch Data Pasien
  const handleFetchPatient = async (id: string) => {
    if (!id) return;
    try {
      setLoadingPatient(true);
      // Ganti dengan endpoint asli Anda
      // const res = await axios.get(`/api/pasien/${id}`);
      // const data = res.data;

      // Mock data untuk simulasi
      const data = {
        nama: "Tn. Budi Santoso",
        jaminan: "BPJS Kesehatan",
        noRm: id,
      };

      setForm((prev) => ({
        ...prev,
        namaPasien: data.nama || "",
        idKunjungan: data.noRm || id,
        jaminan: data.jaminan || "",
      }));
    } catch (err) {
      alert("Gagal mengambil data pasien. Pastikan ID benar.");
    } finally {
      setLoadingPatient(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 3. Fungsi Simpan (Submit)
  const handleSubmit = async () => {
    // 1. Validasi Input yang Wajib (Minimal No RM, Tindakan, dan Waktu)
    if (!form.idKunjungan || !form.rencanaTindakan || !form.waktuOperasi) {
      setShowErrors(true);
      toast.error(
        "Mohon isi field wajib: No. RM, Rencana Tindakan, dan Waktu Operasi",
      );
      return;
    }

    const requiredFields = [
      { key: "idKunjungan", label: "No. RM / ID Kunjungan" },
      { key: "namaPasien", label: "Nama Pasien" },
      { key: "asalRuangan", label: "Asal Ruangan" },
      { key: "dpjp", label: "Dokter DPJP" },
      { key: "diagnosa", label: "Diagnosa" },
      { key: "rencanaTindakan", label: "Rencana Tindakan" },
      { key: "waktuOperasi", label: "Waktu Operasi" },
      { key: "operator", label: "Operator / Bedah" },
      { key: "waktuPuasa", label: "Mulai Puasa" },
      { key: "lamaPuasa", label: "Lama Puasa" },
      { key: "jenisTindakan", label: "Jenis Tindakan" },
      { key: "konsulOperator", label: "Konsul Operator" },
      { key: "konsulAnestesi", label: "Konsul Anestesi" },
    ];

    const missingFields = requiredFields.filter(
      (f) => !form[f.key as keyof typeof form],
    );

    if (missingFields.length > 0) {
      setShowErrors(true);
      toast.error(
        `Mohon lengkapi data: ${missingFields.map((f) => f.label).join(", ")}`,
      );
      return;
    }

    setShowErrors(false);
    setIsSubmitting(true);

    try {
      // Mapping Helper untuk Enum
      const mapConsultValue = (val: string = "") => {
        const mapping: Record<string, string> = {
          "Acc": "ACC",
          "Tidak Acc": "Tidak_ACC",
          "Tunda": "Tunda",
          "Belum Konsul": "Belum_konsul",
          "Konsul Belum Dijawab": "Konsul_belum_dijawab",
          "Local": "Local",
          "Non GA": "Non_GA"
        };
        return mapping[val] || "Belum_konsul";
      };

      // DIAGNOSTIC VALIDATION
      const payload = {
        noRm: form.idKunjungan,
        idKunjungan: form.idKunjungan,
        idJaminan: form.jaminan,
        idRuangAsal: form.asalRuangan,
        diagnosa: form.diagnosa,
        idDokter: form.dpjp,
        statusOp: "Rencana_Operasi",
        tindakanIbs: [
          {
            tindakan: form.rencanaTindakan,
            puasa: form.waktuPuasa ? new Date(form.waktuPuasa).toISOString() : new Date().toISOString(),
            idOperator: form.operator,
            jenisTindakan: form.jenisTindakan,
            waktuOperasi: form.waktuOperasi ? new Date(form.waktuOperasi).toISOString() : new Date().toISOString(),
            konsulOperator: mapConsultValue(form.konsulOperator),
            konsulAnestesi: mapConsultValue(form.konsulAnestesi),
            keterangan: form.keterangan || "-",
          },
        ],
      };

      // Tampilkan tabel untuk pengecekan ID di console
      console.log("=== DIAGNOSTIC PAYLOAD CHECK ===");
      console.table({
        noRm: payload.noRm,
        idKunjungan: payload.idKunjungan,
        idJaminan: payload.idJaminan,
        idRuangAsal: payload.idRuangAsal,
        idDokter: payload.idDokter,
        idOperator: payload.tindakanIbs[0].idOperator,
      });
      console.log("FULL PAYLOAD:", payload);

      // Pastikan semua ID adalah string yang tidak kosong sebelum kirim
      const requiredIds = [
        { val: payload.idJaminan, name: "Jaminan" },
        { val: payload.idRuangAsal, name: "Asal Ruangan" },
        { val: payload.idDokter, name: "Dokter DPJP" },
        { val: payload.tindakanIbs[0].idOperator, name: "Operator" }
      ];

      const emptyId = requiredIds.find(id => !id.val || id.val.length < 5);
      if (emptyId) {
        toast.error(`Error: ID ${emptyId.name} tidak valid atau kosong. Silakan pilih kembali dari dropdown.`);
        setIsSubmitting(false);
        return;
      }

      // Kirim hasil konstruksi langsung
      await saveRencana(payload as any);

      toast.success("Data Rencana Operasi Berhasil Disimpan!");

      // Reset form setelah sukses
      setForm(initialFormState);
      setSearchTerm("");
      setShowErrors(false);
    } catch (err: any) {
      console.error("Gagal Simpan:", err);
      // Menampilkan pesan error spesifik dari backend jika ada
      const errorMsg = err.response?.data?.message || err.message || "Gagal menyimpan data ke database.";
      toast.error(`Error: ${errorMsg}`);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-gray-950 w-full">
      <header className="bg-white dark:bg-gray-900 border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-lg text-white">
            <Hospital size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">
              Sistem Manajemen Operasi
            </h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              Formulir Rencana Tindakan
            </p>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95"
        >
          <Save size={18} /> Simpan Data
        </button>
      </header>

      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* DATA PASIEN */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="text-emerald-600" size={20} />
                  <h2 className="font-bold text-slate-700 dark:text-slate-200">Identitas Pasien</h2>
                </div>
                {loadingPatient && (
                  <Loader2
                    className="animate-spin text-emerald-600"
                    size={18}
                  />
                )}
              </div>

              <div className="p-6 space-y-4">
                <div className="relative">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    No. RM / ID Kunjungan
                  </label>
                  <div className="relative group">
                    <input
                      name="idKunjungan"
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setShowSuggestions(true);
                        // Reset if cleared
                        if (!e.target.value) {
                          setForm((prev) => ({
                            ...prev,
                            idKunjungan: "",
                            namaPasien: "",
                            jaminan: "",
                          }));
                        }
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      placeholder="Cari No. RM atau Nama Pasien..."
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg pl-10 pr-4 py-3 text-sm outline-none transition-all ${
                        showErrors && !form.idKunjungan
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                      }`}
                    />
                    <Search
                      className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                        showErrors && !form.idKunjungan
                          ? "text-rose-500"
                          : "text-slate-400 group-focus-within:text-emerald-500"
                      }`}
                      size={18}
                    />

                    {searchTerm && (
                      <button
                        onClick={() => {
                          setSearchTerm("");
                          setForm((prev) => ({
                            ...prev,
                            idKunjungan: "",
                            namaPasien: "",
                            jaminan: "",
                          }));
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>

                  {/* Dropdown Suggestions */}
                  {showSuggestions && searchTerm.length > 0 && (
                    <div
                      ref={suggestionRef}
                      className="absolute z-50 mt-2 w-full bg-white dark:bg-gray-900 border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
                    >
                      {loadingPatients ? (
                        <div className="p-4 flex items-center justify-center gap-2 text-slate-500 text-sm">
                          <Loader2 className="animate-spin" size={16} />
                          Sedang memuat pasien...
                        </div>
                      ) : filteredPatients.length > 0 ? (
                        <div className="max-h-60 overflow-y-auto">
                          {filteredPatients.map((pasien) => (
                            <button
                              key={pasien.id}
                              onClick={() => handleSelectPatient(pasien)}
                              className="w-full px-4 py-3 text-left hover:bg-slate-50 flex flex-col gap-0.5 border-b border-slate-100 last:border-0 transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                                  {pasien.noRM}
                                </span>
                                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full uppercase tracking-wider">
                                  {pasien.jaminan || "Umum"}
                                </span>
                              </div>
                              <span className="text-sm text-slate-500">
                                {pasien.namaPasien}
                              </span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="p-4 text-center text-slate-500 text-sm italic">
                          Pasien tidak ditemukan
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Nama Pasien
                    </label>
                    <input
                      name="namaPasien"
                      value={form.namaPasien}
                      readOnly
                      className={`w-full bg-slate-50 border rounded-lg p-3 text-sm text-slate-500 cursor-not-allowed transition-all ${
                        showErrors && !form.namaPasien
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-200"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Jaminan
                    </label>
                    <select
                      name="jaminan"
                      value={form.jaminan}
                      onChange={handleChange}
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg p-3 text-sm outline-none transition-all ${
                        showErrors && !form.jaminan
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-300 focus:border-emerald-500"
                      }`}
                    >
                      <option value="">Pilih Jaminan</option>
                      {jaminans.map((j) => (
                        <option key={j.id} value={j.id}>
                          {j.desc}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Asal Ruangan
                    </label>
                    <select
                      name="asalRuangan"
                      value={form.asalRuangan}
                      onChange={handleChange}
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg p-3 text-sm outline-none transition-all ${
                        showErrors && !form.asalRuangan
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-300 focus:border-emerald-500"
                      }`}
                    >
                      <option value="">Pilih Ruangan</option>
                      {units.map((unit) => (
                        <option key={unit.id} value={unit.id}>
                          {unit.desc}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      DPJP
                    </label>
                    <select
                      name="dpjp"
                      value={form.dpjp}
                      onChange={handleChange}
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg p-3 text-sm outline-none transition-all ${
                        showErrors && !form.dpjp
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-300 focus:border-emerald-500"
                      }`}
                    >
                      <option value="">Pilih Dokter DPJP</option>
                      {dokters.map((dokter) => (
                        <option key={dokter.id} value={dokter.id}>
                          {dokter.pegawai?.namaLengkap || dokter.nip}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Diagnosa
                    </label>
                    <textarea
                      name="diagnosa"
                      value={form.diagnosa}
                      onChange={handleChange}
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg p-3 text-sm outline-none transition-all ${
                        showErrors && !form.diagnosa
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-slate-300 focus:border-emerald-500"
                      }`}
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DETAIL RENCANA OPERASI */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                <Activity className="text-emerald-600" size={20} />
                <h2 className="font-bold text-slate-700 dark:text-slate-200">
                  Detail Rencana Operasi
                </h2>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Rencana Tindakan
                  </label>
                  <input
                    name="rencanaTindakan"
                    value={form.rencanaTindakan}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.rencanaTindakan
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Waktu Operasi
                  </label>
                  <input
                    type="datetime-local"
                    name="waktuOperasi"
                    value={form.waktuOperasi}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.waktuOperasi
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Operator / Bedah
                  </label>
                  <select
                    name="operator"
                    value={form.operator}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.operator
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  >
                    <option value="">Pilih Operator</option>
                    {dokters.map((dokter) => (
                      <option key={dokter.id} value={dokter.id}>
                        {dokter.pegawai?.namaLengkap || dokter.nip}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-orange-700 mb-1.5 uppercase">
                      Mulai Puasa
                    </label>
                    <input
                      type="datetime-local"
                      step="60"
                      name="waktuPuasa"
                      value={form.waktuPuasa}
                      lang="id-ID"
                      onChange={handleChange}
                      className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                        showErrors && !form.waktuPuasa
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-orange-200 focus:border-orange-500"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-orange-700 mb-1.5 uppercase">
                      Lama Puasa
                    </label>
                    <input
                      name="lamaPuasa"
                      value={form.lamaPuasa}
                      readOnly
                      className={`w-full bg-white dark:bg-gray-900 border rounded-lg p-3 text-sm text-orange-600 font-bold transition-all ${
                        showErrors &&
                        (!form.lamaPuasa ||
                          form.lamaPuasa.includes("Tidak Valid"))
                          ? "border-rose-500 ring-4 ring-rose-500/10"
                          : "border-orange-200"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Jenis Tindakan
                  </label>
                  <select
                    name="jenisTindakan"
                    value={form.jenisTindakan}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.jenisTindakan
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  >
                    <option value="">Pilih Jenis</option>
                    <option value="Baru">Baru</option>
                    <option value="Revisi">Revisi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Konsul Operator
                  </label>
                  <select
                    name="konsulOperator"
                    value={form.konsulOperator}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.konsulOperator
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  >
                    <option value="">Pilih Konsul</option>
                    <option value="Belum Konsul">Belum Konsul</option>
                    <option value="Acc">Acc</option>
                    <option value="Tidak Acc">Tidak Acc</option>
                    <option value="Tunda">Tunda</option>
                    <option value="Konsul Belum Dijawab">
                      Konsul Belum Dijawab
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Konsul Anestesi
                  </label>
                  <select
                    name="konsulAnestesi"
                    value={form.konsulAnestesi}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.konsulAnestesi
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  >
                    <option value="">Pilih Konsul</option>
                    <option value="Belum Konsul">Belum Konsul</option>
                    <option value="Acc">Acc</option>
                    <option value="Tidak Acc">Tidak Acc</option>
                    <option value="Tunda">Tunda</option>
                    <option value="Konsul Belum Dijawab">
                      Konsul Belum Dijawab
                    </option>
                    <option value="Local">Local</option>
                    <option value="Non GA">Non GA</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    Keterangan Tambahan
                  </label>
                  <textarea
                    name="keterangan"
                    value={form.keterangan}
                    rows={2}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 text-sm outline-none transition-all ${
                      showErrors && !form.keterangan
                        ? "border-rose-500 ring-4 ring-rose-500/10"
                        : "border-slate-300 focus:border-emerald-500"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
