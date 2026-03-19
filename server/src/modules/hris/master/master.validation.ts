import { z } from 'zod';

export const masterCreateSchema = z.object({
  desc: z.string().min(1, 'Atribut desc diperlukan'),
});

export const masterUpdateSchema = z.object({
  desc: z.string().min(1, 'Atribut desc diperlukan'),
});
