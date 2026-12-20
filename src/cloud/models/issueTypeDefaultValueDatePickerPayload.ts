import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Date custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueDatePickerPayloadSchema = apiObject({
  /** The default date in ISO format. Ignored if `useCurrent` is true. */
  date: z.string().optional(),
  type: z.enum(['datepicker']),
  /** Whether to use the current date. */
  useCurrent: z.boolean().optional(),
});

/** @experimental */
export type IssueTypeDefaultValueDatePickerPayload = z.infer<typeof IssueTypeDefaultValueDatePickerPayloadSchema>;
