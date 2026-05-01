import { useState, useEffect } from "react";
import axios from "axios";

export const useDokters = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/dokter");
      setData(res.data.data || []);
    } catch (error) {
      console.error("Error fetching dokters:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, refresh: fetchData };
};
