import { z } from 'zod';
import { apiObject } from '#/core';
import { StatusMigrationSchema } from './statusMigration';
import { WorkflowLayoutSchema } from './workflowLayout';
import { StatusMappingDTOSchema } from './statusMappingDTO';
import { StatusLayoutUpdateSchema } from './statusLayoutUpdate';
import { TransitionUpdateDTOSchema } from './transitionUpdateDTO';
import { DocumentVersionSchema } from './documentVersion';

/** The details of the workflows to update. */
export const WorkflowUpdateSchema = apiObject({
  /**
   * A description of the changes made by this update, shown against the new version in the workflow's history. It can't
   * contain control characters, and a blank value is treated as not provided.
   */
  changeSummary: z.string().max(2048, 'changeSummary must be at most 2048 characters').nullish(),
  /** The mapping of old to new status ID. */
  defaultStatusMappings: z.array(StatusMigrationSchema).optional(),
  /** The new description for this workflow. */
  description: z.string().optional(),
  /** The ID of this workflow. */
  id: z.string(),
  loopedTransitionContainerLayout: WorkflowLayoutSchema.optional(),
  startPointLayout: WorkflowLayoutSchema.optional(),
  /** The mapping of old to new status ID for a specific project and issue type. */
  statusMappings: z.array(StatusMappingDTOSchema).optional(),
  /** The statuses associated with this workflow. */
  statuses: z.array(StatusLayoutUpdateSchema),
  /** The transitions of this workflow. */
  transitions: z.array(TransitionUpdateDTOSchema),
  version: DocumentVersionSchema,
});

export type WorkflowUpdate = z.infer<typeof WorkflowUpdateSchema>;
