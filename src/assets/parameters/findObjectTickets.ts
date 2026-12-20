import { z } from 'zod';

export const FindObjectTicketsSchema = z.object({
  /**
   * ID of a saved Jira filter. In cross-site mode, filterCloudId must also be provided to identify the site that owns
   * this filter.
   */
  filterId: z.number().optional(),
  /**
   * Cloud ID of the site owning filterId. Required when filterId is supplied in cross-site mode. This single-valued
   * parameter does not restrict sites when filterId is omitted.
   */
  filterCloudId: z.string().optional(),
  /** The id of the object to get connected tickets for */
  objectId: z.string(),
});

export type FindObjectTickets = z.input<typeof FindObjectTicketsSchema>;
