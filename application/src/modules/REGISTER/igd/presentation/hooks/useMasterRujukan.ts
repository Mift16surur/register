import { useState } from "react";
import { RujukanItem } from "../data/dummyData";

export function useMasterRujukan(initialData: RujukanItem[]) {
  const [data, setData] = useState<RujukanItem[]>(initialData);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = data.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kode.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAdd = (newItem: Omit<RujukanItem, "id">) => {
    const id = data.length > 0 ? Math.max(...data.map((d) => d.id)) + 1 : 1;
    setData((prev) => [...prev, { id, ...newItem }]);
  };

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  return { searchTerm, setSearchTerm, filteredData, handleAdd, handleDelete };
}
