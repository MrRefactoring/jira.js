import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const GetExclusionRulesResponseSchema = apiObject({
  /** The IDs of the issues excluded from the plan. */
  issueIds: z.array(z.number()).optional(),
  /** The IDs of the issue types excluded from the plan. */
  issueTypeIds: z.array(z.number()).optional(),
  /** Issues completed this number of days ago are excluded from the plan. */
  numberOfDaysToShowCompletedIssues: z.number(),
  /** The IDs of the releases excluded from the plan. */
  releaseIds: z.array(z.number()).optional(),
  /** The IDs of the work status categories excluded from the plan. */
  workStatusCategoryIds: z.array(z.number()).optional(),
  /** The IDs of the work statuses excluded from the plan. */
  workStatusIds: z.array(z.number()).optional(),
});

/** @experimental */
export type GetExclusionRulesResponse = z.infer<typeof GetExclusionRulesResponseSchema>;
