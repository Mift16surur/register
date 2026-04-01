// tabs/laporan/LaporanTable.tsx

export default function LaporanTable({ data }: any) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Tindakan</th>
        </tr>
      </thead>
      <tbody>
        {data.map((d: any) => (
          <tr key={d.id}>
            <td>{d.namaPasien}</td>
            <td>{d.rencanaTindakan}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
