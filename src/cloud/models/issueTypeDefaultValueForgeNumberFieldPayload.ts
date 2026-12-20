import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Default value for a Forge number custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeNumberFieldPayloadSchema = apiObject({
  /** The default floating-point number. */
  number: z.number(),
  type: z.enum(['forge.number']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeNumberFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeNumberFieldPayloadSchema
>;
