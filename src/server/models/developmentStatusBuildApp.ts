import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusBuildAppSchema = apiObject({
  name: z.string().optional(),
  id: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusBuildApp = z.infer<typeof DevelopmentStatusBuildAppSchema>;
