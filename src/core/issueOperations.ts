import type { RequestOptions } from './schemas/index.js';
import type { AttachmentInput } from './formData/index.js';
import type { IssueSelection, SelectedIssue } from './issueSelection.js';

type Params = Record<string, unknown>;
type Selection = { fields?: readonly string[]; expand?: readonly string[] };
type Options = RequestOptions & { timeout?: number };
type Read<I> = (key: string, selection: Selection, options: RequestOptions) => Promise<I>;
type Run<R> = (options: RequestOptions) => Promise<R>;
type Edit = { fields?: Params; update?: Record<string, Params[]> };
type Step = {
  clone(): Step;
  readonly operation: string;
  readonly issueIdOrKey: string;
  withoutResult(options?: Options): Promise<unknown>;
};
type Results<S extends readonly Step[]> = { [K in keyof S]: Awaited<ReturnType<S[K]['withoutResult']>> };
type Settled<S extends readonly Step[]> = {
  [K in keyof S]: PromiseSettledResult<Awaited<ReturnType<S[K]['withoutResult']>>>;
};

function scope(options: Options): RequestOptions {
  if (options.timeout === undefined) {
    return options;
  }
  const timeout = AbortSignal.timeout(options.timeout);

  return { signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout };
}

export class SequenceError extends Error {
  constructor(
    readonly operation: string,
    readonly index: number,
    readonly completed: readonly unknown[],
    cause: unknown,
  ) {
    super(`Sequence failed at operation ${index} (${operation})`, { cause });
    this.name = 'SequenceError';
  }
}

export class IssueRefreshError<I = unknown, R = unknown> extends Error {
  constructor(
    readonly issueIdOrKey: string,
    readonly writeResult: R,
    cause: unknown,
    readonly refresh: (options?: Options) => Promise<I>,
  ) {
    super(`Issue ${issueIdOrKey} was updated but could not be read`, { cause });
    this.name = 'IssueRefreshError';
  }
}

export class IssueOperation<
  I,
  R,
  F extends IssueSelection = undefined,
  E extends IssueSelection = undefined,
> implements PromiseLike<SelectedIssue<I, F, E>> {
  private result?: Promise<SelectedIssue<I, F, E>>;
  private write?: Promise<R>;
  private active?: RequestOptions;

  constructor(
    readonly issueIdOrKey: string,
    readonly operation: string,
    protected read: Read<I>,
    private run: Run<R>,
    private selection: Selection = {},
    private options: Options = {},
    private identify?: (value: R) => string,
  ) {}

  private copy<A extends IssueSelection, B extends IssueSelection>(selection: Selection, options = this.options) {
    return new IssueOperation<I, R, A, B>(
      this.issueIdOrKey,
      this.operation,
      this.read,
      this.run,
      selection,
      options,
      this.identify,
    );
  }

  clone() {
    return this.copy<F, E>(this.selection);
  }

  select<const T extends readonly string[]>(...fields: T) {
    return this.copy<T, E>({ ...this.selection, fields });
  }

  expand<const T extends readonly string[]>(...expand: T) {
    return this.copy<F, T>({ ...this.selection, expand });
  }

  withOptions(options: Options) {
    return this.copy<F, E>(this.selection, options);
  }

  withoutResult(options?: Options) {
    this.active ??= scope(options ?? this.options);
    const active = this.active;

    return (this.write ??= Promise.resolve().then(() => {
      active.signal?.throwIfAborted();

      return this.run(active);
    }));
  }

  private async execute() {
    const value = await this.withoutResult();
    const key = this.identify?.(value) ?? this.issueIdOrKey;
    const refresh = async (options: Options = {}) => {
      const current = scope(options);
      current.signal?.throwIfAborted();

      return (await this.read(key, this.selection, current)) as SelectedIssue<I, F, E>;
    };

    try {
      return await refresh(this.active);
    } catch (cause) {
      throw new IssueRefreshError(key, value, cause, refresh);
    }
  }

  then<A = SelectedIssue<I, F, E>, B = never>(
    ok?: ((result: SelectedIssue<I, F, E>) => A | PromiseLike<A>) | null,
    fail?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ) {
    return (this.result ??= this.execute()).then(ok, fail);
  }
}

export class IssueEdit<I, W extends object, D> extends IssueOperation<I, void> {
  constructor(
    key: string,
    private getIssue: Read<I>,
    private send: (payload: Edit, options: RequestOptions) => Promise<void>,
    private payload: Edit = {},
  ) {
    super(key, 'edit', getIssue, options => send(payload, options));
  }

  build(): Edit {
    return structuredClone(this.payload);
  }

  private next(payload: Edit): IssueEdit<I, W, D> {
    return new IssueEdit(this.issueIdOrKey, this.getIssue, this.send, payload);
  }

  private set(fields: Params) {
    for (const key of Object.keys(fields)) {
      if (this.payload.update?.[key]) {
        throw new TypeError('Conflicting field: ' + key);
      }
    }

    return this.next({
      ...this.payload,
      fields: {
        ...this.payload.fields,
        ...fields,
      },
    });
  }

  private change(key: string, action: 'add' | 'remove', values: unknown[]) {
    if (!values.length || Object.hasOwn(this.payload.fields ?? {}, key)) {
      throw new TypeError('Invalid update: ' + key);
    }
    const update = this.payload.update;
    const operations = [...(update?.[key] ?? []), ...values.map(value => ({ [action]: value }))];

    return this.next({
      ...this.payload,
      update: {
        ...update,
        [key]: operations,
      },
    });
  }

  setFields(fields: W) {
    return this.set(Object.fromEntries(Object.entries(fields)));
  }

  setSummary(summary: string) {
    return this.set({ summary });
  }

  setDescription(description: D) {
    return this.set({ description });
  }

  setDueDate(duedate: string | null) {
    return this.set({ duedate });
  }

  setPriority(priority: string | { id: string } | { name: string }) {
    return this.set({ priority: typeof priority === 'string' ? { name: priority } : priority });
  }

  setLabels(...labels: string[]) {
    return this.set({ labels });
  }

  addLabels(...labels: string[]) {
    return this.change('labels', 'add', labels);
  }

  removeLabels(...labels: string[]) {
    return this.change('labels', 'remove', labels);
  }

  setComponents(...names: string[]) {
    return this.set({ components: names.map(name => ({ name })) });
  }

  addComponents(...names: string[]) {
    return this.change(
      'components',
      'add',
      names.map(name => ({ name })),
    );
  }

  removeComponents(...names: string[]) {
    return this.change(
      'components',
      'remove',
      names.map(name => ({ name })),
    );
  }

  override clone() {
    return this.next(this.build());
  }
}

export class IssueSequence<I, S extends readonly Step[]> extends IssueOperation<I, Results<S>> {
  constructor(
    key: string,
    read: Read<I>,
    private steps: S,
  ) {
    if (steps.some(step => step.issueIdOrKey !== key)) {
      throw new TypeError('All operations must target the same issue');
    }
    super(key, 'sequence', read, async options => {
      const results: unknown[] = [];

      for (const step of steps) {
        options.signal?.throwIfAborted();

        try {
          results.push(await step.withoutResult(options));
        } catch (cause) {
          options.signal?.throwIfAborted();
          throw new SequenceError(step.operation, results.length, results, cause);
        }
      }

      return results as Results<S>;
    });
  }

  override clone() {
    return new IssueSequence(this.issueIdOrKey, this.read, this.steps.map(step => step.clone()) as unknown as S);
  }

  async settled(options: Options = {}) {
    const current = scope(options);
    const results: PromiseSettledResult<unknown>[] = [];

    for (const step of this.steps) {
      current.signal?.throwIfAborted();

      try {
        results.push({ status: 'fulfilled', value: await step.withoutResult(current) });
      } catch (reason) {
        current.signal?.throwIfAborted();
        results.push({ status: 'rejected', reason });
      }
    }

    return results as Settled<S>;
  }
}

type Actions<I, C, A, Comment, Create, Created> = {
  read: Read<I>;
  edit(key: string, payload: Edit, options: RequestOptions): Promise<void>;
  create(payload: Create, options: RequestOptions): Promise<Created>;
  createdKey(result: Created): string;
  assign(key: string, user: string | null, options: RequestOptions): Promise<void>;
  current(options: RequestOptions): Promise<string>;
  transition(key: string, id: string, options: RequestOptions): Promise<void>;
  vote(key: string, add: boolean, options: RequestOptions): Promise<void>;
  watch(key: string, user: string, add: boolean, options: RequestOptions): Promise<void>;
  comment(key: string, body: C, options: RequestOptions): Promise<Comment>;
  attachment(key: string, file: AttachmentInput | AttachmentInput[], options: RequestOptions): Promise<A>;
  link(key: string, other: string, name: string, options: RequestOptions): Promise<void>;
  unlink(linkId: string, options: RequestOptions): Promise<void>;
  sprint(key: string, id: number, options: RequestOptions): Promise<unknown>;
  backlog(key: string, options: RequestOptions): Promise<unknown>;
  epic(key: string, epic: string | null, options: RequestOptions): Promise<unknown>;
  points(key: string, board: number, value: number, options: RequestOptions): Promise<unknown>;
};

export function issueTools<I, W extends object, D, C, A, Comment, Create, Created>(
  actions: Actions<I, C, A, Comment, Create, Created>,
) {
  function issue(key: string) {
    if (!key.trim()) {
      throw new TypeError('An issue key or ID is required');
    }
    const edit = new IssueEdit<I, W, D>(key, actions.read, (payload, options) => actions.edit(key, payload, options));
    const op = <T>(name: string, run: Run<T>) => new IssueOperation(key, name, actions.read, run);
    const get = (options: Options = {}) => actions.read(key, {}, scope(options));
    const selected = <const T extends readonly string[]>(...fields: T) => ({
      get: (options: Options = {}) =>
        actions.read(key, { fields }, scope(options)) as Promise<SelectedIssue<I, T, undefined>>,
    });

    return {
      get,
      select: selected,
      then: <X = I, Y = never>(
        ok?: ((value: I) => X | PromiseLike<X>) | null,
        fail?: ((reason: unknown) => Y | PromiseLike<Y>) | null,
      ) => get().then(ok, fail),
      setFields: edit.setFields.bind(edit),
      setSummary: edit.setSummary.bind(edit),
      setDescription: edit.setDescription.bind(edit),
      setPriority: edit.setPriority.bind(edit),
      setDueDate: edit.setDueDate.bind(edit),
      setLabels: edit.setLabels.bind(edit),
      addLabels: edit.addLabels.bind(edit),
      removeLabels: edit.removeLabels.bind(edit),
      setComponents: edit.setComponents.bind(edit),
      addComponents: edit.addComponents.bind(edit),
      removeComponents: edit.removeComponents.bind(edit),
      assign: (user: string) => op('assign', o => actions.assign(key, user, o)),
      unassign: () => op('unassign', o => actions.assign(key, null, o)),
      assignToMe: () => op('assignToMe', async o => actions.assign(key, await actions.current(o), o)),
      transition: (id: string) => op('transition', o => actions.transition(key, id, o)),
      watch: (user?: string) => op('watch', async o => actions.watch(key, user ?? (await actions.current(o)), true, o)),
      unwatch: (user?: string) =>
        op('unwatch', async o => actions.watch(key, user ?? (await actions.current(o)), false, o)),
      vote: () => op('vote', o => actions.vote(key, true, o)),
      unvote: () => op('unvote', o => actions.vote(key, false, o)),
      addComment: (body: C) => op('addComment', o => actions.comment(key, body, o)),
      addAttachment: (file: AttachmentInput | AttachmentInput[]) =>
        op('addAttachment', o => actions.attachment(key, file, o)),
      link: (other: string, name: string) => op('link', o => actions.link(key, other, name, o)),
      unlink: (linkId: string) => op('unlink', o => actions.unlink(linkId, o)),
      moveToSprint: (id: number) => op('moveToSprint', o => actions.sprint(key, id, o)),
      moveToBacklog: () => op('moveToBacklog', o => actions.backlog(key, o)),
      moveToEpic: (epic: string) => op('moveToEpic', o => actions.epic(key, epic, o)),
      removeFromEpic: () => op('removeFromEpic', o => actions.epic(key, null, o)),
      setStoryPoints: (value: number, boardId: number) =>
        op('setStoryPoints', o => actions.points(key, boardId, value, o)),
      sequence: <const S extends readonly Step[]>(...steps: S) => new IssueSequence(key, actions.read, steps),
    };
  }
  const create = (payload: Create) =>
    new IssueOperation(
      '',
      'create',
      actions.read,
      options => actions.create(payload, options),
      {},
      {},
      actions.createdKey,
    );

  return { issue, create };
}
