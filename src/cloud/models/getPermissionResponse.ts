import type { z } from 'zod';
import { apiObject, openEnum } from '#/core';
import { requiredInResponse } from '#/core/compatibility';
import { GetPermissionHolderResponseSchema } from './getPermissionHolderResponse';

/** @experimental */
export const GetPermissionResponseSchema = apiObject({
  holder: requiredInResponse(GetPermissionHolderResponseSchema),
  /** The permission type. This is "View" or "Edit". */
  type: openEnum(['View', 'Edit']),
});

/** @experimental */
export type GetPermissionResponse = z.infer<typeof GetPermissionResponseSchema>;
