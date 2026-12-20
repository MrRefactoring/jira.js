import { z } from 'zod';

/** @experimental */
export const DeleteRequestTypePropertySchema = z.object({
  /**
   * The ID of the service desk which contains the request type. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
  /** The ID of the request type for which the property will be removed. */
  requestTypeId: z.number(),
  /** The key of the property to remove. */
  propertyKey: z.string(),
});

/** @experimental */
export type DeleteRequestTypeProperty = z.input<typeof DeleteRequestTypePropertySchema>;
