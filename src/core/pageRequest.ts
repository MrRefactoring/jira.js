import { iterableRequest, PaginationError, type PaginatedResponse } from './iterableRequest.js';

type Selected<Page, Key> = Key extends `${infer Outer}.${infer Inner}`
  ? Outer extends keyof Page
    ? Selected<NonNullable<Page[Outer]>, Inner>
    : never
  : Key extends keyof Page
    ? Page[Key]
    : Page;
type Item<Page, Key> = NonNullable<Selected<Page, Key>> extends readonly (infer T)[] ? T : never;
export type PageRequest<Page, Key extends string | null = null> = PaginatedResponse<Page, Item<Page, Key>>;

type Offset = 'startAt' | 'start' | 'startIndex' | 'offset';
type Cursor = 'nextPageToken' | 'cursor' | 'linkCursor' | 'linkUrl' | 'articleCursor' | 'poll';
type Metadata = Partial<Record<Offset, number>> & {
  total?: number;
  pageNumber?: number;
  pageSize?: number;
  totalFilterCount?: number;
  next?: string;
  lastPage?: boolean;
  maxResults?: number;
  meta?: { next?: string };
  totalResults?: number;
  nextPage?: string;
  isLast?: boolean;
  isLastPage?: boolean;
  last?: boolean;
  nextPageToken?: string | null;
  nextPageCursor?: string | null;
  nextCursor?: string | null;
  cursor?: string | null;
  links?: { next?: string | null };
  _links?: { next?: string | null };
};

function linkParameter(link: string, key: string) {
  return new URL(link, 'https://localhost').searchParams.get(key);
}

function offsetComplete(total: number | undefined, start: number, count: number, base: number) {
  return total === undefined ? !count : start + count >= total + base;
}

function lastPage(page: Metadata) {
  return page.isLast ?? page.isLastPage ?? page.last ?? page.lastPage;
}

function cursorValue(page: Metadata) {
  return page.nextPageCursor ?? page.nextCursor ?? page.cursor;
}

function isOffset(strategy: string): strategy is Offset {
  return ['startAt', 'start', 'offset', 'startIndex'].includes(strategy);
}

function nextCursor(page: Metadata, strategy: Cursor) {
  switch (strategy) {
    case 'nextPageToken':
      return page.nextPageToken;
    case 'cursor':
      return cursorValue(page);
    case 'linkCursor':
      return page.links?.next;
    case 'poll':
      if (page.links?.next) {
        return linkParameter(page.links.next, 'cursor');
      }

      return page.meta?.next;
    case 'linkUrl':
      return page.links?.next && linkParameter(page.links.next, 'cursor');
    case 'articleCursor':
      return page._links?.next && linkParameter(page._links.next, 'cursor');
  }
}

type PageRequestOptions<P, Page, Key> = {
  method: string;
  initial: P;
  key: Key;
  strategy: Offset | Cursor | 'single' | 'page' | 'after' | 'since';
  fetchPage: (parameters: P) => Promise<Page>;
  signal?: AbortSignal;
};

export function requestPages<
  P extends Record<string, unknown> | undefined,
  Page extends object,
  Key extends string | null,
>({ method, initial, key, strategy, fetchPage, signal }: PageRequestOptions<P, Page, Key>): PageRequest<Page, Key> {
  const params = initial && { ...initial };
  const checkRepeatedPage = (key === null && strategy !== 'single') || strategy === 'page';
  const [outer, inner] = key?.split('.') ?? [];

  function select(response: Page) {
    const data = response as Record<string, unknown>;
    let values = outer ? data[outer] : response;

    if (inner) {
      values = (values as Record<string, unknown> | undefined)?.[inner];
    }

    if (method === 'getCreateIssueMetaIssueTypes') {
      values ??= data.createMetaIssueType;
    }

    if (method === 'getCreateIssueMetaIssueTypeId') {
      values ??= data.results;
    }

    return (values ?? []) as readonly Item<Page, Key>[];
  }

  return iterableRequest<P, Page, Item<Page, Key>>(
    params,
    fetchPage,
    select,
    (response, count, index, current, seen, consumed) => {
      if (strategy === 'single') {
        return;
      }

      const root = response as Record<string, unknown>;
      const page = (inner && strategy === 'nextPageToken' ? (root[outer] ?? {}) : root) as Metadata;
      const last = lastPage(page);
      const input: Record<string, unknown> = current ?? {};

      if (last || (strategy === 'poll' && !count)) {
        return;
      }

      function nextNumber() {
        if (!count) {
          return;
        }

        const number = Number(input.page ?? 1);
        const size = Number(page.pageSize ?? input.maxResults ?? input.resultPerPage ?? input.resultsPerPage);
        const total = page.totalFilterCount ?? page.total;

        const unexpectedPage = page.pageNumber != null && page.pageNumber !== number;

        if (!Number.isSafeInteger(number) || number < 1 || unexpectedPage) {
          throw new PaginationError(method, index, 'invalid-offset');
        }
        const firstPage = number - index + 1;
        const skipped = firstPage === 1 ? 0 : (firstPage - 1) * size;

        if (total !== undefined && skipped + consumed >= total) {
          return;
        }

        return { ...current, page: number + 1 };
      }

      function nextLinked(strategy: 'after' | 'since') {
        const link = strategy === 'after' ? page.next : page.nextPage;

        if (strategy === 'after') {
          const shortPage = page.maxResults !== undefined && count < page.maxResults;

          if (!count || shortPage) {
            return;
          }
        }

        if (!link && last !== false) {
          return;
        }

        const value = Number(link && linkParameter(link, strategy));

        if (!Number.isSafeInteger(value) || value <= Number(input[strategy] ?? 0)) {
          throw new PaginationError(method, index, 'invalid-offset');
        }

        return { ...current, [strategy]: value };
      }

      function nextOffset(strategy: Offset) {
        const base = strategy === 'startIndex' ? 1 : 0;
        const offset = Number(input[strategy] ?? base);
        const start = page[strategy] ?? offset;
        const link = page.nextPage ?? page._links?.next;
        const linked = link ? linkParameter(link, strategy) : null;
        const next = linked == null ? start + count : Number(linked);
        const total = page.total ?? page.totalResults;

        if (last === undefined && !link && offsetComplete(total, start, count, base)) {
          return;
        }

        if (!Number.isSafeInteger(next) || start < offset || next <= offset) {
          throw new PaginationError(method, index, 'invalid-offset');
        }

        return { ...current, [strategy]: next };
      }

      function nextToken(strategy: Cursor) {
        const token = nextCursor(page, strategy);

        if (!token) {
          if (last === false || page.links?.next || page._links?.next) {
            throw new PaginationError(method, index, 'missing-cursor');
          }

          return;
        }

        const parameter = strategy === 'nextPageToken' ? strategy : 'cursor';
        const previous = input[parameter];

        if (typeof previous === 'string') {
          seen.add(previous);
        }

        if (seen.has(token)) {
          throw new PaginationError(method, index, 'repeated-cursor');
        }

        const next = { ...input, [parameter]: token };

        if (method === 'listAccountMeterUsage' || method === 'listAccountMeterLimits') {
          delete next.limit;
        }

        if (method === 'queryWorkspaces') {
          delete next.query;
          delete next.sort;
          delete next.limit;
        }

        if (strategy === 'articleCursor') {
          delete next.start;
          delete next.prev;
        }

        return next as P;
      }

      if (strategy === 'page') {
        return nextNumber();
      }

      if (strategy === 'after' || strategy === 'since') {
        return nextLinked(strategy);
      }

      if (isOffset(strategy)) {
        return nextOffset(strategy);
      }

      return nextToken(strategy);
    },
    signal,
    checkRepeatedPage ? method : undefined,
  );
}
