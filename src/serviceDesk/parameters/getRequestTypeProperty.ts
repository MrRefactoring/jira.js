import { z } from 'zod';

/** @experimental */
export const GetRequestTypePropertySchema = z.object({
  /**
   * The ID of the service desk which contains the request type. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
  /** The ID of the request type from which the property will be retrieved. */
  requestTypeId: z.number(),
  /** The key of the property to return. */
  propertyKey: z.string(),
});

/** @experimental */
export type GetRequestTypeProperty = z.input<typeof GetRequestTypePropertySchema>;
