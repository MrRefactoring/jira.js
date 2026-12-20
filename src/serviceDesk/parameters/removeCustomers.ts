import { z } from 'zod';
import { ServiceDeskCustomerSchema } from '../models';

/** @experimental */
export const RemoveCustomersSchema = z.object(ServiceDeskCustomerSchema.shape).extend({
  /**
   * The ID of the service desk the customers should be removed from. This can alternatively be a [project
   * identifier.](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#project-identifiers)
   */
  serviceDeskId: z.string(),
});

/** @experimental */
export type RemoveCustomers = z.input<typeof RemoveCustomersSchema>;
