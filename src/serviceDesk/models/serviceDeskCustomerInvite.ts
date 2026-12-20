import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ServiceDeskCustomerInviteSchema = apiObject({
  /** Customer's name for display in the UI. */
  displayName: z.string().optional(),
  /** Customer's email address. */
  email: z.string().optional(),
});

/** @experimental */
export type ServiceDeskCustomerInvite = z.infer<typeof ServiceDeskCustomerInviteSchema>;
