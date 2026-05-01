import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/register/perujuk", // sesuaikan port BE
});

// GET ALL
export const getRujukan = async (params?: any) => {
  const res = await API.get("/", { params });
  return res.data;
};

// CREATE
export const createRujukan = async (data: any) => {
  const res = await API.post("/", data);
  return res.data;
};

// UPDATE
export const updateRujukan = async (id: number, data: any) => {
  const res = await API.put(`/${id}`, data);
  return res.data;
};

// DELETE
export const deleteRujukan = async (id: number) => {
  const res = await API.delete(`/${id}`);
  return res.data;
};
