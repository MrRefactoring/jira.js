import type { RequestOptions } from './schemas/index.js';
import type { PageRequest } from './pageRequest.js';

export type IssueSelection = string | readonly string[] | undefined;
type SelectionInput<T> = T extends (infer Value)[] ? readonly Value[] : T;
export type SelectParameters<P extends { fields?: IssueSelection; expand?: IssueSelection }, Fields, Expand> = Omit<
  P,
  'fields' | 'expand'
> & {
  fields?: Fields & SelectionInput<P['fields']>;
  expand?: Expand & SelectionInput<P['expand']>;
};

type Space = ' ' | '\t' | '\r' | '\n';
type Trim<S extends string> = S extends `${Space}${infer R}` ? Trim<R> : S extends `${infer R}${Space}` ? Trim<R> : S;
type Split<S extends string, Keys = never> = S extends `${infer Head},${infer Tail}`
  ? Split<Tail, Keys | Trim<Head>>
  : Keys | Trim<S>;
type Tokens<T> = T extends readonly string[] ? Split<T[number]> : T extends string ? Split<T> : never;
type Negative<K> = K extends `-${infer Name}` ? Name : never;
type Positive<K> = Exclude<K, `-${string}` | '*all' | '*navigable' | ''>;
type Declared<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
type IncludeAll<K> =
  Extract<K, '*all' | '*navigable'> extends never ? (Positive<K> extends never ? true : false) : true;

type SelectMap<T, K extends string> = T extends object
  ? string extends K
    ? T
    : IncludeAll<K> extends true
      ? [Negative<K>] extends [never]
        ? T
        : Omit<Declared<T>, Negative<K>>
      : Partial<Pick<T, Extract<Exclude<Positive<K>, Negative<K>>, keyof T>>>
  : T;

type Versioned<E> = string extends Tokens<E> ? false : 'versionedRepresentations' extends Tokens<E> ? true : false;
type Selection<I, F, E> = {
  [K in keyof I]: K extends 'fields'
    ? Versioned<E> extends true
      ? Extract<I[K], null | undefined>
      : SelectMap<I[K], Tokens<F>>
    : K extends 'renderedFields' | 'versionedRepresentations'
      ? SelectMap<I[K], Tokens<F>>
      : I[K];
};
export type SelectedIssue<I, F extends IssueSelection, E extends IssueSelection> =
  Versioned<E> extends true
    ? Selection<I, F, E>
    : [Tokens<F>] extends [never]
      ? I
      : string extends Tokens<F>
        ? I
        : Selection<I, F, E>;

export type SelectedPage<Page, F extends IssueSelection, E extends IssueSelection> = {
  [K in keyof Page]: K extends 'issues' ? SelectItems<Page[K], F, E> : Page[K];
};
type SelectItems<Items, F extends IssueSelection, E extends IssueSelection> = Items extends (infer I)[]
  ? SelectedIssue<I, F, E>[]
  : Items;

type Params = { fields?: IssueSelection; expand?: IssueSelection };
export type IssueMethod<P extends Params, I> = {
  <const F extends IssueSelection = undefined, const E extends IssueSelection = undefined>(
    parameters: SelectParameters<P, F, E>,
    options?: RequestOptions,
  ): Promise<SelectedIssue<I, F, E>>;
  (parameters: P, options?: RequestOptions): Promise<I>;
};

export type IssuePageMethod<P extends Params, Page, Optional extends boolean = false, Shared extends Params = P> = {
  <const F extends IssueSelection = undefined, const E extends IssueSelection = undefined>(
    parameters: SelectParameters<P, F, E>,
    options?: RequestOptions,
  ): PageRequest<SelectedPage<Page, F, E>, 'issues'>;
  (parameters: Shared, options?: RequestOptions): PageRequest<Page, 'issues'>;
  (
    ...args: Optional extends true
      ? [parameters?: P, options?: RequestOptions]
      : [parameters: P, options?: RequestOptions]
  ): PageRequest<Page, 'issues'>;
};
