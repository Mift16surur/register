import { z } from 'zod';

export const diklatCreateSchema = z.object({
  idPegawai: z.string().uuid('Format ID Pegawai tidak valid'),
  namaPelatihan: z.string().min(1, 'Nama Pelatihan wajib diisi'),
  tempatPelatihan: z.string().optional(),
  tanggalAwalPelatihan: z.string().refine((val: string) => !isNaN(Date.parse(val)), 'Format tanggal awal pelatihan tidak valid').optional(),
  tanggalAkhirPelatihan: z.string().refine((val: string) => !isNaN(Date.parse(val)), 'Format tanggal akhir pelatihan tidak valid').optional(),
  penyelenggaraPelatihan: z.string().optional(),
  fileSertifikat: z.string().optional()
});

export const diklatUpdateSchema = diklatCreateSchema.partial();
