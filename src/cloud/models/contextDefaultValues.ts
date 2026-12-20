import { z } from 'zod';
import { apiObject } from '#/core';
import { IssueTypeDefaultValueSchema } from './issueTypeDefaultValue';

/**
 * Default values grouped by custom field context.
 *
 * @experimental
 */
export const ContextDefaultValuesSchema = apiObject({
  /** The ID of the context. */
  contextId: z.number(),
  /**
   * The base default and explicitly stored issue-type overrides for this context. Inherited defaults are not
   * duplicated.
   */
  defaultValues: z.array(IssueTypeDefaultValueSchema).optional(),
});

/** @experimental */
export type ContextDefaultValues = z.infer<typeof ContextDefaultValuesSchema>;
