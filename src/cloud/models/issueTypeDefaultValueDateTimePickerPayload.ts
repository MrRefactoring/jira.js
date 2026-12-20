import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a date time custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueDateTimePickerPayloadSchema = apiObject({
  /** The default date-time in ISO format. Ignored if `useCurrent` is true. */
  dateTime: z.string().optional(),
  type: z.enum(['datetimepicker']),
  /** Whether to use the current date. */
  useCurrent: z.boolean().optional(),
});

/** @experimental */
export type IssueTypeDefaultValueDateTimePickerPayload = z.infer<
  typeof IssueTypeDefaultValueDateTimePickerPayloadSchema
>;
