import { z } from 'zod';

/** @experimental */
export const GetRequestTypePropertyKeysSchema = z.object({
  /** The ID of the request type for which keys will be retrieved. */
  requestTypeId: z.number(),
  /**
   * The ID of the service desk which contains the request type. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
});

/** @experimental */
export type GetRequestTypePropertyKeys = z.input<typeof GetRequestTypePropertyKeysSchema>;
