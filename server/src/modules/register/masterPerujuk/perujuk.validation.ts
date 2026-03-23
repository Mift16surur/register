import { z } from "zod";

export const perujukCreateSchema = z.object({
  nama: z.string().optional().nullable(),
  alamat: z.string().optional().nullable(),
  noTelp: z.string().optional().nullable(),
  kecamatan: z.string().optional().nullable(),
  kota: z.string().optional().nullable(),
  provinsi: z.string().optional().nullable(),
  longitude: z.string().optional().nullable(),
  latitude: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
});

export const perujukUpdateSchema = perujukCreateSchema.partial();
