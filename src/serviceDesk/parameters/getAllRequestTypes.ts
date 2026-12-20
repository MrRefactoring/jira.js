import { z } from 'zod';

/** @experimental */
export const GetAllRequestTypesSchema = z.object({
  /** String to be used to filter the results. */
  searchQuery: z.string().optional(),
  /**
   * Filter the request types by service desk Ids provided. Multiple values of the query parameter are supported. For
   * example, `serviceDeskId=1&serviceDeskId=2` will return request types only for service desks 1 and 2.
   */
  serviceDeskId: z.array(z.number()).optional(),
  /**
   * The starting index of the returned objects. Base index: 0. See the
   * [Pagination](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#pagination) section for more
   * details.
   */
  start: z.number().optional(),
  /**
   * The maximum number of items to return per page. Default: 50. See the
   * [Pagination](https://developer.atlassian.com/cloud/jira/service-desk/rest/intro#pagination) section for more
   * details.
   */
  limit: z.number().optional(),
  expand: z.union([z.array(z.string()).optional(), z.string()]).optional(),
  /** Whether to include hidden request types when searching with `searchQuery`. */
  includeHiddenRequestTypesInSearch: z.boolean().optional(),
  /** Request type restriction status (`open` or `restricted`) used to filter the results. */
  restrictionStatus: z.string().optional(),
});

/** @experimental */
export type GetAllRequestTypes = z.input<typeof GetAllRequestTypesSchema>;
