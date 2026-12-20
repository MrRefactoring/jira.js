import { z } from 'zod';
import { apiObject } from '#/core';
import { UnitSchema } from './unit';
import { LinkPageModelSchema } from './linkPageModel';

export const UnitPageSchema = apiObject({
  data: apiObject({
    /** A list of units in the organization. */
    units: z.array(UnitSchema),
  }),
  links: LinkPageModelSchema,
});

export type UnitPage = z.infer<typeof UnitPageSchema>;
