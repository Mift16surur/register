import axios from 'axios';

export interface IgdRegistration {
  id: string;
  idKunjungan?: string;
  // Status fields
  statusHapus?: boolean;
  statusBatal?: boolean;
  tindakLanjut?: string;
  // Patient info
  noRM: string;
  namaPasien: string;
  nik?: string;
  tanggalLahir?: string;
  umur?: number;
  jenisKelamin?: string;
  // Registration info
  tanggalRegistrasi?: string;
  tanggalPulang?: string;
  jaminan?: string;
  dokter?: string;
  poliklinik?: string;
  diagnosa?: string;
  instalasi?: string;
  bed?: string;
  ruangan?: string;
  // Referral info (from join)
  isReferral?: boolean;
  referralFrom?: string;
  [key: string]: any;
}

export const igdService = {
  // Retrieve all IGD registrations
  getAll: async () => {
    const response = await axios.get("/api/register/igd");
    // Jika API mereturn object { data: [...] }, pastikan disesuaikan.
    // Sementara kita asumsikan return array langsung atau response.data berupa array.
    return response.data.data ? response.data.data : response.data;
  },

  // Retrieve a single IGD registration by ID
  getById: async (id: string) => {
    const response = await axios.get(`/api/register/igd/${id}`);
    return response.data.data ? response.data.data : response.data;
  },

  // Create a new IGD registration
  create: async (data: Partial<IgdRegistration>) => {
    const response = await axios.post("/api/register/igd", data);
    return response.data;
  },

  // Update an existing IGD registration
  update: async (id: string, data: Partial<IgdRegistration>) => {
    const response = await axios.put(`/api/register/igd/${id}`, data);
    return response.data;
  },

  // Delete an IGD registration
  delete: async (id: string) => {
    const response = await axios.delete(`/api/register/igd/${id}`);
    return response.data;
  },

  // Import IGD registrations via Excel/CSV
  importFile: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await axios.post("/api/register/igd/import", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
  
  // 1. Tambahkan fungsi verifikasi sesuai dokumentasi API
  // Endpoint: GET /api/register/igd/verify-rujukan/{idKunjungan}
  verifyRujukan: async (idKunjungan: string) => {
    const response = await axios.get(
      `/api/register/igd/verify-rujukan/${idKunjungan}`,
    );
    return response.data.data ? response.data.data : response.data;
  },
};
