import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/**
 * Details about a licensed Jira application.
 *
 * @experimental
 */
export const LicensedApplicationSchema = apiObject({
  /** The ID of the application. */
  id: z.string(),
  /** The licensing plan. */
  plan: openEnum(['UNLICENSED', 'FREE', 'PAID']),
});

/** @experimental */
export type LicensedApplication = z.infer<typeof LicensedApplicationSchema>;
