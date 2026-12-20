import { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { IssueTypeDefaultValuePayloadSchema } from './issueTypeDefaultValuePayload';

/**
 * A default value update for one issue-type scope in a context. The value is required for set. Null clears the base
 * default; removeOverride allows null or an omitted value. Non-null versionOrder and userFilter are unsupported. Do not
 * set contextId inside the value; use contextId on the enclosing context update.
 *
 * @experimental
 */
export const IssueTypeDefaultValueUpdateSchema = apiObject({
  /** True when targeting the base default, independently of context applicability. */
  isAnyIssueType: z.boolean().nullish(),
  /** The ID of the issue type this default value applies to. */
  issueTypeId: z.string().nullish(),
  /** The write operation. Defaults to set when omitted or null. */
  operation: openEnum(['set', 'removeOverride']).nullish(),
  /** The default value. The shape depends on the custom field's type. */
  value: IssueTypeDefaultValuePayloadSchema.nullish(),
});

/** @experimental */
export type IssueTypeDefaultValueUpdate = z.infer<typeof IssueTypeDefaultValueUpdateSchema>;
