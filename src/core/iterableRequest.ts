import { collectionMethods, type CollectionMethods } from './collection.js';

export type PaginatedResponse<Page, Item> = Promise<Page> & AsyncIterable<Item> & CollectionMethods<Item>;

export class PaginationError extends Error {
  constructor(
    readonly method: string,
    readonly page: number,
    readonly reason: 'repeated-cursor' | 'invalid-offset' | 'missing-cursor' | 'repeated-page',
  ) {
    super(`${method} failed to paginate at page ${page} (${reason})`);
    this.name = 'PaginationError';
  }
}

export function iterableRequest<Parameters, Page, Item>(
  initial: Parameters,
  fetchPage: (parameters: Parameters) => Promise<Page>,
  items: (page: Page) => readonly Item[],
  next: (
    page: Page,
    count: number,
    index: number,
    current: Parameters,
    seen: Set<string>,
    consumed: number,
  ) => Parameters | undefined,
  signal?: AbortSignal,
  checkRepeatedPage?: string,
): PaginatedResponse<Page, Item> {
  const first = fetchPage(initial);

  const iterable = {
    async *[Symbol.asyncIterator]() {
      const seen = new Set<string>();
      let previous: string | undefined;
      let page = await first;
      let current = initial;
      let index = 1;
      let consumed = 0;

      for (;;) {
        signal?.throwIfAborted();

        const values = items(page);

        if (checkRepeatedPage && values.length) {
          const signature = JSON.stringify(values);

          if (signature === previous) {
            throw new PaginationError(checkRepeatedPage, index, 'repeated-page');
          }

          previous = signature;
        }

        for (const value of values) {
          signal?.throwIfAborted();
          yield value;
        }

        signal?.throwIfAborted();

        consumed += values.length;
        const parameters = next(page, values.length, index, current, seen, consumed);

        if (parameters === undefined) {
          return;
        }

        current = parameters;
        page = await fetchPage(current);
        index += 1;
      }
    },
  };

  return Object.assign(first, iterable, collectionMethods(iterable));
}
