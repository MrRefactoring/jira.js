import type { Client } from './interfaces/index.js';
import type { SendRequestOptions } from './schemas/index.js';
import { jql, JqlBuilder, type JqlQuery, type JqlField, type JqlValue } from './jql.js';

export interface CustomField<Read, Write = Read> {
  readonly read: Read;
  readonly write: Write;
}

type Definition = string | { id: string } | { name: string } | { autoDiscover: true; boardId?: number };
export type FieldConfig<F extends object> = {
  customFields?: { [K in keyof F]: Definition };
  customFieldCache?: false | { ttl?: number };
};

type Value<T, Mode extends 'read' | 'write'> = T extends CustomField<unknown, unknown> ? T[Mode] : unknown;
type Values<F, M extends 'read' | 'write'> = string extends keyof F
  ? {}
  : { -readonly [K in keyof F]?: Value<F[K], M> };
type Fields<T, F, M extends 'read' | 'write'> = T extends object ? T & Values<F, M> : T;
export type WithFields<T, F> = keyof F extends never
  ? T
  : {
      [K in keyof T]: K extends 'fields' ? Fields<T[K], F, 'read'> : T[K];
    };
type Items<T, F> = T extends (infer I)[] ? WithFields<I, F>[] : T;
export type WithIssues<T, F> = keyof F extends never
  ? T
  : {
      [K in keyof T]: K extends 'issues' ? Items<T[K], F> : T[K];
    };
type Update<T, F> = T extends object
  ? T & {
      [K in keyof F]?: {
        set?: Value<F[K], 'write'>;
        add?: unknown;
        remove?: unknown;
        edit?: unknown;
        copy?: unknown;
      }[];
    }
  : T;
export type WriteFields<T, F> = keyof F extends never
  ? T
  : {
      [K in keyof T]: K extends 'fields'
        ? Fields<T[K], F, 'write'>
        : K extends 'update'
          ? Update<T[K], F>
          : K extends 'issueUpdates'
            ? WriteMany<T[K], F>
            : T[K];
    };
type WriteMany<T, F> = T extends (infer I)[] ? WriteFields<I, F>[] : T;

type Comparison<T> = (value: T) => JqlBuilder;
type TypedField<T> = Pick<ReturnType<typeof jql.field>, 'isEmpty' | 'isNotEmpty'> & {
  eq: Comparison<T>;
  ne: Comparison<T>;
  in: Comparison<readonly T[]>;
  notIn: Comparison<readonly T[]>;
} & (T extends number
    ? Record<'gt' | 'gte' | 'lt' | 'lte', Comparison<T>>
    : Record<'contains' | 'notContains', Comparison<T>>);
export type ClientField<F, K> = K extends keyof F
  ? NonNullable<Value<F[K], 'read'>> extends JqlValue
    ? TypedField<NonNullable<Value<F[K], 'read'>>>
    : ReturnType<typeof jql.field>
  : ReturnType<typeof jql.field>;
type Dict = Record<string, unknown>;
type Field = { id: string; name?: string; schema?: { custom?: string; type?: string } };
type Board = { estimation?: { type?: string; field?: { fieldId?: string } } };
const types: Record<string, string> = {
  sprint: 'gh-sprint',
  epicLink: 'gh-epic-link',
  epicName: 'gh-epic-label',
  epicStatus: 'gh-epic-status',
  epicColor: 'gh-epic-color',
  rank: 'gh-lexo-rank',
  storyPointEstimate: 'jsw-story-points',
};
const isRecord = (value: unknown): value is Dict => !!value && typeof value === 'object' && !Array.isArray(value);
const idPattern = /^customfield_\d+$/;
const resolvers = new WeakMap<Client, (name: string) => Promise<string>>();

export class CustomFieldResolutionError extends Error {
  constructor(
    readonly alias: string,
    readonly reason: 'missing' | 'ambiguous' | 'conflict' | 'invalid',
    readonly candidates: string[] = [],
  ) {
    super(`Cannot resolve field "${alias}" (${reason})`);
    this.name = 'CustomFieldResolutionError';
  }
}

function cached<T>(load: () => Promise<T>, ttl: number) {
  let current: Promise<T> | undefined;
  let expires = 0;

  return () => {
    if (current && Date.now() < expires) {
      return current;
    }
    expires = Infinity;
    const task = load();
    current = task;
    task.then(
      () => {
        if (current === task) {
          expires = Date.now() + ttl;
        }
      },
      () => {
        if (current === task) {
          current = undefined;
        }
      },
    );

    return task;
  };
}

async function mappedQuery(input: unknown, resolve: (name: string) => Promise<string>): Promise<unknown> {
  if (input instanceof JqlBuilder) {
    return mappedQuery(input.query, resolve);
  }

  if (!isRecord(input)) {
    return input;
  }
  const name = async (value: string) => {
    const id = await resolve(value);

    return id === value ? id : id.replace(/^customfield_(\d+)$/, 'cf[$1]');
  };
  const entries = await Promise.all(
    Object.entries(input).map(async ([key, value]) => {
      if (key === 'orderBy' && isRecord(value)) {
        return [
          key,
          Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => [await name(k), v]))),
        ];
      }

      if (key === 'field' && typeof value === 'string') {
        return [key, await name(value)];
      }

      if (Object.hasOwn(input, 'field')) {
        return [key, value];
      }

      if ((key === 'and' || key === 'or') && Array.isArray(value)) {
        return [key, await Promise.all(value.map(x => mappedQuery(x, resolve)))];
      }

      if (key === 'not') {
        return [key, await mappedQuery(value, resolve)];
      }

      return [await name(key), value];
    }),
  );
  const result = Object.fromEntries(entries);

  if (Object.keys(result).length !== entries.length) {
    throw new TypeError('Conflicting JQL fields');
  }

  return result;
}

export async function resolveJql(client: Client, value: string | JqlQuery | undefined) {
  const resolve = resolvers.get(client);

  if (!resolve || typeof value !== 'object') {
    return jql.stringify(value);
  }

  return jql.stringify((await mappedQuery(value, resolve)) as JqlQuery);
}

function omitAlias(selected: unknown, alias: string, spec: Definition) {
  return (
    Array.isArray(selected) &&
    selected.some(k => !k.startsWith('-') && !k.startsWith('*')) &&
    !selected.includes(alias) &&
    !selected.includes('*all') &&
    !selected.includes('*navigable') &&
    !(typeof spec === 'string' && idPattern.test(spec)) &&
    !(typeof spec !== 'string' && 'id' in spec)
  );
}
export function fieldClient<F extends object>(base: Client, config: FieldConfig<F>, server: boolean) {
  const definitions = new Map<string, Definition>(Object.entries(config.customFields ?? {}));
  const ttl = config.customFieldCache === false ? 0 : (config.customFieldCache?.ttl ?? 3600000);

  if (!Number.isFinite(ttl) || ttl < 0) {
    throw new RangeError('Invalid custom field cache TTL');
  }
  const loadFields = () =>
    cached(() => base.sendRequest<Field[]>({ url: '/rest/api/' + (server ? 2 : 3) + '/field', method: 'GET' }), ttl);
  let fields = loadFields();
  const boards = new Map<number, () => Promise<Board>>();
  function getBoard(board: number) {
    if (!Number.isSafeInteger(board) || board < 1) {
      throw new CustomFieldResolutionError('boardEstimate', 'invalid');
    }

    if (!boards.has(board)) {
      boards.set(
        board,
        cached(
          () =>
            base.sendRequest<Board>({
              url: '/rest/agile/1.0/board/' + board + '/configuration',
              method: 'GET',
            }),
          ttl,
        ),
      );
    }

    return boards.get(board)!();
  }
  async function resolve(alias: string) {
    const spec = definitions.get(alias);

    if (spec === undefined) {
      return alias;
    }
    let id: string | undefined;

    if (typeof spec === 'string') {
      id = spec;
    } else if ('id' in spec) {
      id = spec.id;
    }

    if (id !== undefined && idPattern.test(id)) {
      return id;
    }

    if (typeof spec !== 'string' && 'id' in spec) {
      throw new CustomFieldResolutionError(alias, 'invalid');
    }
    let name: string | undefined;

    if (typeof spec === 'string') {
      name = spec;
    } else if ('name' in spec) {
      name = spec.name;
    }
    const boardField = await boardEstimate(alias, spec);

    if (alias === 'boardEstimate' && boardField) {
      return boardField;
    }

    return matchField(alias, name, boardField);
  }

  async function boardEstimate(alias: string, spec: Definition) {
    let boardField: string | undefined;

    if (typeof spec !== 'string' && 'autoDiscover' in spec && spec.boardId !== undefined) {
      const board = spec.boardId;

      if (!Number.isSafeInteger(board) || board < 1) {
        throw new CustomFieldResolutionError(alias, 'invalid');
      }
      const { estimation } = await getBoard(board);

      if (estimation?.type === 'field') {
        boardField = estimation.field?.fieldId;
      }
    }

    return boardField;
  }

  async function matchField(alias: string, name?: string, boardField?: string) {
    if (!name && alias === 'boardEstimate') {
      throw new CustomFieldResolutionError(alias, 'missing');
    }
    const candidates = (await fields()).filter(field => {
      if (!idPattern.test(field.id)) {
        return false;
      }

      if (name !== undefined) {
        return field.name === name;
      }

      if (alias === 'storyPoints') {
        return field.schema?.type === 'number' && field.name === 'Story Points';
      }

      return Object.hasOwn(types, alias) && field.schema?.custom === 'com.pyxis.greenhopper.jira:' + types[alias];
    });

    if (boardField && candidates.some(field => field.id === boardField)) {
      return boardField;
    }

    if (candidates.length !== 1) {
      throw new CustomFieldResolutionError(
        alias,
        candidates.length ? 'ambiguous' : 'missing',
        candidates.map(x => x.id),
      );
    }

    return candidates[0].id;
  }

  async function mapFields(input: Dict) {
    const result: Dict = { ...input };
    await Promise.all(
      Object.keys(input)
        .filter(key => definitions.has(key))
        .map(async alias => {
          const id = await resolve(alias);

          if (id === alias) {
            return;
          }

          if (Object.hasOwn(result, id)) {
            throw new CustomFieldResolutionError(alias, 'conflict', [id]);
          }
          result[id] = input[alias];
          delete result[alias];
        }),
    );

    return result;
  }

  async function mapParams(input: Dict): Promise<Dict> {
    const out = { ...input };
    const selection = input.fields;

    if (typeof selection === 'string' || Array.isArray(selection)) {
      const names = typeof selection === 'string' ? selection.split(',') : selection;
      const keys = await Promise.all(
        names.map(async key => {
          if (typeof key !== 'string') {
            return key;
          }
          const field = key.trim();

          if (field.startsWith('-')) {
            return '-' + (await resolve(field.slice(1)));
          }

          return resolve(field);
        }),
      );
      out.fields = typeof selection === 'string' ? keys.join(',') : keys;
    } else if (isRecord(selection)) {
      out.fields = await mapFields(selection);
    }

    if (isRecord(input.update)) {
      const update = await mapFields(input.update);

      if (isRecord(out.fields)) {
        for (const id of Object.keys(update)) {
          if (Object.hasOwn(out.fields, id)) {
            throw new CustomFieldResolutionError(id, 'conflict', [id]);
          }
        }
      }
      out.update = update;
    }

    if (Array.isArray(input.issueUpdates)) {
      out.issueUpdates = await Promise.all(input.issueUpdates.map(mapParams));
    }

    return out;
  }

  async function decorate(issue: unknown, aliases: Map<string, Promise<string | undefined>>) {
    if (!isRecord(issue) || !isRecord(issue.fields)) {
      return;
    }
    const data = issue.fields;

    if (!Object.keys(data).some(key => idPattern.test(key))) {
      return;
    }
    await Promise.all(
      [...aliases].map(async ([alias, resolved]) => {
        if (alias in data) {
          return;
        }
        const id = await resolved;

        if (!id || !Object.hasOwn(data, id)) {
          return;
        }
        Object.defineProperty(data, alias, {
          configurable: true,
          get: () => data[id],
          set: value => {
            data[id] = value;
          },
        });
      }),
    );
  }

  async function applyAliases<T>(response: T, options: SendRequestOptions<T>) {
    const issues = isRecord(response) && Array.isArray(response.issues) ? response.issues : [response];
    const selection = options.searchParams?.fields ?? (isRecord(options.body) ? options.body.fields : undefined);
    const selected = typeof selection === 'string' ? selection.split(',').map(x => x.trim()) : selection;
    const aliases = new Map<string, Promise<string | undefined>>();

    if (
      issues.some(
        item => isRecord(item) && isRecord(item.fields) && Object.keys(item.fields).some(key => idPattern.test(key)),
      )
    ) {
      for (const [alias, spec] of definitions) {
        if (omitAlias(selected, alias, spec)) {
          continue;
        }
        aliases.set(
          alias,
          resolve(alias).catch(() => undefined),
        );
      }
      await Promise.all(issues.map(issue => decorate(issue, aliases)));
    }
  }
  let client = base;

  if (definitions.size) {
    client = {
      host: base.host,
      async sendRequest<T>(options: SendRequestOptions<T>) {
        if (
          !/^\/rest\/(?:api\/[23]\/(?:issue(?:\/[^/]+(?:\/transitions)?)?|search(?:\/jql)?)|agile\/1\.0\/(?:issue\/[^/]+|(?:board|sprint|epic)\/[^/]+\/(?:issue|backlog|epic\/[^/]+\/issue)))$/.test(
            options.url,
          )
        ) {
          return base.sendRequest(options);
        }
        const request = { ...options };

        if (options.searchParams) {
          request.searchParams = await mapParams(options.searchParams);
        }

        if (isRecord(options.body) && Object.getPrototypeOf(options.body) === Object.prototype) {
          request.body = await mapParams(options.body);
        }
        options.signal?.throwIfAborted();
        const response = await base.sendRequest<T>(request);
        await applyAliases(response, options);

        return response;
      },
    };
    resolvers.set(client, resolve);
  }

  return {
    client,
    customFields: {
      resolve,
      async resolveStoryPoints(board: number) {
        const { estimation } = await getBoard(board);
        const id = estimation?.field?.fieldId;

        if (estimation?.type !== 'field' || !id || !idPattern.test(id)) {
          return false;
        }

        if (definitions.has('storyPoints')) {
          return (await resolve('storyPoints')) === id;
        }

        return (await fields()).some(
          field =>
            field.id === id &&
            field.schema?.type === 'number' &&
            (field.name === 'Story Points' || field.schema.custom === 'com.pyxis.greenhopper.jira:jsw-story-points'),
        );
      },
      refresh() {
        fields = loadFields();
        boards.clear();
      },
    },
    jql: {
      ...jql,
      field: <K extends JqlField | Extract<keyof F, string>>(name: K) => jql.field(name) as ClientField<F, K>,
      resolve: async (query: string | JqlQuery) => (await resolveJql(client, query))!,
    },
  };
}
