import { z } from 'zod';
import { apiObject } from '#/core';

/** Properties that identify a workflow. */
export const WorkflowIdSchema = apiObject({
  /** The name of the workflow. */
  name: z.string(),
});

export type WorkflowId = z.infer<typeof WorkflowIdSchema>;
