import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusRemoteAppSchema = apiObject({
  name: z.string().optional(),
  url: z.string().optional(),
  baseUrl: z.string().optional(),
  iconUrl: z.string().optional(),
  iconClass: z.string().optional(),
  applicationType: z.string().optional(),
  applicationLinkId: z.string().optional(),
});

/** @experimental */
export type DevelopmentStatusRemoteApp = z.infer<typeof DevelopmentStatusRemoteAppSchema>;
