// components/forms/FormInformasiTindakan.tsx
export default function FormInformasiTindakan({ form, setForm }: any) {
  return (
    <div>
      <h3 className="font-bold mb-2">Informasi Tindakan</h3>

      {[
        "rencanaTindakan",
        "waktuPuasa",
        "lamaPuasa",
        "operator",
        "jenisTindakan",
        "waktuOperasi",
        "konsulOperator",
        "konsulAnestesi",
        "keterangan",
      ].map((field) => (
        <input
          key={field}
          placeholder={field}
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
        />
      ))}
    </div>
  );
}
