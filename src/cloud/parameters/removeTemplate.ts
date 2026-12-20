import { z } from 'zod';

/** @experimental */
export const RemoveTemplateSchema = z.object({
  /** The key of the custom template to remove */
  templateKey: z.string(),
});

/** @experimental */
export type RemoveTemplate = z.input<typeof RemoveTemplateSchema>;
