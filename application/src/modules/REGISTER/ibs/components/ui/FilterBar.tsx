// components/ui/FilterBar.tsx
export default function FilterBar({
  onFilter,
}: {
  onFilter: (val: string) => void;
}) {
  return (
    <input
      placeholder="Cari pasien..."
      className="border p-2 w-full mb-3"
      onChange={(e) => onFilter(e.target.value)}
    />
  );
}
