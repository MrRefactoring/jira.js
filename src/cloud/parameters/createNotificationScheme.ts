import { z } from 'zod';
import { CreateNotificationSchemeDetailsSchema } from '../models';

export const CreateNotificationSchemeSchema = z.object(CreateNotificationSchemeDetailsSchema.shape);

export type CreateNotificationScheme = z.input<typeof CreateNotificationSchemeSchema>;
