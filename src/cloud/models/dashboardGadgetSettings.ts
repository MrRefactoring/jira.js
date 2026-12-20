import { z } from 'zod';
import { apiObject } from '#/core';
import { DashboardGadgetPositionSchema } from './dashboardGadgetPosition';

/**
 * Details of the settings for a dashboard gadget.
 *
 * @experimental
 */
export const DashboardGadgetSettingsSchema = apiObject({
  /** The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`. */
  color: z.string().optional(),
  /**
   * Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an
   * application that isn't installed.
   */
  ignoreUriAndModuleKeyValidation: z.boolean().optional(),
  /** The module key of the gadget type. Can't be provided with `uri`. */
  moduleKey: z.string().optional(),
  position: DashboardGadgetPositionSchema.optional(),
  /** The title of the gadget. */
  title: z.string().optional(),
  /** The URI of the gadget type. Can't be provided with `moduleKey`. */
  uri: z.string().optional(),
});

/** @experimental */
export type DashboardGadgetSettings = z.infer<typeof DashboardGadgetSettingsSchema>;
