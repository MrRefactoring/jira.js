import { z } from 'zod';

/**
 * One item per input row, in request order. `SUCCESS` includes `result`; `FAILURE` includes `error`. Only one is
 * present.
 */
export const UbpSetLimitResultSchema = z.union([z.unknown(), z.unknown()]);

export type UbpSetLimitResult = z.infer<typeof UbpSetLimitResultSchema>;
