import { z } from 'zod';

/** @experimental */
export const ExpandForMachinesSchema = z.object({
  /** The id of the attachment to expand. */
  id: z.string(),
});

/** @experimental */
export type ExpandForMachines = z.input<typeof ExpandForMachinesSchema>;
