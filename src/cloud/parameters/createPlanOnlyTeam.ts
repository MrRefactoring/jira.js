import { z } from 'zod';
import { CreatePlanOnlyTeamRequestSchema } from '../models';

/** @experimental */
export const CreatePlanOnlyTeamSchema = z.object(CreatePlanOnlyTeamRequestSchema.shape).extend({
  /** The ID of the plan. */
  planId: z.number(),
});

/** @experimental */
export type CreatePlanOnlyTeam = z.input<typeof CreatePlanOnlyTeamSchema>;
