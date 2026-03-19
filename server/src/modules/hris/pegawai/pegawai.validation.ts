import { z } from 'zod';

export const pegawaiCreateSchema = z.object({
  nik: z.string().min(16, 'NIK harus minimum 16 digit'),
  namaLengkap: z.string().min(1, 'Nama Lengkap wajib diisi'),
  tempatLahirId: z.string().optional(),
  tanggalLahir: z.string().refine((val: string) => !isNaN(Date.parse(val)), 'Format tanggal lahir tidak valid'),
  jenisKelamin: z.enum(['LAKI_LAKI', 'PEREMPUAN']),
  agamaId: z.string().optional(),
  fileKTP: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']),
  nip: z.string().optional(),
  npk: z.string().optional(),
  idBiometric: z.string().optional(),
});

export const pegawaiUpdateSchema = pegawaiCreateSchema.partial();
