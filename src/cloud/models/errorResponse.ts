import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ErrorResponseSchema = apiObject({
  errorMessages: z.array(z.string()).optional(),
  errors: z.record(z.string(), z.string()).optional(),
});

/** @experimental */
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
