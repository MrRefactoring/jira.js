import { z } from 'zod';
import { apiObject, openEnum } from '#/core';

/** @experimental */
export const GetDateFieldResponseSchema = apiObject({
  /** A date custom field ID. This is returned if the type is "DateCustomField". */
  dateCustomFieldId: z.number().optional(),
  /** The date field type. This is "DueDate", "TargetStartDate", "TargetEndDate" or "DateCustomField". */
  type: openEnum(['DueDate', 'TargetStartDate', 'TargetEndDate', 'DateCustomField']),
});

/** @experimental */
export type GetDateFieldResponse = z.infer<typeof GetDateFieldResponseSchema>;
