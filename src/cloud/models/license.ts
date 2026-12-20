import { z } from 'zod';
import { apiObject } from '#/core';
import { LicensedApplicationSchema } from './licensedApplication';

/**
 * Details about a license for the Jira instance.
 *
 * @experimental
 */
export const LicenseSchema = apiObject({
  /** The applications under this license. */
  applications: z.array(LicensedApplicationSchema),
});

/** @experimental */
export type License = z.infer<typeof LicenseSchema>;
