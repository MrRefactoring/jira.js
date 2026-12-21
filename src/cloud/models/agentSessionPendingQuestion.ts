import { z } from 'zod';
import { apiObject } from '#/core';
import { AgentSessionQuestionOptionSchema } from './agentSessionQuestionOption';

/** @experimental */
export const AgentSessionPendingQuestionSchema = apiObject({
  allowFreeText: z.boolean().optional(),
  /**
   * Whether the input declares multiple selection. Absent for native questions without a declared restriction; false
   * for the single-choice A2UI component.
   */
  allowMultiple: z.boolean().nullish(),
  /** Native ask_question: zero-based question position encoded as a string. A2UI: the runtime's question ID. */
  id: z.string().optional(),
  options: z.array(AgentSessionQuestionOptionSchema).optional(),
  prompt: z.string().optional(),
});

/** @experimental */
export type AgentSessionPendingQuestion = z.infer<typeof AgentSessionPendingQuestionSchema>;
