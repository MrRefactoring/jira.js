import { z } from 'zod';
import { apiObject } from '#/core';
import { IssueKeyReferenceSchema } from './issueKeyReference';
import { IssueFieldReferenceSchema } from './issueFieldReference';
import { IssueUserReferenceSchema } from './issueUserReference';
import { IssueTimeTrackingInputSchema } from './issueTimeTrackingInput';
import { IssueLinkSchema } from './issueLink';

export const IssueWriteFieldsSchema = apiObject(
  {
    summary: z.string().optional(),
    environment: z.string().nullish(),
    duedate: z.string().nullish(),
    labels: z.array(z.string()).optional(),
    description: z.string().optional(),
    project: IssueKeyReferenceSchema.optional(),
    parent: IssueKeyReferenceSchema.optional(),
    issuetype: IssueFieldReferenceSchema.optional(),
    priority: IssueFieldReferenceSchema.nullish(),
    resolution: IssueFieldReferenceSchema.nullish(),
    assignee: IssueUserReferenceSchema.nullish(),
    reporter: IssueUserReferenceSchema.nullish(),
    security: IssueFieldReferenceSchema.nullish(),
    components: z.array(IssueFieldReferenceSchema).optional(),
    versions: z.array(IssueFieldReferenceSchema).optional(),
    fixVersions: z.array(IssueFieldReferenceSchema).optional(),
    timetracking: IssueTimeTrackingInputSchema.optional(),
    issuelinks: z.array(IssueLinkSchema).optional(),
  },
  'customfield_',
);

export type IssueWriteFields = z.infer<typeof IssueWriteFieldsSchema>;
