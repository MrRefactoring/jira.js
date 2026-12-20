import { z } from 'zod';
import { CreateNotificationSchemeDetailsSchema } from '../models';

/** @experimental */
export const CreateNotificationSchemeSchema = z.object(CreateNotificationSchemeDetailsSchema.shape);

/** @experimental */
export type CreateNotificationScheme = z.input<typeof CreateNotificationSchemeSchema>;
