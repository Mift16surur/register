// tabs/laporan/LaporanFilter.tsx
export default function LaporanFilter({ onFilter }: any) {
  return (
    <div className="flex gap-2 mb-4">
      <input type="date" onChange={onFilter} />
      <input type="date" onChange={onFilter} />
    </div>
  );
}
