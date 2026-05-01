import { useState, useEffect } from "react";
import axios from "axios";

export const useMasters = (modelName: string) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/api/master/${modelName}`);
      setData(res.data.data || []);
    } catch (error) {
      console.error(`Error fetching master ${modelName}:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [modelName]);

  return { data, loading, refresh: fetchData };
};
