import { z } from 'zod';

 export const SortInputSchema = z.object({
  width: z.number().nonnegative().min(1),
  height: z.number().nonnegative().min(1),
  length: z.number().nonnegative().min(1),
  mass: z.number().nonnegative().min(1),
});

export type SortInput = z.infer<typeof SortInputSchema>;