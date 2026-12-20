import { z } from 'zod';
import { apiObject } from '#/core';
import { UserSchema } from './user';

/** Representing a history event */
export const ObjectHistorySchema = apiObject({
  /** Who performed the operation */
  actor: UserSchema,
  id: z.string(),
  /** The name of the affected attribute */
  affectedAttribute: z.string().optional(),
  oldValue: z.string().optional(),
  newValue: z.string().optional(),
  type: z.number(),
  created: z.coerce.date(),
  objectId: z.string(),
  /**
   * The cloud ID of the site recorded as the source of a JSM automation change on a units-enabled tenant. Omitted for
   * non-units tenants and history entries without recorded source-site information.
   */
  sourceCloudId: z.string().optional(),
  /**
   * The URL resolved for sourceCloudId. Omitted when sourceCloudId is absent or the source site URL cannot be resolved.
   * This property can be absent even when sourceCloudId is present.
   */
  sourceCloudUrl: z.string().optional(),
});

export type ObjectHistory = z.infer<typeof ObjectHistorySchema>;
