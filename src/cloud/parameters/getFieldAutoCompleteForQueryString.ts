import { z } from 'zod';

export const GetFieldAutoCompleteForQueryStringSchema = z.object({
  /** The name of the field. */
  fieldName: z.string().optional(),
  /** The partial field item name entered by the user. */
  fieldValue: z.string().optional(),
  /**
   * The name of the [ CHANGED operator
   * predicate](https://confluence.atlassian.com/x/hQORLQ#Advancedsearching-operatorsreference-CHANGEDCHANGED) for which
   * the suggestions are generated. The valid predicate operators are _by_, _from_, and _to_.
   */
  predicateName: z.string().optional(),
  /** The partial predicate item name entered by the user. */
  predicateValue: z.string().optional(),
  /**
   * EXPERIMENTAL. A hint for the maximum number of suggestions to return for each of the field and predicate values.
   * The value is capped at 50 and may be ignored, in which case the default of 15 is used. It is subject to change and
   * may be removed without notice.
   *
   * @experimental
   */
  maxResults: z.number().optional(),
});

export type GetFieldAutoCompleteForQueryString = z.input<typeof GetFieldAutoCompleteForQueryStringSchema> & {
  /**
   * EXPERIMENTAL. A hint for the maximum number of suggestions to return for each of the field and predicate values.
   * The value is capped at 50 and may be ignored, in which case the default of 15 is used. It is subject to change and
   * may be removed without notice.
   *
   * @experimental
   */
  maxResults?: z.input<typeof GetFieldAutoCompleteForQueryStringSchema>['maxResults'];
};
