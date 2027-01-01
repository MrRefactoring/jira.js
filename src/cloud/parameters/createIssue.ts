import { z } from 'zod';
import { IssueUpdateDetailsSchema } from '../models';

export const CreateIssueSchema = z.object(IssueUpdateDetailsSchema.shape).extend({
  /**
   * Whether the project in which the issue is created is added to the user's **Recently viewed** project list, as shown
   * under **Projects** in Jira. When provided, the issue type and request type are added to the user's history for a
   * project. These values are then used to provide defaults on the issue create screen.
   */
  updateHistory: z.boolean().optional(),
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

export type CreateIssue = z.input<typeof CreateIssueSchema> & {
  /**
   * EXPERIMENTAL. Whether you prefer errors that relate to a field to be returned as field errors (`errors`) rather
   * than as general errors (`errorMessages`). A response can contain both kinds of error, regardless of what this is
   * set to. When this is `true`, more errors are returned as field errors, and which errors are field errors and which
   * are general errors isn't part of the contract and can change without notice.
   *
   * @experimental
   */
  preferFieldAssociatedErrors?: z.input<typeof CreateIssueSchema>['preferFieldAssociatedErrors'];
};
