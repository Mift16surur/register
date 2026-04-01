// tabs/input-rencana-operasi/sections/DataPasienSection.tsx
export default function DataPasienSection({ form, setForm }: any) {
  const fields = [
    "namaPasien",
    "idKunjungan",
    "jaminan",
    "asalRuangan",
    "diagnosa",
    "dpjp",
  ];

  return (
    <div>
      <h3 className="font-bold mb-2">Data Pasien</h3>

      {fields.map((f) => (
        <input
          key={f}
          placeholder={f}
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, [f]: e.target.value })}
        />
      ))}
    </div>
  );
}
