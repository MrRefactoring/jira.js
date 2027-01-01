import type { RequestOptions } from './schemas/index.js';
import { retryDelay } from './retryDelay.js';

export class BulkOperationError<T = unknown> extends Error {
  constructor(readonly report: T) {
    super('Jira could not complete all requested operations');
    this.name = 'BulkOperationError';
  }
}

type Issue = { id?: string; key?: string };
type Batch<I> = { issues?: I[]; issueErrors?: { id?: string; errorMessage?: string }[] };
type Fetch<I> = (keys: string[], options: RequestOptions) => Promise<Batch<I>>;
const normalize = (key: string) => key.toUpperCase();

export function getMany<I extends Issue>(keys: readonly string[], fetch: Fetch<I>, options: RequestOptions = {}) {
  const input = keys.map(normalize);
  const unique = [...new Set(input)];
  let execution: Promise<PromiseSettledResult<I>[]> | undefined;

  async function run(): Promise<PromiseSettledResult<I>[]> {
    const results = new Map<string, I>();
    const errors = new Map<string, Error>();
    const execute = async (group: string[]) => {
      options.signal?.throwIfAborted();
      const page = await fetch(group, options);

      for (const error of page.issueErrors ?? []) {
        if (error.id) {
          errors.set(normalize(error.id), new Error(error.errorMessage ?? 'Issue unavailable'));
        }
      }

      for (const issue of page.issues ?? []) {
        if (issue.key) {
          results.set(normalize(issue.key), issue);
        }

        if (issue.id) {
          results.set(issue.id, issue);
        }
      }

      if (group.length === 1 && page.issues?.length === 1) {
        results.set(group[0], page.issues[0]);
      }

      return page;
    };

    for (let start = 0; start < unique.length; start += 100) {
      const group = unique.slice(start, start + 100);
      const page = await execute(group);

      if (group.length > 1 && page.issues?.length) {
        for (const key of group) {
          if (!results.has(key) && !errors.has(key) && !/^\d+$/.test(key)) {
            await execute([key]);
          }
        }
      }
    }

    return input.map((key, index) => {
      const issue = results.get(key);

      return issue
        ? { status: 'fulfilled', value: issue }
        : { status: 'rejected', reason: errors.get(key) ?? new Error('Issue unavailable: ' + keys[index]) };
    });
  }

  const settled = () => (execution ??= run());
  const all = async () => {
    const report = await settled();
    const values: I[] = [];

    for (const entry of report) {
      if (entry.status === 'rejected') {
        throw new BulkOperationError(report);
      }
      values.push(entry.value);
    }

    return values;
  };
  const then: PromiseLike<I[]>['then'] = (ok, fail) => all().then(ok, fail);

  return { then, settled, all };
}

type Progress = {
  status?: string;
  failedAccessibleIssues?: Record<string, string[]>;
  invalidOrInaccessibleIssueCount?: number;
};
type PollOptions = RequestOptions & { interval?: number; timeout?: number };

function pause(ms: number, signal?: AbortSignal) {
  signal?.throwIfAborted();

  return new Promise<void>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', abort, { once: true });
  });
}

export function progressTask<P extends Progress>(taskId: string, fetch: (options: RequestOptions) => Promise<P>) {
  if (!taskId) {
    throw new TypeError('Expected a task ID');
  }
  async function* progress(options: PollOptions = {}) {
    const interval = options.interval ?? 1000;

    if (!Number.isSafeInteger(interval) || interval < 0) {
      throw new RangeError('Invalid polling interval');
    }
    const signals = options.signal ? [options.signal] : [];

    if (options.timeout !== undefined) {
      signals.push(AbortSignal.timeout(options.timeout));
    }
    const signal = signals.length ? AbortSignal.any(signals) : undefined;

    for (;;) {
      signal?.throwIfAborted();
      const page = await fetch({ signal });

      if (
        !page.status ||
        !['ENQUEUED', 'RUNNING', 'CANCEL_REQUESTED', 'COMPLETE', 'FAILED', 'DEAD', 'CANCELLED'].includes(page.status)
      ) {
        throw new TypeError('Unknown Jira task status');
      }
      yield page;

      if (['COMPLETE', 'FAILED', 'DEAD', 'CANCELLED'].includes(page.status)) {
        return;
      }
      await pause(Math.max(interval, retryDelay.get(page) ?? 0), signal);
    }
  }
  async function settled(options?: PollOptions) {
    let last: P | undefined;

    for await (const page of progress(options)) {
      last = page;
    }

    return last!;
  }
  async function wait(options?: PollOptions) {
    const page = await settled(options);

    if (
      page.status !== 'COMPLETE' ||
      page.invalidOrInaccessibleIssueCount ||
      Object.keys(page.failedAccessibleIssues ?? {}).length
    ) {
      throw new BulkOperationError(page);
    }

    return page;
  }

  return {
    taskId,
    getProgress: (options: RequestOptions = {}) => fetch(options),
    progress,
    settled,
    wait,
    [Symbol.asyncIterator]: () => progress(),
  };
}
