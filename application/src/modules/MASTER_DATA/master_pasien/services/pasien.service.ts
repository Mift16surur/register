import axios from "axios";
import { Pasien } from "../types/pasien.type";

export const getPatients = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await axios.get("/api/pasien", { params });
  return res.data;
};

export const getPatientById = async (id: string) => {
  const res = await axios.get(`/api/pasien/${id}`);
  return res.data;
};

export const createPatient = async (data: Pasien) => {
  const res = await axios.post("/api/pasien", data);
  return res.data;
};

export const updatePatient = async (id: string, data: Pasien) => {
  const res = await axios.put(`/api/pasien/${id}`, data);
  return res.data;
};

export const deletePatient = async (id: string) => {
  const res = await axios.delete(`/api/pasien/${id}`);
  return res.data.data;
};
