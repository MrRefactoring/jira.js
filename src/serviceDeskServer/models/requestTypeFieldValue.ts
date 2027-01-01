import { z } from 'zod';
import { apiObject } from '#/core';

export interface RequestTypeFieldValue {
  value?: string;
  label?: string;
  children?: RequestTypeFieldValue[];
  [key: string]: unknown;
}

export interface RequestTypeFieldValueInput {
  value?: string;
  label?: string;
  children?: RequestTypeFieldValueInput[];
}

export const RequestTypeFieldValueSchema = apiObject({
  value: z.string().optional(),
  label: z.string().optional(),
  children: z
    .array(
      z.lazy(
        (): z.ZodType<RequestTypeFieldValue, RequestTypeFieldValueInput> => RequestTypeFieldValueSchema,
      ) as z.ZodType<RequestTypeFieldValue, RequestTypeFieldValueInput>,
    )
    .optional(),
}) satisfies z.ZodType<RequestTypeFieldValue, RequestTypeFieldValueInput>;
