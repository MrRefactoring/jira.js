import type { SelectedIssue } from './issueSelection.js';
import { JqlBuilder, type JqlClause, type JqlField, type JqlOrder, type JqlQuery } from './jql.js';
import type { IssueSearch } from './issueSearch.js';
import type { RequestOptions } from './schemas/index.js';

type Search<T, E extends boolean> = IssueSearch<T, E> & {
  select<const K extends readonly string[]>(...fields: K): IssueSearch<SelectedIssue<T, K, undefined>, E>;
  and(clause: JqlClause): Search<T, E>;
  orderBy(field: JqlField, direction?: NonNullable<JqlOrder[string]>): Search<T, E>;
};

export interface QuerySearch<T, E extends boolean> {
  (query: JqlQuery | string, options?: RequestOptions): Search<T, E>;
  where(clause: JqlClause, options?: RequestOptions): Search<T, E>;
}

export function querySearch<T, E extends boolean>(
  create: (query: JqlQuery | string, options?: RequestOptions, fields?: string[]) => IssueSearch<T, E>,
): QuerySearch<T, E> {
  function search(query: JqlQuery | string, options?: RequestOptions): Search<T, E> {
    function expression() {
      if (typeof query === 'string') {
        throw new TypeError('Use an object or builder to compose JQL');
      }

      if (query instanceof JqlBuilder) {
        return query.query;
      }

      if (typeof query.orderBy === 'function') {
        throw new TypeError('Expected a JQL builder');
      }

      return query as JqlBuilder['query'];
    }

    return Object.assign(create(query, options), {
      select<const K extends readonly string[]>(...fields: K) {
        return create(query, options, fields.slice()) as unknown as IssueSearch<SelectedIssue<T, K, undefined>, E>;
      },
      and(clause: JqlClause) {
        const { orderBy, ...where } = expression();

        return search({ and: [where, clause], orderBy }, options);
      },
      orderBy(field: JqlField, direction?: NonNullable<JqlOrder[string]>) {
        return search(new JqlBuilder(expression()).orderBy(field, direction), options);
      },
    });
  }

  return Object.assign(search, { where: (clause: JqlClause, options?: RequestOptions) => search(clause, options) });
}
