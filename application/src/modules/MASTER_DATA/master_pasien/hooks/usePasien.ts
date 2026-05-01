import { useEffect, useState } from "react";
import { getPatients } from "../services/pasien.service";
import { Pasien } from "../types/pasien.type";

export const usePatients = (initialSearch: string = "") => {
  const [data, setData] = useState<Pasien[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(10);
  const [search, setSearch] = useState(initialSearch);

  const fetchPatients = () => {
    setLoading(true);
    getPatients({ page: currentPage, limit: itemsPerPage, search })
      .then((res) => {
        setData(res.data);
        setTotalItems(res.total);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPatients();
  }, [currentPage, search]);

  return { 
    data, 
    loading, 
    refresh: fetchPatients,
    currentPage,
    setCurrentPage,
    totalItems,
    itemsPerPage,
    setSearch,
    search
  };
};
