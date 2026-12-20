import { z } from 'zod';

/** @experimental */
export const AssociateProjectsToFieldAssociationSchemesSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type AssociateProjectsToFieldAssociationSchemes = z.input<
  typeof AssociateProjectsToFieldAssociationSchemesSchema
>;
