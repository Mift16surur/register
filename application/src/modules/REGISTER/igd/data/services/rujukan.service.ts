import axios from 'axios';

export const rujukanService = {
  getAll: async () => {
    const response = await axios.get("/api/register/rujukan?page=1&limit=1000");
    return response.data.data ? response.data.data : response.data;
  },
  
  verify: async (id: string, idKunjungan: string) => {
    const response = await axios.put(`/api/register/rujukan/${id}`, { idKunjungan });
    return response.data;
  }
};
