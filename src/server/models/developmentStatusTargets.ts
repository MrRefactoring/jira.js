import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusRemoteAppSchema } from './developmentStatusRemoteApp';

/** @experimental */
export const DevelopmentStatusTargetsSchema = apiObject({
  prompt: z.string().optional(),
  remoteApps: z.array(DevelopmentStatusRemoteAppSchema).optional(),
});

/** @experimental */
export type DevelopmentStatusTargets = z.infer<typeof DevelopmentStatusTargetsSchema>;
