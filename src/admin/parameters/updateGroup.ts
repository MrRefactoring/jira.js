import { z } from 'zod';

export const UpdateGroupSchema = z.object({
  /**
   * Your organization has a unique ID. Find this ID in your Atlassian Administration URL or when you create your API
   * key.
   */
  orgId: z.string(),
  /**
   * A directory has a unique ID. Use the [Get directories
   * endpoint](https://developer.atlassian.com/cloud/admin/organization/rest/api-group-directory/#api-v2-orgs-orgid-directories-get)
   * to find the directory ID.
   */
  directoryId: z.string(),
  /** Unique ID associated with a group. */
  groupId: z.string(),
  /** The new name of the group. Must not be blank. Leave out to keep the current name. */
  name: z.string().max(200, 'name must be at most 200 characters').optional(),
  /** The new description of the group. Leave out to keep the current description. */
  description: z.string().max(200, 'description must be at most 200 characters').optional(),
});

export type UpdateGroup = z.input<typeof UpdateGroupSchema>;
