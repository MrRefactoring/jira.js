import { z } from 'zod';

/** @experimental */
export const UpdateFieldsAssociatedWithSchemesSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type UpdateFieldsAssociatedWithSchemes = z.input<typeof UpdateFieldsAssociatedWithSchemesSchema>;
