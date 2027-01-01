import { z } from 'zod';
import { apiObject } from '#/core';

export const RemoteIssueLinkCreateOrUpdateResponseSchema = apiObject({
  id: z.number().optional(),
  self: z.string().optional(),
});

export type RemoteIssueLinkCreateOrUpdateResponse = z.infer<typeof RemoteIssueLinkCreateOrUpdateResponseSchema>;
