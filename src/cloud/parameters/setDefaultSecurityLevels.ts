import { z } from 'zod';
import { SetDefaultLevelsRequestSchema } from '../models';

/** @experimental */
export const SetDefaultSecurityLevelsSchema = z.object(SetDefaultLevelsRequestSchema.shape);

/** @experimental */
export type SetDefaultSecurityLevels = z.input<typeof SetDefaultSecurityLevelsSchema>;
