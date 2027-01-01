import { z } from 'zod';
import { IssueUpdateDetailsSchema } from '../models';

export const DoTransitionSchema = z.object(IssueUpdateDetailsSchema.shape).extend({
  /** The ID or key of the issue. */
  issueIdOrKey: z.string(),
  /**
   * EXPERIMENTAL. Whether you prefer errors that relate to a field to be returned as field errors (`errors`) rather
   * than as general errors (`errorMessages`). A response can contain both kinds of error, regardless of what this is
   * set to. When this is `true`, more errors are returned as field errors, and which errors are field errors and which
   * are general errors isn't part of the contract and can change without notice.
   *
   * @experimental
   */
  preferFieldAssociatedErrors: z.boolean().optional(),
  notifyUsers: z.boolean().optional(),
});

export type DoTransition = z.input<typeof DoTransitionSchema> & {
  /**
   * EXPERIMENTAL. Whether you prefer errors that relate to a field to be returned as field errors (`errors`) rather
   * than as general errors (`errorMessages`). A response can contain both kinds of error, regardless of what this is
   * set to. When this is `true`, more errors are returned as field errors, and which errors are field errors and which
   * are general errors isn't part of the contract and can change without notice.
   *
   * @experimental
   */
  preferFieldAssociatedErrors?: z.input<typeof DoTransitionSchema>['preferFieldAssociatedErrors'];
};
