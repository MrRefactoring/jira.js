import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const DevelopmentStatusOverallSchema = apiObject({
  count: z.number().optional(),
  lastUpdated: z.string().nullish(),
  state: z.string().optional(),
  stateCount: z.number().optional(),
  details: apiObject({
    openCount: z.number().optional(),
    mergedCount: z.number().optional(),
    declinedCount: z.number().optional(),
  }).optional(),
  failedBuildCount: z.number().optional(),
  successfulBuildCount: z.number().optional(),
  unknownBuildCount: z.number().optional(),
  successfulCount: z.number().optional(),
  showProjects: z.boolean().optional(),
  topEnvironments: z.array(z.unknown()).optional(),
  dueDate: z.string().optional(),
  overDue: z.boolean().optional(),
});

/** @experimental */
export type DevelopmentStatusOverall = z.infer<typeof DevelopmentStatusOverallSchema>;
