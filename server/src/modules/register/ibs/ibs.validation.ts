import { z } from 'zod';

export const tindakanIbsSchema = z.object({
  tindakan: z.string().min(1, 'Tindakan is required'),
  puasa: z.string().min(1, 'Puasa time is required'),
  idOperator: z.string().min(1, 'ID Operator is required'),
  jenisTindakan: z.enum(['Baru', 'Revisi']),
  waktuOperasi: z.string().min(1, 'Waktu Operasi is required'),
  konsulOperator: z.enum(['ACC', 'Tidak_ACC', 'Tunda', 'Belum_konsul', 'Konsul_belum_dijawab']),
  konsulAnestesi: z.enum(['ACC', 'Tidak_ACC', 'Tunda', 'Belum_konsul', 'Konsul_belum_dijawab', 'Local', 'Non_GA']),
  keterangan: z.string().optional().default(''),
});

export const ibsCreateSchema = z.object({
  noRm: z.string().min(1, 'No RM is required'),
  idKunjungan: z.string().min(1, 'ID Kunjungan is required'),
  idJaminan: z.string().min(1, 'ID Jaminan is required'),
  idRuangAsal: z.string().min(1, 'ID Ruang Asal is required'),
  diagnosa: z.string().min(1, 'Diagnosa is required'),
  idDokter: z.string().min(1, 'ID Dokter is required'),
  statusOp: z.enum(['Rencana_Operasi', 'Transit', 'Proses_Operasi', 'Tunda', 'Recovery', 'Batal', 'Selesai']).optional().default('Rencana_Operasi'),
  tindakanIbs: z.array(tindakanIbsSchema).optional(),
  status: z.number().optional().default(1),
});

export const ibsUpdateSchema = ibsCreateSchema.partial();

export const ibsUpdateStatusSchema = z.object({
  statusOp: z.enum(['Rencana_Operasi', 'Transit', 'Proses_Operasi', 'Tunda', 'Recovery', 'Batal', 'Selesai']),
});
