import { z } from 'zod';

/** @experimental */
export const DeleteRequestTypeSchema = z.object({
  /**
   * The ID or [project
   * identifier](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers) of the service
   * desk.
   */
  serviceDeskId: z.string(),
  /** The ID of the request type. */
  requestTypeId: z.number(),
});

/** @experimental */
export type DeleteRequestType = z.input<typeof DeleteRequestTypeSchema>;
