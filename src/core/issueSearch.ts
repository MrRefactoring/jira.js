import { collectionMethods, type Collection } from './collection.js';
import type { PaginatedResponse } from './iterableRequest.js';

export type IssueSearch<T, Estimated extends boolean = false> = Omit<Collection<T>, 'limit' | 'take'> & {
  pageSize(size: number): IssueSearch<T, Estimated>;
  limit(count: number): IssueSearch<T, Estimated>;
  take(count: number): IssueSearch<T, Estimated>;
} & (Estimated extends true ? { estimatedCount(): Promise<number> } : {});

type Source<T, Page> = (maxResults?: number) => PaginatedResponse<Page, T>;

export function searchCollection<T, Page>(
  fetch: Source<T, Page>,
  mode: { total: (page: Page) => number | undefined },
): IssueSearch<T>;
export function searchCollection<T, Page>(
  fetch: Source<T, Page>,
  mode: { estimate: () => Promise<number | undefined> },
): IssueSearch<T, true>;
export function searchCollection<T, Page>(
  fetch: Source<T, Page>,
  mode: { total: (page: Page) => number | undefined } | { estimate: () => Promise<number | undefined> },
) {
  function build(size?: number, max = Infinity): IssueSearch<T> | IssueSearch<T, true> {
    let request: PaginatedResponse<Page, T> | undefined;
    const load = () => (request ??= fetch(size));
    const iterable = {
      async *[Symbol.asyncIterator]() {
        if (max === 0) {
          return;
        }
        const pages = load();
        yield* max === Infinity ? pages : pages.take(max);
      },
    };
    const methods = collectionMethods(iterable);
    const then: PromiseLike<T[]>['then'] = (resolve, reject) => methods.all().then(resolve, reject);

    function limit(count: number) {
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new RangeError('Expected a non-negative limit');
      }

      return build(size, Math.min(count, max));
    }

    return {
      ...iterable,
      ...methods,
      then,
      limit,
      take: limit,
      pageSize(value: number) {
        if (!Number.isSafeInteger(value) || value < 1) {
          throw new RangeError('Expected a positive page size');
        }

        return build(value, max);
      },
      async count() {
        if (max === 0) {
          return 0;
        }

        if ('total' in mode) {
          const total = mode.total(await load());

          if (total !== undefined) {
            return Math.min(total, max);
          }
        }

        return methods.count();
      },
      ...('estimate' in mode && {
        async estimatedCount() {
          if (max === 0) {
            return 0;
          }
          const estimate = await mode.estimate();

          if (estimate === undefined) {
            throw new Error('Jira omitted the estimated count');
          }

          return Math.min(estimate, max);
        },
      }),
    };
  }

  return build();
}
