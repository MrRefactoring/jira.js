import { collectionMethods } from '../core/collection.js';
import type { PaginatedResponse } from '../core/iterableRequest.js';

const nested = ['projects', 'issueTypes', 'workflows', 'workflowSchemes', 'data'] as const;

type Arrays<Page> = {
  [K in keyof Page as string extends K ? never : K]-?: Extract<Page[K], readonly unknown[]>[number];
};
type Values<Page> = Arrays<Page>[keyof Arrays<Page>];
type Item<Page> = Page extends readonly (infer T)[]
  ? T
  : | Values<Page>
    | {
        [K in (typeof nested)[number]]: K extends keyof Page ? Values<NonNullable<Page[K]>> : never;
      }[(typeof nested)[number]];

function itemsOf(page: unknown): readonly unknown[] {
  if (Array.isArray(page)) {
    return page;
  }

  if (!page || typeof page !== 'object') {
    throw new TypeError('Expected a page or an array');
  }

  const fields = page as Record<string, unknown>;
  const matches = Object.values(fields).filter(Array.isArray);

  for (const key of nested) {
    const value = fields[key];

    if (value && typeof value === 'object' && !Array.isArray(value)) {
      matches.push(...Object.values(value).filter(Array.isArray));
    }
  }

  if (matches.length > 1) {
    throw new TypeError('Provide a selector for pages with multiple collections');
  }

  return matches[0] ?? [];
}

export function paginatedResponse<Page, T = Item<Page>>(
  first: Page,
  select?: (page: Page) => Iterable<T>,
  remaining: readonly Page[] = [],
): PaginatedResponse<Page, T> {
  const items = select ?? (itemsOf as (page: Page) => Iterable<T>);

  const iterable = {
    async *[Symbol.asyncIterator]() {
      yield* items(first);

      for (const page of remaining) {
        yield* items(page);
      }
    },
  };

  return Object.assign(Promise.resolve(first), iterable, collectionMethods(iterable));
}
