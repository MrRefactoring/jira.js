import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const AgentSessionQuestionOptionSchema = apiObject({
  description: z.string().optional(),
  /** Native ask_question: zero-based option position encoded as a string. A2UI: the runtime's option ID. */
  id: z.string().optional(),
  label: z.string().optional(),
});

/** @experimental */
export type AgentSessionQuestionOption = z.infer<typeof AgentSessionQuestionOptionSchema>;
