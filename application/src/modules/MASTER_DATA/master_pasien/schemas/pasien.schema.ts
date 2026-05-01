import { z } from "zod";

export const patientSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi"),
  jenis_kelamin: z.enum(["L", "P"]),
  tanggal_lahir: z.string(),
  no_hp: z.string().optional(),
});
