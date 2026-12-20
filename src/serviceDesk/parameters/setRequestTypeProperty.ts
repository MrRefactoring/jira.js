import { z } from 'zod';

/** @experimental */
export const SetRequestTypePropertySchema = z.object({
  /**
   * The ID of the service desk which contains the request type. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
  /** The ID of the request type on which the property will be set. */
  requestTypeId: z.number(),
  /** The key of the request type property. The maximum length of the key is 255 bytes. */
  propertyKey: z.string(),
});

/** @experimental */
export type SetRequestTypeProperty = z.input<typeof SetRequestTypePropertySchema>;
