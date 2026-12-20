import { z } from 'zod';
import { WorkflowSchemeProjectSwitchSchema } from '../models';

/** @experimental */
export const SwitchWorkflowSchemeForProjectSchema = z.object(WorkflowSchemeProjectSwitchSchema.shape);

/** @experimental */
export type SwitchWorkflowSchemeForProject = z.input<typeof SwitchWorkflowSchemeForProjectSchema>;
