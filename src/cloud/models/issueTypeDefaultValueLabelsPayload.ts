import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Default value for a labels custom field.
 *
 * @experimental
 */
export const IssueTypeDefaultValueLabelsPayloadSchema = apiObject({
  /** The default labels value. */
  labels: z.array(z.string()),
  type: z.enum(['labels']),
});

/** @experimental */
export type IssueTypeDefaultValueLabelsPayload = z.infer<typeof IssueTypeDefaultValueLabelsPayloadSchema>;
