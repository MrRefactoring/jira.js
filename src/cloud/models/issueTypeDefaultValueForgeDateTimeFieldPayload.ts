import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Forge date time custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeDateTimeFieldPayloadSchema = apiObject({
  /** The default date-time in ISO format. Ignored if `useCurrent` is true. */
  dateTime: z.string().optional(),
  type: z.enum(['forge.datetime']),
  /** Whether to use the current date. */
  useCurrent: z.boolean().optional(),
});

/** @experimental */
export type IssueTypeDefaultValueForgeDateTimeFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeDateTimeFieldPayloadSchema
>;
