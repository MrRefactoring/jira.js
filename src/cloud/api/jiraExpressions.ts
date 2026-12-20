import { JiraExpressionsAnalysisSchema, type JiraExpressionsAnalysis } from '../models/jiraExpressionsAnalysis';
import {
  JExpEvaluateJiraExpressionResultSchema,
  type JExpEvaluateJiraExpressionResult,
} from '../models/jExpEvaluateJiraExpressionResult';
import type { AnalyseExpression } from '../parameters/analyseExpression';
import type { EvaluateExpression } from '../parameters/evaluateExpression';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Analyses and validates Jira expressions.
 *
 * As an experimental feature, this operation can also attempt to type-check the expressions.
 *
 * Learn more about Jira expressions in the
 * [documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/).
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required**: None.
 */
export async function analyseExpression(
  client: Client,
  parameters: AnalyseExpression,
  options?: RequestOptions,
): Promise<JiraExpressionsAnalysis> {
  const config: SendRequestOptions<JiraExpressionsAnalysis> = {
    url: '/rest/api/3/expression/analyse',
    method: 'POST',
    searchParams: {
      check: parameters.check,
    },
    body: {
      contextVariables: parameters.contextVariables,
      expressions: parameters.expressions,
    },
    schema: JiraExpressionsAnalysisSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Evaluates a Jira expression and returns its value. The difference between this and `eval` is that this endpoint uses
 * the enhanced search API when evaluating JQL queries. This API is eventually consistent, unlike the strongly
 * consistent `eval` API. This allows for better performance and scalability. In addition, this API's response for JQL
 * evaluation is based on a scrolling view (backed by a `nextPageToken`) instead of a paginated view (backed by
 * `startAt` and `totalCount`).
 *
 * This resource can be used to test Jira expressions that you plan to use elsewhere, or to fetch data in a flexible
 * way. Consult the [Jira expressions
 * documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/) for more details.
 *
 * #### Context variables
 *
 * The following context variables are available to Jira expressions evaluated by this resource. Their presence depends
 * on various factors; usually you need to manually request them in the context object sent in the payload, but some of
 * them are added automatically under certain conditions.
 *
 * - `user` ([User](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user)): The
 *   current user. Always available and equal to `null` if the request is anonymous.
 * - `app` ([App](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#app)): The [Connect
 *   app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) that made the request. Available only
 *   for authenticated requests made by Connect apps (read more here: [Authentication for Connect
 *   apps](https://developer.atlassian.com/cloud/jira/platform/security-for-connect-apps/)).
 * - `issue` ([Issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): The
 *   current issue. Available only when the issue is provided in the request context object.
 * - `issues` ([List](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#list) of
 *   [Issues](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): A collection
 *   of issues matching a JQL query. Available only when JQL is provided in the request context object.
 * - `project` ([Project](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#project)):
 *   The current project. Available only when the project is provided in the request context object.
 * - `sprint` ([Sprint](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#sprint)): The
 *   current sprint. Available only when the sprint is provided in the request context object.
 * - `board` ([Board](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#board)): The
 *   current board. Available only when the board is provided in the request context object.
 * - `serviceDesk`
 *   ([ServiceDesk](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#servicedesk)):
 *   The current service desk. Available only when the service desk is provided in the request context object.
 * - `customerRequest`
 *   ([CustomerRequest](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#customerrequest)):
 *   The current customer request. Available only when the customer request is provided in the request context object.
 *
 * In addition, you can pass custom context variables along with their types. You can then access them from the Jira
 * expression by key. You can use the following variables in a custom context:
 *
 * - `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified
 *   as an Atlassian account ID.
 * - `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)
 *   specified by ID or key. All the fields of the issue object are available in the Jira expression.
 * - `json`: A JSON object containing custom content.
 * - `list`: A JSON list of `user`, `issue`, or `json` variable types.
 *
 * This operation can be accessed anonymously. **Anonymous access is deprecated and will be removed on 7 June 2027.**
 * After that date, anonymous requests will be rejected and requests must be authenticated. Until then, anonymous
 * responses include `Deprecation`, `Sunset`, and `Link` headers. [More
 * details](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3612)
 *
 * **[Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro#permissions) required**: None.
 * However, an expression may return different results for different users depending on their permissions. For example,
 * different users may see different comments on the same issue. Permission to access Jira Software is required to
 * access Jira Software context variables (`board` and `sprint`) or fields (for example, `issue.sprint`).
 */
export async function evaluateExpression(
  client: Client,
  parameters: EvaluateExpression,
  options?: RequestOptions,
): Promise<JExpEvaluateJiraExpressionResult> {
  const config: SendRequestOptions<JExpEvaluateJiraExpressionResult> = {
    url: '/rest/api/3/expression/evaluate',
    method: 'POST',
    searchParams: {
      expand: parameters.expand,
    },
    body: {
      context: parameters.context,
      expression: parameters.expression,
    },
    schema: JExpEvaluateJiraExpressionResultSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * @deprecated Renamed to `evaluateExpression`, which calls the same endpoint. This alias is removed in the next major
 *   version.
 */
export const evaluateJSISJiraExpression = evaluateExpression;
