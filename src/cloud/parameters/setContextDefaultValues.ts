import { z } from 'zod';
import { CustomFieldContextDefaultValuesUpdateSchema } from '../models';

/** @experimental */
export const SetContextDefaultValuesSchema = z.object(CustomFieldContextDefaultValuesUpdateSchema.shape).extend({
  /** The ID of the custom field, for example `customfield_10000`. */
  fieldId: z.string(),
});

/** @experimental */
export type SetContextDefaultValues = z.input<typeof SetContextDefaultValuesSchema>;
