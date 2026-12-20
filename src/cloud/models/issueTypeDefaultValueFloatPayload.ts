import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Default value for a float (number) custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueFloatPayloadSchema = apiObject({
  /** The default floating-point number. */
  number: z.number(),
  type: z.enum(['float']),
});

/** @experimental */
export type IssueTypeDefaultValueFloatPayload = z.infer<typeof IssueTypeDefaultValueFloatPayloadSchema>;
