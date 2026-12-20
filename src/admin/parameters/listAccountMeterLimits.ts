import { z } from 'zod';

export const ListAccountMeterLimitsSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /**
   * Unique ID of the meter. Use the [List meters
   * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-meters/#api-v1-orgs-orgid-meters-get)
   * and take the `id` from the matching item in the response's `data` array. To find the Rovo credits meter, set the
   * `key` query parameter to `rovo-credits`.
   */
  meterId: z.string(),
  /**
   * Page size for the first page. Accepts 1–100 and defaults to 50. The cursor carries the page size to later pages, so
   * don't send `limit` with `cursor`; it's ignored.
   */
  limit: z.number().optional(),
  /**
   * Opaque cursor carrying the original path, filters, sort and page size. Use it only on the path that issued it.
   * Repeated filters or sort must match. Don't send `limit` with a cursor; it's ignored.
   */
  cursor: z.string().optional(),
});

export type ListAccountMeterLimits = z.input<typeof ListAccountMeterLimitsSchema>;
