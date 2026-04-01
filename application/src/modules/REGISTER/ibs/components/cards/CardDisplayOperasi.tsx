// components/cards/CardDisplayOperasi.tsx
import { IBSRencanaOperasi } from "../../types/ibs.type";

export default function CardDisplayOperasi({
  data,
}: {
  data: IBSRencanaOperasi;
}) {
  return (
    <div className="bg-white p-3 rounded shadow mb-2">
      <p className="font-bold">{data.namaPasien}</p>
      <p className="text-sm">{data.diagnosa}</p>
      <p className="text-xs text-gray-500">{data.rencanaTindakan}</p>
    </div>
  );
}
