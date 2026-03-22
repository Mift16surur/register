import { z } from 'zod';

export const kategoriSdmkCreateSchema = z.object({
  desc: z.string().min(1, 'Deskripsi wajib diisi'),
});

export const kategoriSdmkUpdateSchema = kategoriSdmkCreateSchema.partial();

export const rumpunSdmkCreateSchema = z.object({
  kategoriSdmkId: z.string().uuid('Format kategoriSdmkId tidak valid'),
  desc: z.string().min(1, 'Deskripsi wajib diisi'),
});

export const rumpunSdmkUpdateSchema = rumpunSdmkCreateSchema.partial();

export const subRumpunSdmkCreateSchema = z.object({
  rumpunSdmkId: z.string().uuid('Format rumpunSdmkId tidak valid'),
  desc: z.string().min(1, 'Deskripsi wajib diisi'),
});

export const subRumpunSdmkUpdateSchema = subRumpunSdmkCreateSchema.partial();

export const jenisSdmkCreateSchema = z.object({
  subRumpunSdmkId: z.string().uuid('Format subRumpunSdmkId tidak valid'),
  desc: z.string().min(1, 'Deskripsi wajib diisi'),
});

export const jenisSdmkUpdateSchema = jenisSdmkCreateSchema.partial();
