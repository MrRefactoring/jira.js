import { z } from 'zod';
import { apiObject } from '#/core';
import { SecuritySchemeLevelMemberSchema } from './securitySchemeLevelMember';

/**
 * Details of issue security scheme level new members.
 *
 * @experimental
 */
export const SecuritySchemeMembersRequestSchema = apiObject({
  /** The list of level members which should be added to the issue security scheme level. */
  members: z.array(SecuritySchemeLevelMemberSchema).optional(),
});

/** @experimental */
export type SecuritySchemeMembersRequest = z.infer<typeof SecuritySchemeMembersRequestSchema>;
