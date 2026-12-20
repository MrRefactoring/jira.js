import { z } from 'zod';
import { AgentSessionSearchRequestSchema } from '../models';

/** @experimental */
export const SearchAgentSessionsSchema = z.object(AgentSessionSearchRequestSchema.shape);

/** @experimental */
export type SearchAgentSessions = z.input<typeof SearchAgentSessionsSchema>;
