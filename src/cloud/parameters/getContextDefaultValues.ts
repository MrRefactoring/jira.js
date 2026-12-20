import { z } from 'zod';

/** @experimental */
export const GetContextDefaultValuesSchema = z.object({
  /** The ID of the custom field, for example `customfield\_10000`. */
  fieldId: z.string(),
  /**
   * The IDs of the contexts to return default values for. If omitted, default values for every context the custom field
   * has are returned.
   */
  contextId: z.array(z.number()).optional(),
  /**
   * The IDs of the issue types whose stored overrides are returned. If omitted, all stored overrides are returned. Each
   * returned context includes its base default regardless of this filter.
   */
  issueTypeId: z.array(z.string()).optional(),
  /** The index of the first item to return in a page of results (page offset). */
  startAt: z.number().optional(),
  /** The maximum number of items to return per page. */
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetContextDefaultValues = z.input<typeof GetContextDefaultValuesSchema>;
