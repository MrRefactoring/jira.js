import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const PermissionSchemeAttributeSchema = apiObject({
  key: z.string().optional(),
  value: z.string().optional(),
});

/** @experimental */
export type PermissionSchemeAttribute = z.infer<typeof PermissionSchemeAttributeSchema>;
