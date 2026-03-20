import { z } from 'zod';
import { StatusKepegawaian } from '@prisma/client';

export const pekerjaanCreateSchema = z.object({
  idPegawai: z.string().uuid({ message: "Invalid ID Pegawai format" }),
  mulaiKerja: z.string().datetime({ message: "Invalid Date format for mulaiKerja" }).optional(),
  statusKepegawaian: z.nativeEnum(StatusKepegawaian),
  jenisSdmkId: z.string().uuid().optional().nullable(),
  jabatanId: z.string().uuid().optional().nullable(),
  unitKerjaId: z.string().uuid().optional().nullable(),
  berhentiKerja: z.boolean().optional().nullable(),
  alasanBerhentiKerja: z.string().optional().nullable()
});

export const pekerjaanUpdateSchema = z.object({
  idPegawai: z.string().uuid({ message: "Invalid ID Pegawai format" }).optional(),
  mulaiKerja: z.string().datetime({ message: "Invalid Date format for mulaiKerja" }).optional(),
  statusKepegawaian: z.nativeEnum(StatusKepegawaian).optional(),
  jenisSdmkId: z.string().uuid().optional().nullable(),
  jabatanId: z.string().uuid().optional().nullable(),
  unitKerjaId: z.string().uuid().optional().nullable(),
  berhentiKerja: z.boolean().optional().nullable(),
  alasanBerhentiKerja: z.string().optional().nullable()
});
