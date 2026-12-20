import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default text for a Forge string custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeStringFieldPayloadSchema = apiObject({
  /** The default text. The maximum length is 254 characters. */
  text: z.string().optional(),
  type: z.enum(['forge.string']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeStringFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeStringFieldPayloadSchema
>;
