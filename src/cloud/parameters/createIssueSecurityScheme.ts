import { z } from 'zod';
import { CreateIssueSecuritySchemeDetailsSchema } from '../models';

/** @experimental */
export const CreateIssueSecuritySchemeSchema = z.object(CreateIssueSecuritySchemeDetailsSchema.shape);

/** @experimental */
export type CreateIssueSecurityScheme = z.input<typeof CreateIssueSecuritySchemeSchema>;
