import { z } from 'zod';
import { TerminologyRequestSchema } from '../models';

/** @experimental */
export const SetTerminologyEntriesSchema = z.object(TerminologyRequestSchema.shape);

/** @experimental */
export type SetTerminologyEntries = z.input<typeof SetTerminologyEntriesSchema>;
