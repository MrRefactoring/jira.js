import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a Forge collection of strings custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeMultiStringFieldPayloadSchema = apiObject({
  type: z.enum(['forge.string.list']),
  /** List of string values. The maximum length for a value is 254 characters. */
  values: z.array(z.string()).optional(),
});

/** @experimental */
export type IssueTypeDefaultValueForgeMultiStringFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeMultiStringFieldPayloadSchema
>;
