import { z } from 'zod';

/** @experimental */
export const GetProjectFieldsSchema = z.object({
  /** The index of the first item to return in a page of results (page offset). */
  startAt: z.number().optional(),
  /** The maximum number of items to return per page. */
  maxResults: z.number().optional(),
  /** The IDs of projects to return fields for. */
  projectId: z.array(z.number()),
  /** The IDs of work types (issue types) to return fields for. */
  workTypeId: z.array(z.number()),
  /** The IDs of fields to return. If not provided, all fields are returned. */
  fieldId: z.array(z.string()).optional(),
});

/** @experimental */
export type GetProjectFields = z.input<typeof GetProjectFieldsSchema>;
