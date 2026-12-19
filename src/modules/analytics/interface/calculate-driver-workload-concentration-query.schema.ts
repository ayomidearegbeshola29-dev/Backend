import { z } from 'zod';

const DEFAULT_TOP_K = 10;
const MAX_TOP_K = 50;

export const calculateDriverWorkloadConcentrationQuerySchema = z.object({
  fromLedger: z.coerce.number().int().nonnegative(),
  toLedger: z
    .coerce.number().int().nonnegative()
    .refine((query) => query.fromLedger <= query.toLedger, {
      message: 'fromLedger must be less than or equal to toLedger',
      path: ['fromLedger'],
    }),
  topK: z.number().int().default(DEFAULT_TOP_K).min(1).max(MAX_TOP_K),
});
