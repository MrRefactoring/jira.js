import { z } from 'zod';

/** @experimental */
export const GetServicesSchema = z.object({
  /** The ID of the services (the strings starting with "b:" need to be decoded in Base64). */
  serviceIds: z.array(z.string()),
});

/** @experimental */
export type GetServices = z.input<typeof GetServicesSchema>;
