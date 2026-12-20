import { z } from 'zod';
import { apiObject } from '#/core';
import { WorkflowChangeSummarySchema } from './workflowChangeSummary';

/** A single entry in the WorkflowHistoryPage. */
export const WorkflowHistoryItemDTOSchema = apiObject({
  changeSummary: WorkflowChangeSummarySchema.optional(),
  /** Whether the version is an intermediate workflow state, sometimes created during workflow updates. */
  isIntermediate: z.boolean().optional(),
  workflowId: z.string().optional(),
  workflowVersion: z.number().optional(),
  /** The timestamp when this workflow version was created. */
  writtenAt: z.string().optional(),
});

export type WorkflowHistoryItemDTO = z.infer<typeof WorkflowHistoryItemDTOSchema>;
