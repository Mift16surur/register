// components/ui/FilterRanap.tsx

"use client";

import { useState } from "react";

export default function FilterRanap({
  onChange,
}: {
  onChange: (value: string) => void;
}) {
  const [value, setValue] = useState("");

  const handleChange = (val: string) => {
    setValue(val);
    onChange(val);
  };

  return (
    <div className="mb-3">
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Cari nama / diagnosa / unit..."
        className="border p-2 w-full rounded"
      />
    </div>
  );
}
