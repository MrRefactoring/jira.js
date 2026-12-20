import { z } from 'zod';
import { SuggestedMappingsRequestSchema } from '../models';

export const GetSuggestedPrioritiesForMappingsSchema = z.object(SuggestedMappingsRequestSchema.shape);

export type GetSuggestedPrioritiesForMappings = z.input<typeof GetSuggestedPrioritiesForMappingsSchema>;
