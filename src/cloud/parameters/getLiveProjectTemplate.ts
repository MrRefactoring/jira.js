import { z } from 'zod';

/** @experimental */
export const GetLiveProjectTemplateSchema = z.object({
  /** Optional - The project key linked to the custom template to retrieve */
  projectId: z.string().optional(),
  /** Optional - The key of the custom template to retrieve */
  templateKey: z.string().optional(),
});

/** @experimental */
export type GetLiveProjectTemplate = z.input<typeof GetLiveProjectTemplateSchema>;
