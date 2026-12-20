import { z } from 'zod';
import { apiObject } from '#/core';
import { IssueTypeDefaultValuePayloadSchema } from './issueTypeDefaultValuePayload';

/**
 * A default value associated with an issue type within a context.
 *
 * @experimental
 */
export const IssueTypeDefaultValueSchema = apiObject({
  /**
   * True when this entry is the base default scope, independently of context applicability. Only present when true;
   * omitted otherwise.
   */
  isAnyIssueType: z.boolean().nullish(),
  /** The ID of the issue type this default value applies to. Null when isAnyIssueType is true. */
  issueTypeId: z.string().nullish(),
  /** The default value, or null when unset. The shape depends on the custom field's type. */
  value: IssueTypeDefaultValuePayloadSchema.nullish(),
});

/** @experimental */
export type IssueTypeDefaultValue = z.infer<typeof IssueTypeDefaultValueSchema>;
