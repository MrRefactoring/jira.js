import { z } from 'zod';

/** @experimental */
export const GetTerminologyEntrySchema = z.object({
  /** A numeric StatusCategory id or a status category key */
  originalName: z.string(),
});

/** @experimental */
export type GetTerminologyEntry = z.input<typeof GetTerminologyEntrySchema>;
