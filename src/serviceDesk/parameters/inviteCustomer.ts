import { z } from 'zod';
import { ServiceDeskCustomerInviteSchema } from '../models';

/** @experimental */
export const InviteCustomerSchema = z.object(ServiceDeskCustomerInviteSchema.shape).extend({
  /** The ID of the service desk to which the newly created customer should be added. */
  serviceDeskId: z.string(),
  /** Optional boolean flag to return 409 Conflict status code when a customer with the same email already exists. */
  strictConflictStatusCode: z.boolean().optional(),
});

/** @experimental */
export type InviteCustomer = z.input<typeof InviteCustomerSchema>;
