// components/tables/TableSelesai.tsx
import { IBSRencanaOperasi } from "../../types/ibs.type";

export default function TableSelesai({ data }: any) {
  return (
    <div>
      {data.map((d: IBSRencanaOperasi) => (
        <div key={d.id} className="border p-2 mb-2">
          <p>{d.namaPasien}</p>
          <p className="text-xs text-gray-500">{d.rencanaTindakan}</p>
        </div>
      ))}
    </div>
  );
}
