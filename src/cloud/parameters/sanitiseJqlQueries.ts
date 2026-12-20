import { z } from 'zod';
import { JqlQueriesToSanitizeSchema } from '../models';

/** @experimental */
export const SanitiseJqlQueriesSchema = z.object(JqlQueriesToSanitizeSchema.shape);

/** @experimental */
export type SanitiseJqlQueries = z.input<typeof SanitiseJqlQueriesSchema>;
