import { z } from 'zod';

/** @experimental */
export const CancelTaskSchema = z.object({
  /** The ID of the task. */
  taskId: z.string(),
});

/** @experimental */
export type CancelTask = z.input<typeof CancelTaskSchema>;
