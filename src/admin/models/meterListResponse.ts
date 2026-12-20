import { z } from 'zod';
import { apiObject } from '#/core';
import { MeterResourceSchema } from './meterResource';
import { MeterCatalogLinksSchema } from './meterCatalogLinks';

export const MeterListResponseSchema = apiObject({
  data: z.array(MeterResourceSchema),
  links: MeterCatalogLinksSchema,
});

export type MeterListResponse = z.infer<typeof MeterListResponseSchema>;
