import { z } from 'zod';
import { IssueTypeDefaultValueCascadingOptionPayloadSchema } from './issueTypeDefaultValueCascadingOptionPayload';
import { IssueTypeDefaultValueMultipleOptionPayloadSchema } from './issueTypeDefaultValueMultipleOptionPayload';
import { IssueTypeDefaultValueSingleOptionPayloadSchema } from './issueTypeDefaultValueSingleOptionPayload';
import { IssueTypeDefaultValueSingleUserPickerPayloadSchema } from './issueTypeDefaultValueSingleUserPickerPayload';
import { IssueTypeDefaultValueMultiUserPickerPayloadSchema } from './issueTypeDefaultValueMultiUserPickerPayload';
import { IssueTypeDefaultValueSingleGroupPickerPayloadSchema } from './issueTypeDefaultValueSingleGroupPickerPayload';
import { IssueTypeDefaultValueMultipleGroupPickerPayloadSchema } from './issueTypeDefaultValueMultipleGroupPickerPayload';
import { IssueTypeDefaultValueDatePickerPayloadSchema } from './issueTypeDefaultValueDatePickerPayload';
import { IssueTypeDefaultValueDateTimePickerPayloadSchema } from './issueTypeDefaultValueDateTimePickerPayload';
import { IssueTypeDefaultValueUrlPayloadSchema } from './issueTypeDefaultValueUrlPayload';
import { IssueTypeDefaultValueProjectPayloadSchema } from './issueTypeDefaultValueProjectPayload';
import { IssueTypeDefaultValueFloatPayloadSchema } from './issueTypeDefaultValueFloatPayload';
import { IssueTypeDefaultValueLabelsPayloadSchema } from './issueTypeDefaultValueLabelsPayload';
import { IssueTypeDefaultValueTextFieldPayloadSchema } from './issueTypeDefaultValueTextFieldPayload';
import { IssueTypeDefaultValueTextAreaPayloadSchema } from './issueTypeDefaultValueTextAreaPayload';
import { IssueTypeDefaultValueLongTextPayloadSchema } from './issueTypeDefaultValueLongTextPayload';
import { IssueTypeDefaultValueReadOnlyPayloadSchema } from './issueTypeDefaultValueReadOnlyPayload';
import { IssueTypeDefaultValueSingleVersionPayloadSchema } from './issueTypeDefaultValueSingleVersionPayload';
import { IssueTypeDefaultValueMultipleVersionPayloadSchema } from './issueTypeDefaultValueMultipleVersionPayload';
import { IssueTypeDefaultValueForgeStringFieldPayloadSchema } from './issueTypeDefaultValueForgeStringFieldPayload';
import { IssueTypeDefaultValueForgeMultiStringFieldPayloadSchema } from './issueTypeDefaultValueForgeMultiStringFieldPayload';
import { IssueTypeDefaultValueForgeObjectFieldPayloadSchema } from './issueTypeDefaultValueForgeObjectFieldPayload';
import { IssueTypeDefaultValueForgeDateFieldPayloadSchema } from './issueTypeDefaultValueForgeDateFieldPayload';
import { IssueTypeDefaultValueForgeDateTimeFieldPayloadSchema } from './issueTypeDefaultValueForgeDateTimeFieldPayload';
import { IssueTypeDefaultValueForgeGroupFieldPayloadSchema } from './issueTypeDefaultValueForgeGroupFieldPayload';
import { IssueTypeDefaultValueForgeMultiGroupFieldPayloadSchema } from './issueTypeDefaultValueForgeMultiGroupFieldPayload';
import { IssueTypeDefaultValueForgeNumberFieldPayloadSchema } from './issueTypeDefaultValueForgeNumberFieldPayload';
import { IssueTypeDefaultValueForgeUserFieldPayloadSchema } from './issueTypeDefaultValueForgeUserFieldPayload';
import { IssueTypeDefaultValueForgeMultiUserFieldPayloadSchema } from './issueTypeDefaultValueForgeMultiUserFieldPayload';

/**
 * The default value. The shape depends on the custom field's type.
 *
 * @experimental
 */
export const IssueTypeDefaultValuePayloadSchema = z.discriminatedUnion('type', [
  IssueTypeDefaultValueCascadingOptionPayloadSchema,
  IssueTypeDefaultValueMultipleOptionPayloadSchema,
  IssueTypeDefaultValueSingleOptionPayloadSchema,
  IssueTypeDefaultValueSingleUserPickerPayloadSchema,
  IssueTypeDefaultValueMultiUserPickerPayloadSchema,
  IssueTypeDefaultValueSingleGroupPickerPayloadSchema,
  IssueTypeDefaultValueMultipleGroupPickerPayloadSchema,
  IssueTypeDefaultValueDatePickerPayloadSchema,
  IssueTypeDefaultValueDateTimePickerPayloadSchema,
  IssueTypeDefaultValueUrlPayloadSchema,
  IssueTypeDefaultValueProjectPayloadSchema,
  IssueTypeDefaultValueFloatPayloadSchema,
  IssueTypeDefaultValueLabelsPayloadSchema,
  IssueTypeDefaultValueTextFieldPayloadSchema,
  IssueTypeDefaultValueTextAreaPayloadSchema,
  IssueTypeDefaultValueLongTextPayloadSchema,
  IssueTypeDefaultValueReadOnlyPayloadSchema,
  IssueTypeDefaultValueSingleVersionPayloadSchema,
  IssueTypeDefaultValueMultipleVersionPayloadSchema,
  IssueTypeDefaultValueForgeStringFieldPayloadSchema,
  IssueTypeDefaultValueForgeMultiStringFieldPayloadSchema,
  IssueTypeDefaultValueForgeObjectFieldPayloadSchema,
  IssueTypeDefaultValueForgeDateFieldPayloadSchema,
  IssueTypeDefaultValueForgeDateTimeFieldPayloadSchema,
  IssueTypeDefaultValueForgeGroupFieldPayloadSchema,
  IssueTypeDefaultValueForgeMultiGroupFieldPayloadSchema,
  IssueTypeDefaultValueForgeNumberFieldPayloadSchema,
  IssueTypeDefaultValueForgeUserFieldPayloadSchema,
  IssueTypeDefaultValueForgeMultiUserFieldPayloadSchema,
]);

/** @experimental */
export type IssueTypeDefaultValuePayload = z.infer<typeof IssueTypeDefaultValuePayloadSchema>;
