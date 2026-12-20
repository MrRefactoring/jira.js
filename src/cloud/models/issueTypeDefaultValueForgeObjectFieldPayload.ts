import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * The default value for a Forge object custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueForgeObjectFieldPayloadSchema = apiObject({
  /** The default JSON object. */
  object: z.record(z.string(), z.any()).optional(),
  type: z.enum(['forge.object']),
});

/** @experimental */
export type IssueTypeDefaultValueForgeObjectFieldPayload = z.infer<
  typeof IssueTypeDefaultValueForgeObjectFieldPayloadSchema
>;
