import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { EventQueryResponseFiltersSchema } from './eventQueryResponseFilters';

export const EventQueryAttributesSchema = apiObject({
  status: openEnum(['QUEUED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED']),
  filters: EventQueryResponseFiltersSchema.optional(),
});

export type EventQueryAttributes = z.infer<typeof EventQueryAttributesSchema>;
