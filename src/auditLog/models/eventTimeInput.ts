import { z } from 'zod';

export const EventTimeInputSchema = z.union([z.number(), z.string()]);

export type EventTimeInput = z.infer<typeof EventTimeInputSchema>;
