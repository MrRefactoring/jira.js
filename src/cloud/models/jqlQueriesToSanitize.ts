import { z } from 'zod';
import { apiObject } from '#/core';
import { JqlQueryToSanitizeSchema } from './jqlQueryToSanitize';

/**
 * The list of JQL queries to sanitize for the given account IDs.
 *
 * @experimental
 */
export const JqlQueriesToSanitizeSchema = apiObject({
  /** The list of JQL queries to sanitize. Must contain unique values. Maximum of 20 queries. */
  queries: z.array(JqlQueryToSanitizeSchema),
});

/** @experimental */
export type JqlQueriesToSanitize = z.infer<typeof JqlQueriesToSanitizeSchema>;
