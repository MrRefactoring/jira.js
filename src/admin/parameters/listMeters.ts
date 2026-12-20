import { z } from 'zod';

export const ListMetersSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /** Filter by public meter key. Must be a single nonblank value. */
  key: z.string().optional(),
});

export type ListMeters = z.input<typeof ListMetersSchema>;
