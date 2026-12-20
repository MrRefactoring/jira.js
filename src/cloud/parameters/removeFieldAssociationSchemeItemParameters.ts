import { z } from 'zod';

/** @experimental */
export const RemoveFieldAssociationSchemeItemParametersSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type RemoveFieldAssociationSchemeItemParameters = z.input<
  typeof RemoveFieldAssociationSchemeItemParametersSchema
>;
