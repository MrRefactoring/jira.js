import type { z } from 'zod';
import { apiObject } from '#/core';
import { UnitSchema } from './unit';
import { LinkSelfModelSchema } from './linkSelfModel';

export const UnitResponseSchema = apiObject({
  data: UnitSchema,
  links: LinkSelfModelSchema,
});

export type UnitResponse = z.infer<typeof UnitResponseSchema>;
