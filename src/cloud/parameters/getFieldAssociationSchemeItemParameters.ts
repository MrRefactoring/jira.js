import { z } from 'zod';

/** @experimental */
export const GetFieldAssociationSchemeItemParametersSchema = z.object({
  /** The ID of the field association scheme to retrieve parameters for */
  id: z.number(),
  /** The ID of the field */
  fieldId: z.string(),
});

/** @experimental */
export type GetFieldAssociationSchemeItemParameters = z.input<typeof GetFieldAssociationSchemeItemParametersSchema>;
