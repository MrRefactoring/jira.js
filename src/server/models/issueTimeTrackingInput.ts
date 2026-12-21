import { z } from 'zod';
import { apiObject } from '#/core';

export const IssueTimeTrackingInputSchema = apiObject({
  originalEstimate: z.string().optional(),
  remainingEstimate: z.string().optional(),
});

export type IssueTimeTrackingInput = z.infer<typeof IssueTimeTrackingInputSchema>;
