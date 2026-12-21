import { z } from 'zod';
import { apiObject } from '#/core';
import { IssueWriteFieldsSchema } from './issueWriteFields';
import { HistoryMetadataSchema } from './historyMetadata';
import { EntityPropertySchema } from './entityProperty';
import { TransitionSchema } from './transition';
import { FieldOperationSchema } from './fieldOperation';

export const IssueUpdateSchema = apiObject({
  fields: IssueWriteFieldsSchema.optional(),
  historyMetadata: HistoryMetadataSchema.optional(),
  properties: z.array(EntityPropertySchema).optional(),
  transition: TransitionSchema.optional(),
  update: z.record(z.string(), z.array(FieldOperationSchema)).optional(),
});

export type IssueUpdate = z.infer<typeof IssueUpdateSchema>;
