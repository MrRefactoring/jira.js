import type { z } from 'zod';
import { apiObject } from '#/core';
import { EventQuerySchema } from './eventQuery';

export const EventQueryEnvelopeSchema = apiObject({
  data: EventQuerySchema,
});

export type EventQueryEnvelope = z.infer<typeof EventQueryEnvelopeSchema>;
