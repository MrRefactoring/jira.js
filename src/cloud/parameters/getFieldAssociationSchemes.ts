import { z } from 'zod';

/** @experimental */
export const GetFieldAssociationSchemesSchema = z.object({
  /** (optional) List of project IDs to filter schemes by. If not provided, schemes from all projects are returned. */
  projectId: z.array(z.number()).optional(),
  /**
   * (optional) Text filter for scheme name or description matching (case-insensitive). If not provided, no text
   * filtering is applied.
   */
  query: z.string().optional(),
  /** Zero-based index of the first item to return (default: 0) */
  startAt: z.number().optional(),
  /** Maximum number of items to return per page (default: 50, max: 100) */
  maxResults: z.number().optional(),
});

/** @experimental */
export type GetFieldAssociationSchemes = z.input<typeof GetFieldAssociationSchemesSchema>;
