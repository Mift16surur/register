import { z } from 'zod';

export const dokterCreateSchema = z.object({
  nip: z.string().min(1, 'NIP is required'),
  idSpesialis: z.string().min(1, 'Spesialis is required'),
  status: z.string().optional(),
});

export const dokterUpdateSchema = dokterCreateSchema.partial();
