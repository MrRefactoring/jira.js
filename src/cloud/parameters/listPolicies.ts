import { z } from 'zod';

/** @experimental */
export const ListPoliciesSchema = z.object({
  /** Legacy 0-based offset (default 0); only 0 is accepted in cursor mode */
  startAt: z.number().optional(),
  /** The maximum number of items to return per page (default 50; cursor max 50) */
  maxResults: z.number().optional(),
  /** Opaque cursor returned by the previous page, absent for the first page */
  cursor: z.string().optional(),
});

/** @experimental */
export type ListPolicies = z.input<typeof ListPoliciesSchema>;
