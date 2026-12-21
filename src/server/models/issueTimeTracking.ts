import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueTimeTrackingSchema = apiObject({
  originalEstimate: z.string().optional(),
  remainingEstimate: z.string().optional(),
  timeSpent: z.string().optional(),
  timeSpentSeconds: z.number().optional(),
  originalEstimateSeconds: z.number().optional(),
  remainingEstimateSeconds: z.number().optional(),
});

export type IssueTimeTracking = z.infer<typeof IssueTimeTrackingSchema>;
