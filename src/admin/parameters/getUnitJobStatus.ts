import { z } from 'zod';

export const GetUnitJobStatusSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /** The ID of the job request */
  jobId: z.string(),
});

export type GetUnitJobStatus = z.input<typeof GetUnitJobStatusSchema>;
