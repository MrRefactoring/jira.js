import { z } from 'zod';
import { AssociateSecuritySchemeWithProjectDetailsSchema } from '../models';

/** @experimental */
export const AssignSecuritySchemeToProjectSchema = z.object(AssociateSecuritySchemeWithProjectDetailsSchema.shape);

/** @experimental */
export type AssignSecuritySchemeToProject = z.input<typeof AssignSecuritySchemeToProjectSchema>;
