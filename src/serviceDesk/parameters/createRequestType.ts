import { z } from 'zod';
import { RequestTypeCreateSchema } from '../models';

/** @experimental */
export const CreateRequestTypeSchema = z.object(RequestTypeCreateSchema.shape).extend({
  /**
   * The ID of the service desk where the customer request type is to be created. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
});

/** @experimental */
export type CreateRequestType = z.input<typeof CreateRequestTypeSchema>;
