import type { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const ErrorCollectionsSchema = apiObject({});

/** @experimental */
export type ErrorCollections = z.infer<typeof ErrorCollectionsSchema>;
