import type { z } from 'zod';
import { apiObject } from '#/core';
import { EventQueryFiltersSchema } from './eventQueryFilters';

export const EventQueryCreateRequestSchema = apiObject({
  filters: EventQueryFiltersSchema,
});

export type EventQueryCreateRequest = z.infer<typeof EventQueryCreateRequestSchema>;
