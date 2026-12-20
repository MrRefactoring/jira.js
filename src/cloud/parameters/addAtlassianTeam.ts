import { z } from 'zod';
import { AddAtlassianTeamRequestSchema } from '../models';

/** @experimental */
export const AddAtlassianTeamSchema = z.object(AddAtlassianTeamRequestSchema.shape).extend({
  /** The ID of the plan. */
  planId: z.number(),
});

/** @experimental */
export type AddAtlassianTeam = z.input<typeof AddAtlassianTeamSchema>;
