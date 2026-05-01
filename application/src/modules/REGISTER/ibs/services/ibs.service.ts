// services/ibs.service.ts

import axios from "axios";
import { IBSRencanaOperasi } from "../types/ibs.type";

const mapToFrontend = (data: any): IBSRencanaOperasi => {
  const tindakans = data.tindakanIbs || [];
  const primaryTindakan = tindakans[0] || {};

  // Map backend StatusOperasi enum to frontend status
  const statusMapping: Record<string, IBSRencanaOperasi["status"]> = {
    Rencana_Operasi: "RENCANA",
    Transit: "TRANSIT",
    Proses_Operasi: "OPERASI",
    Tunda: "TUNDA",
    Recovery: "RECOVERY",
    Batal: "BATAL",
    Selesai: "SELESAI",
  };

  const calculateLamaPuasa = (start?: string, end?: string) => {
    if (!start || !end) return "-";
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    const diffMs = endTime - startTime;
    if (isNaN(diffMs) || diffMs <= 0) return "-";
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours} Jam ${minutes} Menit`;
  };

  return {
    id: data.id,
    namaPasien: data.pasien?.namaPasien || "Unknown",
    idKunjungan: data.idKunjungan,
    jaminan: data.jaminan?.desc || "-",
    asalRuangan: data.unit?.desc || "-",
    diagnosa: data.diagnosa,
    dpjp: data.dokter?.pegawai?.namaLengkap || "-",
    rencanaTindakan: primaryTindakan.tindakan || "-",
    waktuPuasa: primaryTindakan.puasa ? new Date(primaryTindakan.puasa).toLocaleString('id-ID') : "-",
    waktuOperasi: primaryTindakan.waktuOperasi ? new Date(primaryTindakan.waktuOperasi).toLocaleString('id-ID') : "-",
    lamaPuasa: calculateLamaPuasa(primaryTindakan.puasa, primaryTindakan.waktuOperasi),
    operator: primaryTindakan.operator?.pegawai?.namaLengkap || "-",
    jenisTindakan: primaryTindakan.jenisTindakan || "-",
    konsulOperator: primaryTindakan.konsulOperator || "-",
    konsulAnestesi: primaryTindakan.konsulAnestesi || "-",
    keterangan: primaryTindakan.keterangan || "",
    umur: data.pasien?.umur || 0,
    jenisKelamin: data.pasien?.jenisKelamin || "-",
    status: statusMapping[data.statusOp] || "RENCANA",
    noRm: data.noRm || data.noRM || data.pasien?.noRM || data.pasien?.noRm || data.idKunjungan || "-",
    tindakanRiil: primaryTindakan.tindakan || "-", 
    jenisAnestesi: primaryTindakan.konsulAnestesi === "Local" ? "Local" : "General Anesthesia (GA)",
    ruangOk: `OK-0${Math.floor(Math.random() * 5) + 1}`,
    hasLaporanOperasi: Math.random() > 0.4, 
    hasLaporanAnestesi: Math.random() > 0.6, 
  };
};

const mapToBackend = (data: IBSRencanaOperasi) => {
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

  return {
    noRm: data.idKunjungan,
    idKunjungan: data.idKunjungan,
    idJaminan: data.jaminan || "", 
    idRuangAsal: data.asalRuangan,
    diagnosa: data.diagnosa,
    idDokter: data.dpjp,
    statusOp: "Rencana_Operasi",
    tindakanIbs: [
      {
        tindakan: data.rencanaTindakan,
        puasa: data.waktuPuasa ? new Date(data.waktuPuasa).toISOString() : new Date().toISOString(),
        idOperator: data.operator,
        jenisTindakan: data.jenisTindakan || "Baru",
        waktuOperasi: data.waktuOperasi ? new Date(data.waktuOperasi).toISOString() : new Date().toISOString(),
        konsulOperator: mapConsultValue(data.konsulOperator),
        konsulAnestesi: mapConsultValue(data.konsulAnestesi),
        keterangan: data.keterangan || "-",
      },
    ],
  };
};

export const ibsService = {
  getAll: async (): Promise<IBSRencanaOperasi[]> => {
    try {
      const res = await axios.get("/api/register/ibs");
      return (res.data.data || []).map(mapToFrontend);
    } catch (error) {
      console.error("Error fetching IBS data:", error);
      return [];
    }
  },

  create: async (data: IBSRencanaOperasi | any) => {
    try {
      // Jika data sudah dalam format backend (ada tindakanIbs), kirim langsung
      // Jika masih dalam format frontend (flat), lakukan mapping
      const payload = (data as any).tindakanIbs ? data : mapToBackend(data);
      const res = await axios.post("/api/register/ibs", payload);
      return res.data;
    } catch (error) {
      console.error("Error creating IBS registration:", error);
      throw error;
    }
  },

  updateStatus: async (id: string, status: string) => {
    try {
      // Map frontend status back to backend StatusOperasi enum
      const statusMapping: Record<string, string> = {
        RENCANA: "Rencana_Operasi",
        TRANSIT: "Transit",
        OPERASI: "Proses_Operasi",
        TUNDA: "Tunda",
        BATAL: "Batal",
        RECOVERY: "Recovery",
        SELESAI: "Selesai",
      };

      const res = await axios.patch(`/api/register/ibs/${id}/status`, {
        statusOp: statusMapping[status] || status,
      });
      return res.data;
    } catch (error) {
      console.error("Error updating IBS status:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<IBSRencanaOperasi | null> => {
    try {
      const res = await axios.get(`/api/register/ibs/${id}`);
      return mapToFrontend(res.data);
    } catch (error) {
      console.error("Error fetching IBS detail:", error);
      return null;
    }
  }
};
