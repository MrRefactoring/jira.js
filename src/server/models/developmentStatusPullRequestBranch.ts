import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusRepositorySchema } from './developmentStatusRepository';

/** @experimental */
export const DevelopmentStatusPullRequestBranchSchema = apiObject({
  branch: z.string().optional(),
  url: z.string().optional(),
  repository: DevelopmentStatusRepositorySchema.optional(),
});

/** @experimental */
export type DevelopmentStatusPullRequestBranch = z.infer<typeof DevelopmentStatusPullRequestBranchSchema>;
