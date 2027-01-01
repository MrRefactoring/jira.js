import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

export const PublicApiErrorSchema = apiObject({
  errorCode: openEnum([
    'INVALID_PARAMETER',
    'UNAUTHORIZED',
    'FORBIDDEN',
    'NOT_FOUND',
    'QUERY_STATE_CONFLICT',
    'QUERY_RESULTS_EXPIRED',
    'TOO_MANY_REQUESTS',
    'INTERNAL_ERROR',
  ]),
  message: z.string(),
  timestamp: z.coerce.date(),
});

export type PublicApiError = z.infer<typeof PublicApiErrorSchema>;
