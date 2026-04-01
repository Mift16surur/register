import { z } from "zod";

export const pasienCreateSchema = z.object({
  noRM: z.string().optional().nullable(),
  namaPasien: z.string().optional().nullable(),
  nik: z.string().optional().nullable(),
  tanggalLahir: z.coerce.date().optional().nullable(),
  umur: z.coerce.number().int().optional().nullable(),
  jenisKelamin: z.string().optional().nullable(),
  provinsi: z.string().optional().nullable(),
  kota: z.string().optional().nullable(),
  kecamatan: z.string().optional().nullable(),
  kelurahan: z.string().optional().nullable(),
  alamatLengkap: z.string().optional().nullable(),
  jaminan: z.string().optional().nullable(),
  noAsuransi: z.string().optional().nullable(),
  status: z.coerce.number().int().optional().nullable(),
});

export const pasienUpdateSchema = pasienCreateSchema.partial();
