// tabs/input-rencana-operasi/schema.ts
import { z } from "zod";

export const schemaRencanaOperasi = z.object({
  namaPasien: z.string().min(1),
  diagnosa: z.string().min(1),
  dpjp: z.string().min(1),
});
