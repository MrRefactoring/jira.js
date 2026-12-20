import { z } from 'zod';

/** @experimental */
export const RemoveFieldsAssociatedWithSchemesSchema = z.object({
  body: z.record(z.string(), z.any()),
});

/** @experimental */
export type RemoveFieldsAssociatedWithSchemes = z.input<typeof RemoveFieldsAssociatedWithSchemesSchema>;
