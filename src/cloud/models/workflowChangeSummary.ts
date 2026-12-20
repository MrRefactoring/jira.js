import { z } from 'zod';
import { apiObject } from '#/core';

/** A description of the changes that a workflow update made, provided by a user. */
export const WorkflowChangeSummarySchema = apiObject({
  /** The workflow version that the update was made from. */
  fromVersion: z.number().optional(),
  /** The description of the changes. */
  summary: z.string().optional(),
  /** The timestamp when the description was last written. */
  writtenAt: z.string().optional(),
});

export type WorkflowChangeSummary = z.infer<typeof WorkflowChangeSummarySchema>;
