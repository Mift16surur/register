// components/forms/FormRencanaTindakan.tsx

"use client";

import { useState } from "react";
import { useRencanaOperasi } from "../../hooks/useRencanaOperasi";
import { v4 as uuidv4 } from "uuid";

export default function FormRencanaTindakan() {
  const { create } = useRencanaOperasi();

  const [form, setForm] = useState({
    namaPasien: "",
    diagnosa: "",
    dpjp: "",
    rencanaTindakan: "",
    waktuOperasi: "",
  });

  const handleSubmit = async () => {
    await create({
      id: uuidv4(),
      ...form,
      status: "RENCANA",
    });

    alert("Berhasil disimpan");
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-2">Rencana Operasi</h2>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key}
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ))}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2"
      >
        Simpan
      </button>
    </div>
  );
}
