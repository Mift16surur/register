import { z } from "zod";

export const rujukanCreateSchema = z.object({
  idKunjungan: z.string().optional().nullable(),
  instalasiPerujuk: z.string().optional().nullable(),
  namaPasien: z.string().optional().nullable(),
  riwayatTerapi: z.string().optional().nullable(),
  kondisiPasien: z.string().optional().nullable(),
  petugasPerujuk: z.string().optional().nullable(),
  noHp: z.string().optional().nullable(),
  ratting: z.number().optional().nullable(),
  ulasan: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
});

export const rujukanUpdateSchema = rujukanCreateSchema.partial();
