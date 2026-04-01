// components/tables/TablePerUnit.tsx

import { RanapPasien } from "../../types/ranap.type";

export default function TablePerUnit({ data }: { data: RanapPasien[] }) {
  const grouped = data.reduce<Record<string, RanapPasien[]>>((acc, curr) => {
    if (!acc[curr.unit]) acc[curr.unit] = [];
    acc[curr.unit].push(curr);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.keys(grouped).length === 0 && (
        <p className="text-center">Tidak ada data</p>
      )}

      {Object.entries(grouped).map(([unit, pasien]) => (
        <div key={unit} className="border rounded p-3">
          <h3 className="font-bold mb-2">{unit}</h3>

          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Nama</th>
                <th className="p-2 border">Diagnosa</th>
                <th className="p-2 border">Status</th>
              </tr>
            </thead>

            <tbody>
              {pasien.map((p) => (
                <tr key={p.id}>
                  <td className="p-2 border">{p.nama}</td>
                  <td className="p-2 border">{p.diagnosa}</td>
                  <td className="p-2 border">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
