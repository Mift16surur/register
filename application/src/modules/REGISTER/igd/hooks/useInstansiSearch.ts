import { useState } from "react";
import { RujukanItem } from "../data/dummyData";

export function useInstansiSearch(masterData: RujukanItem[]) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<RujukanItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const filtered = masterData.filter(
    (d) =>
      d.status === "Aktif" &&
      (d.nama.toLowerCase().includes(query.toLowerCase()) ||
        d.kode.toLowerCase().includes(query.toLowerCase())),
  );

  const handleSelect = (item: RujukanItem) => {
    setSelected(item);
    setQuery(item.nama);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSelected(null);
    setQuery("");
    setIsOpen(false);
  };

  return {
    query,
    setQuery,
    selected,
    isOpen,
    setIsOpen,
    filtered,
    handleSelect,
    handleClear,
  };
}
