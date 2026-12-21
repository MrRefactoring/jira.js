import { z } from 'zod';
import { apiObject } from '#/core';
import { SprintSchema } from './sprint';
import { EpicSchema } from './epic';
import { ProjectJsonSchema } from './projectJson';
import { IssueTypeJsonSchema } from './issueTypeJson';
import { StatusJsonSchema } from './statusJson';
import { PriorityJsonSchema } from './priorityJson';
import { ResolutionJsonSchema } from './resolutionJson';
import { UserJsonSchema } from './userJson';
import { SecurityLevelJsonSchema } from './securityLevelJson';
import { ComponentSchema } from './component';
import { IssueVersionSchema } from './issueVersion';
import { IssueRefJsonSchema } from './issueRefJson';
import { IssueLinkSchema } from './issueLink';
import { IssueAttachmentSchema } from './issueAttachment';
import { CommentsWithPaginationJsonSchema } from './commentsWithPaginationJson';
import { WorklogWithPaginationSchema } from './worklogWithPagination';
import { IssueTimeTrackingSchema } from './issueTimeTracking';
import { IssueProgressSchema } from './issueProgress';
import { VoteSchema } from './vote';
import { WatchersSchema } from './watchers';

export const IssueFieldsSchema = apiObject(
  {
    summary: z.string().optional(),
    environment: z.string().nullish(),
    duedate: z.string().nullish(),
    labels: z.array(z.string()).optional(),
    description: z.string().nullish(),
    sprint: SprintSchema.nullish(),
    closedSprints: z.array(SprintSchema).optional(),
    epic: EpicSchema.nullish(),
    flagged: z.boolean().optional(),
    archiveddate: z.string().nullish(),
    project: ProjectJsonSchema.optional(),
    issuetype: IssueTypeJsonSchema.optional(),
    status: StatusJsonSchema.optional(),
    priority: PriorityJsonSchema.nullish(),
    resolution: ResolutionJsonSchema.nullish(),
    assignee: UserJsonSchema.nullish(),
    reporter: UserJsonSchema.nullish(),
    creator: UserJsonSchema.nullish(),
    security: SecurityLevelJsonSchema.nullish(),
    created: z.string().optional(),
    updated: z.string().optional(),
    resolutiondate: z.string().nullish(),
    lastViewed: z.string().nullish(),
    components: z.array(ComponentSchema).optional(),
    fixVersions: z.array(IssueVersionSchema).optional(),
    versions: z.array(IssueVersionSchema).optional(),
    parent: IssueRefJsonSchema.optional(),
    subtasks: z.array(IssueRefJsonSchema).optional(),
    issuelinks: z.array(IssueLinkSchema).optional(),
    attachment: z.array(IssueAttachmentSchema).optional(),
    comment: CommentsWithPaginationJsonSchema.optional(),
    worklog: WorklogWithPaginationSchema.optional(),
    timetracking: IssueTimeTrackingSchema.optional(),
    timespent: z.number().nullish(),
    timeestimate: z.number().nullish(),
    timeoriginalestimate: z.number().nullish(),
    aggregatetimespent: z.number().nullish(),
    aggregatetimeestimate: z.number().nullish(),
    aggregatetimeoriginalestimate: z.number().nullish(),
    progress: IssueProgressSchema.optional(),
    aggregateprogress: IssueProgressSchema.optional(),
    workratio: z.number().optional(),
    votes: VoteSchema.optional(),
    watches: WatchersSchema.optional(),
  },
  'customfield_',
);

export type IssueFields = z.infer<typeof IssueFieldsSchema>;
