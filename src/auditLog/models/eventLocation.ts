import { z } from 'zod';
import { apiObject } from '#/core';

export const EventLocationSchema = apiObject({
  ip: z.string(),
  countryName: z.string().nullish(),
  regionName: z.string().nullish(),
  city: z.string().nullish(),
});

export type EventLocation = z.infer<typeof EventLocationSchema>;
