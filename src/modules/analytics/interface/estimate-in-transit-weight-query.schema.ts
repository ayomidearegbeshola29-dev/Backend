import { z } from 'zod';

const MAX_LEDGER_SEQ = Number.MAX_SAFE_INTEGER;

export const estimateInTransitWeightQuerySchema = z.object({
  fromLedger: z.coerce.number().int().nonnegative().max(MAX_LEDGER_SEQ),
  toLedger: z
    .coerce.number().int().nonnegative().max(MAX_LEDGER_SEQ)
    .refine((query) => query.fromLedger <= query.toLedger, {
      message: 'fromLedger must be less than or equal to toLedger',
      path: ['fromLedger'],
    }),
  category: z.string().optional(),
});
