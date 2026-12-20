import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { IssueTypeDefaultValueUpdateSchema } from './issueTypeDefaultValueUpdate';

/**
 * Updates for one custom field context.
 *
 * @experimental
 */
export const ContextDefaultValueUpdateSchema = apiObject({
  /** The ID of the context. */
  contextId: z.number(),
  /** The default values to update. */
  defaultValues: z.array(IssueTypeDefaultValueUpdateSchema),
  /** How to handle omitted defaults. */
  mode: openEnum(['merge', 'replace']).optional(),
});

/** @experimental */
export type ContextDefaultValueUpdate = z.infer<typeof ContextDefaultValueUpdateSchema>;
