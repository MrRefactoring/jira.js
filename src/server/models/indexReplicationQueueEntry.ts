import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const IndexReplicationQueueEntrySchema = apiObject({
  id: z.number().optional(),
  replicationTime: z.coerce.date().optional(),
});

/** @experimental */
export type IndexReplicationQueueEntry = z.infer<typeof IndexReplicationQueueEntrySchema>;
