// components/master/shared.tsx
import { Search } from "lucide-react";

export const SearchInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) => (
  <div className="relative max-w-sm">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
    <input
      type="text"
      placeholder="Cari data..."
      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export const StatusBadge = ({ status }: { status: number | string }) => {
  // Kita buat pengecekan yang fleksibel (bisa angka 1 atau teks "Aktif")
  const isAktif = status === 1 || status === "Aktif";
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isAktif
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
      }`}
    >
      {isAktif ? "Aktif" : "Non-Aktif"}
    </span>
  );
};
