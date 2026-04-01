// components/tables/TableRanap.tsx

import { RanapPasien } from "../../types/ranap.type";

export default function TableRanap({
  data,
  onSelesai,
}: {
  data: RanapPasien[];
  onSelesai?: (id: string) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Nama</th>
            <th className="p-2 border">Diagnosa</th>
            <th className="p-2 border">Unit</th>
            <th className="p-2 border">Status</th>
            {onSelesai && <th className="p-2 border">Aksi</th>}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-3">
                Tidak ada data
              </td>
            </tr>
          ) : (
            data.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="p-2 border">{p.nama}</td>
                <td className="p-2 border">{p.diagnosa}</td>
                <td className="p-2 border">{p.unit}</td>
                <td className="p-2 border">{p.status}</td>

                {onSelesai && (
                  <td className="p-2 border">
                    {p.status === "DIRAWAT" && (
                      <button
                        onClick={() => onSelesai(p.id)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Selesai
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
