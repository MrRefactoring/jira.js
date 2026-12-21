import { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Explains why an individual account's limit wasn't removed in a batch delete. For a failed item in `data`, use the
 * item's `accountId` to identify the account and its `error` object to understand the failure. The item has `status:
 * FAILURE`; the `status` inside `error` is the error's HTTP status code.
 *
 * The error object omits `instance`, `accountId`, `meterId` and `field`; the enclosing item identifies the account.
 * Error statuses are `400` (`invalid-account`), `404` (`limit-not-found`), `500` (`internal-error`) or `503`
 * (`service-unavailable`).
 */
export const UbpDeleteLimitsRowProblemSchema = apiObject({
  type: z.url(),
  title: z.string(),
  status: z.number(),
  /** Explanation of this error. */
  detail: z.string(),
});

export type UbpDeleteLimitsRowProblem = z.infer<typeof UbpDeleteLimitsRowProblemSchema>;
