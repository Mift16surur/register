import { z } from 'zod';

export const pendidikanCreateSchema = z.object({
  idPegawai: z.string().uuid('Format ID Pegawai tidak valid'),
  namaSekolah: z.string().min(1, 'Nama Institusi/Sekolah wajib diisi'),
  jenjangPendidikanId: z.string().uuid('Format ID Jenjang Pendidikan tidak valid'),
  programStudi: z.string().optional(),
  akreditasi: z.string().optional(),
  noIjazah: z.string().optional(),
  tanggalKelulusan: z.string().refine((val: string) => !isNaN(Date.parse(val)), 'Format tanggal kelulusan tidak valid').optional(),
  fileIjazah: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE'])
});

export const pendidikanUpdateSchema = pendidikanCreateSchema.partial();
