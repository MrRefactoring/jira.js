import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Forge date custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeDateFieldPayloadSchema = apiObject({
  /** The default date in ISO format. Ignored if `useCurrent` is true. */
  date: z.string().optional(),
  type: z.enum(['forge.date']),
  /** Whether to use the current date. */
  useCurrent: z.boolean().optional(),
});

/** @experimental */
export type IssueTypeDefaultValueForgeDateFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeDateFieldPayloadSchema
>;
