import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { requiredInResponse } from '#/core/compatibility';
import { GetCrossProjectReleaseResponseSchema } from './getCrossProjectReleaseResponse';
import { GetCustomFieldResponseSchema } from './getCustomFieldResponse';
import { GetExclusionRulesResponseSchema } from './getExclusionRulesResponse';
import { GetIssueSourceResponseSchema } from './getIssueSourceResponse';
import { GetPermissionResponseSchema } from './getPermissionResponse';
import { GetSchedulingResponseSchema } from './getSchedulingResponse';

/** @experimental */
export const GetPlanResponseSchema = apiObject({
  /** The cross-project releases included in the plan. */
  crossProjectReleases: z.array(GetCrossProjectReleaseResponseSchema).optional(),
  /** The custom fields for the plan. */
  customFields: z.array(GetCustomFieldResponseSchema).optional(),
  exclusionRules: GetExclusionRulesResponseSchema.optional(),
  /** The plan ID. */
  id: z.number(),
  /** The issue sources included in the plan. */
  issueSources: z.array(GetIssueSourceResponseSchema).optional(),
  /** The date when the plan was last saved in UTC. */
  lastSaved: z.string().optional(),
  /** The account ID of the plan lead. */
  leadAccountId: z.string().optional(),
  /** The plan name. */
  name: z.string().optional(),
  /** The permissions for the plan. */
  permissions: z.array(GetPermissionResponseSchema).optional(),
  scheduling: requiredInResponse(GetSchedulingResponseSchema),
  /** The plan status. This is "Active", "Trashed" or "Archived". */
  status: openEnum(['Active', 'Trashed', 'Archived']),
});

/** @experimental */
export type GetPlanResponse = z.infer<typeof GetPlanResponseSchema>;
