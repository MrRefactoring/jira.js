import { z } from 'zod';

const comparisons = {
  eq: '=',
  ne: '!=',
  gt: '>',
  gte: '>=',
  lt: '<',
  lte: '<=',
  contains: '~',
  notContains: '!~',
} satisfies Record<Exclude<keyof JqlCondition, 'in' | 'notIn' | 'isEmpty'>, string>;

export type JqlStandardField =
  | 'assignee'
  | 'attachments'
  | 'category'
  | 'comment'
  | 'component'
  | 'created'
  | 'creator'
  | 'description'
  | 'due'
  | 'dueDate'
  | 'environment'
  | 'filter'
  | 'hierarchyLevel'
  | 'fixVersion'
  | 'id'
  | 'issue'
  | 'issueKey'
  | 'issuetype'
  | 'key'
  | 'labels'
  | 'lastViewed'
  | 'level'
  | 'parent'
  | 'priority'
  | 'project'
  | 'reporter'
  | 'resolution'
  | 'resolved'
  | 'sprint'
  | 'status'
  | 'statusCategory'
  | 'summary'
  | 'text'
  | 'timeSpent'
  | 'updated'
  | 'voter'
  | 'watcher'
  | 'worklogAuthor'
  | 'worklogComment'
  | 'worklogDate';
export type JqlField = JqlStandardField | (string & {});
export type JqlFunction =
  | 'currentUser'
  | 'currentLogin'
  | 'membersOf'
  | 'lastLogin'
  | 'now'
  | 'startOfDay'
  | 'endOfDay'
  | 'startOfWeek'
  | 'endOfWeek'
  | 'startOfMonth'
  | 'endOfMonth'
  | 'startOfYear'
  | 'endOfYear'
  | 'openSprints'
  | 'closedSprints'
  | 'futureSprints'
  | 'linkedIssues'
  | 'latestReleasedVersion'
  | 'earliestUnreleasedVersion'
  | 'releasedVersions'
  | 'unreleasedVersions'
  | (string & {});
export type JqlLiteral = string | number;
export type JqlValue = JqlLiteral | { func: JqlFunction; args?: readonly JqlLiteral[] };
export type JqlCondition = {
  eq?: JqlValue;
  ne?: JqlValue;
  gt?: JqlValue;
  gte?: JqlValue;
  lt?: JqlValue;
  lte?: JqlValue;
  contains?: JqlValue;
  notContains?: JqlValue;
  in?: readonly JqlValue[];
  notIn?: readonly JqlValue[];
  isEmpty?: boolean;
};
export type JqlOrder = Readonly<Partial<Record<JqlField, 'asc' | 'desc' | 'ASC' | 'DESC'>>>;

export interface JqlObject extends Partial<Record<JqlStandardField, JqlValue | JqlCondition>> {
  field?: never;
  readonly [field: string]: JqlValue | JqlCondition | readonly JqlQuery[] | JqlQuery | JqlOrder | undefined;
  and?: readonly JqlClause[];
  or?: readonly JqlClause[];
  not?: JqlClause;
  orderBy?: JqlOrder;
}

export type JqlExpression = JqlObject | (JqlCondition & { field: JqlField; orderBy?: JqlOrder });

export type JqlClause = (JqlExpression & { orderBy?: never }) | JqlBuilder;

export type JqlOrderedQuery = Pick<JqlBuilder, 'orderBy' | 'orderByDesc' | 'toString'>;

export type JqlQuery = JqlExpression | JqlOrderedQuery;

export class JqlBuilder {
  constructor(readonly query: JqlExpression) {}

  and(other: JqlClause): JqlBuilder {
    return new JqlBuilder({ and: [this, other] });
  }

  or(other: JqlClause): JqlBuilder {
    return new JqlBuilder({ or: [this, other] });
  }

  not(): JqlBuilder {
    return new JqlBuilder({ not: this });
  }

  orderBy(name: JqlField, direction: NonNullable<JqlOrder[string]> = 'asc'): JqlOrderedQuery {
    return new JqlBuilder({
      ...this.query,
      orderBy: {
        ...this.query.orderBy,
        [name]: direction,
      },
    });
  }

  orderByDesc(name: JqlField): JqlOrderedQuery {
    return this.orderBy(name, 'desc');
  }

  toString(): string {
    return stringify(this);
  }
}

function builderField(name: JqlField) {
  const compare = (condition: JqlCondition) => new JqlBuilder({ field: name, ...condition });

  return {
    eq: (value: JqlValue) => compare({ eq: value }),
    ne: (value: JqlValue) => compare({ ne: value }),
    gt: (value: JqlValue) => compare({ gt: value }),
    gte: (value: JqlValue) => compare({ gte: value }),
    lt: (value: JqlValue) => compare({ lt: value }),
    lte: (value: JqlValue) => compare({ lte: value }),
    contains: (value: JqlValue) => compare({ contains: value }),
    notContains: (value: JqlValue) => compare({ notContains: value }),
    in: (values: readonly JqlValue[]) => compare({ in: values }),
    notIn: (values: readonly JqlValue[]) => compare({ notIn: values }),
    isEmpty: () => compare({ isEmpty: true }),
    isNotEmpty: () => compare({ isEmpty: false }),
  };
}

export const jql = {
  field: builderField,
  stringify,
  func: (func: JqlFunction, ...args: JqlLiteral[]) => ({ func, args }),
};

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && [Object.prototype, null].includes(Object.getPrototypeOf(value));
}

function field(name: string) {
  if (!name.trim()) {
    throw new TypeError('Expected a non-empty JQL field name');
  }

  if (/^(?:and|or|not|order|by|in|is|empty|was|changed)$/i.test(name)) {
    return JSON.stringify(name);
  }

  return /^(?:[a-zA-Z][a-zA-Z0-9_]*|cf\[\d+\])$/.test(name) ? name : JSON.stringify(name);
}

function literal(value: unknown): string {
  if (typeof value === 'string') {
    return JSON.stringify(value);
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }
  throw new TypeError('Expected a JQL string or finite number');
}

function operand(value: unknown): string {
  if (!object(value)) {
    return literal(value);
  }
  const { func, args = [] } = value;

  if (
    typeof func !== 'string' ||
    !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(func) ||
    !Array.isArray(args) ||
    Object.keys(value).some(key => key !== 'func' && key !== 'args')
  ) {
    throw new TypeError('Invalid JQL function');
  }

  return func + '(' + Array.from(args, literal).join(', ') + ')';
}

function comparison(name: string, key: string, value: unknown): string {
  if (Object.hasOwn(comparisons, key)) {
    return name + ' ' + comparisons[key as keyof typeof comparisons] + ' ' + operand(value);
  }

  if (key === 'isEmpty' && typeof value === 'boolean') {
    return name + (value ? ' IS EMPTY' : ' IS NOT EMPTY');
  }

  if (key === 'in' || key === 'notIn') {
    if (!Array.isArray(value) || !value.length) {
      throw new TypeError('Expected a non-empty JQL list');
    }

    return name + (key === 'in' ? ' IN (' : ' NOT IN (') + Array.from(value, operand).join(', ') + ')';
  }
  throw new TypeError('Unknown or invalid JQL operator: ' + key);
}

function renderOrder(value: unknown, root: boolean): string {
  if (!root || !object(value) || !Object.keys(value).length) {
    throw new TypeError('Invalid JQL orderBy');
  }
  const fields = Object.entries(value).map(([name, direction]) => {
    if (direction !== 'asc' && direction !== 'desc' && direction !== 'ASC' && direction !== 'DESC') {
      throw new TypeError('Invalid JQL sort direction');
    }

    return field(name) + ' ' + direction.toUpperCase();
  });

  return ' ORDER BY ' + fields.join(', ');
}

function renderGroup(key: 'and' | 'or', value: unknown, grouped: boolean): string {
  if (!Array.isArray(value) || !value.length) {
    throw new TypeError('Expected a non-empty JQL group');
  }
  const group = Array.from(value, child => clause(child)).join(key === 'and' ? ' AND ' : ' OR ');

  return key === 'or' && !grouped ? '(' + group + ')' : group;
}

function clause(query: unknown, root = false, grouped = false): string {
  if (query instanceof JqlBuilder) {
    return clause(query.query, root, grouped);
  }

  if (!object(query)) {
    throw new TypeError('Expected a JQL query object');
  }
  const explicit = Object.hasOwn(query, 'field');

  if (explicit && typeof query.field !== 'string') {
    throw new TypeError('Invalid JQL field');
  }
  const parts: string[] = [];
  let order = '';

  for (const [key, value] of Object.entries(query)) {
    if (key === 'orderBy') {
      order = renderOrder(value, root);
    } else if (explicit) {
      if (key !== 'field') {
        parts.push(comparison(field(query.field as string), key, value));
      }
    } else if (key === 'and' || key === 'or') {
      parts.push(renderGroup(key, value, grouped && Object.keys(query).length === 1));
    } else if (key === 'not') {
      parts.push('NOT (' + clause(value, false, true) + ')');
    } else if (object(value) && !Object.hasOwn(value, 'func')) {
      if (!Object.keys(value).length) {
        throw new TypeError('Empty JQL condition');
      }

      for (const [operator, arg] of Object.entries(value)) {
        parts.push(comparison(field(key), operator, arg));
      }
    } else {
      parts.push(comparison(field(key), 'eq', value));
    }
  }

  if (!parts.length) {
    throw new TypeError('Expected at least one JQL condition');
  }

  return parts.join(' AND ') + order;
}

function stringify(query: JqlQuery | string): string;
function stringify(query: JqlQuery | string | undefined): string | undefined;
function stringify(query: JqlQuery | string | undefined): string | undefined {
  return typeof query === 'string' || query === undefined ? query : clause(query, true);
}

export const JqlInputSchema = z.union([
  z.string(),
  z.custom<JqlQuery>(value => {
    try {
      clause(value, true);

      return true;
    } catch {
      return false;
    }
  }),
]);
