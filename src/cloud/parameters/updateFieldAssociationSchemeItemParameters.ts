import { z } from 'zod';

/** @experimental */
export const UpdateFieldAssociationSchemeItemParametersSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type UpdateFieldAssociationSchemeItemParameters = z.input<
  typeof UpdateFieldAssociationSchemeItemParametersSchema
>;
