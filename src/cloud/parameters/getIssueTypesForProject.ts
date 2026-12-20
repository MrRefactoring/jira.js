import { z } from 'zod';

export const GetIssueTypesForProjectSchema = z.object({
  /** The ID of the project. */
  projectId: z.number(),
  /**
   * The level of the issue type to filter by. Use:
   *
   * - `-1` for Subtask.
   * - `0` for Base.
   * - `1` for Epic.
   */
  level: z.number().optional(),
});

export type GetIssueTypesForProject = z.input<typeof GetIssueTypesForProjectSchema>;
