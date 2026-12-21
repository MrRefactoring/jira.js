import { z } from 'zod';

/** @experimental */
export const GetRepositoriesSchema = z.object({
  issueIdOrKey: z.string(),
  conversationId: z.string(),
  /**
   * A repository name, such as `octo-org/payments-api`, to find among the connected repositories you can read. At most
   * 200 characters.
   */
  repositorySearch: z.string().optional(),
  /**
   * The stable ID of a repository returned by a search, to validate before answering. Requires `repositorySearch` with
   * the selected repository's name as a lookup hint.
   */
  selectedRepositoryId: z.string().optional(),
});

/** @experimental */
export type GetRepositories = z.input<typeof GetRepositoriesSchema>;
