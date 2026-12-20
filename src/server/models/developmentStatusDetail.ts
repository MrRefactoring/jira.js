import { z } from 'zod';
import { apiObject } from '#/core';
import { DevelopmentStatusDetailItemSchema } from './developmentStatusDetailItem';

/** @experimental */
export const DevelopmentStatusDetailSchema = apiObject({
  errors: z.array(z.unknown()),
  configErrors: z.array(z.unknown()).optional(),
  detail: z.array(DevelopmentStatusDetailItemSchema),
});

/** @experimental */
export type DevelopmentStatusDetail = z.infer<typeof DevelopmentStatusDetailSchema>;
