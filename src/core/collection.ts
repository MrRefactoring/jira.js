type Callback<T, R> = (item: T, index: number) => R | PromiseLike<R>;
type Predicate<T> = Callback<T, boolean>;

export interface CollectionMethods<T> {
  all(): Promise<T[]>;
  toArray(): Promise<T[]>;
  first(): Promise<T | undefined>;
  count(): Promise<number>;
  concurrency(size: number): Collection<T>;
  take(size: number): Collection<T>;
  limit(size: number): Collection<T>;
  skip(size: number): Collection<T>;
  drop(size: number): Collection<T>;
  chunk(size: number): Collection<T[]>;
  takeWhile(test: Predicate<T>): Collection<T>;
  dropWhile(test: Predicate<T>): Collection<T>;
  map<R>(fn: Callback<T, R>): Collection<R>;
  filter<S extends T>(test: (item: T, index: number) => item is S): Collection<S>;
  filter(test: Predicate<T>): Collection<T>;
  flatMap<R>(fn: Callback<T, Iterable<R> | AsyncIterable<R>>): Collection<R>;
  find(test: Predicate<T>): Promise<T | undefined>;
  some(test: Predicate<T>): Promise<boolean>;
  every(test: Predicate<T>): Promise<boolean>;
  reduce<R>(fn: (value: R, item: T, index: number) => R | PromiseLike<R>, initial: R): Promise<R>;
  forEach(fn: Callback<T, unknown>): Promise<void>;
}

export type Collection<T> = CollectionMethods<T> & AsyncIterable<T> & PromiseLike<T[]>;

function validate(size: number, minimum = 1) {
  if (!Number.isSafeInteger(size) || size < minimum) {
    throw new RangeError(`Expected an integer >= ${minimum}`);
  }
}

async function* ordered<T, R>(source: AsyncIterable<T>, fn: Callback<T, R>, size: number) {
  const pending: Promise<{ item: T; result: R }>[] = [];
  let index = 0;

  for await (const item of source) {
    const position = index++;
    const task = Promise.resolve()
      .then(() => fn(item, position))
      .then(result => ({ item, result }));
    task.catch(() => undefined);
    pending.push(task);

    if (pending.length === size) {
      yield await pending.shift()!;
    }
  }

  for (const task of pending) {
    yield await task;
  }
}

export function collectionMethods<T>(source: AsyncIterable<T>, size = 1): CollectionMethods<T> {
  function derive<R>(iterate: () => AsyncIterator<R>, concurrency = size): Collection<R> {
    const iterable = { [Symbol.asyncIterator]: iterate };
    const methods = collectionMethods(iterable, concurrency);
    const then: PromiseLike<R[]>['then'] = (resolve, reject) => methods.all().then(resolve, reject);

    return { ...iterable, ...methods, then };
  }

  async function all() {
    const items: T[] = [];

    for await (const item of source) {
      items.push(item);
    }

    return items;
  }

  function take(n: number) {
    validate(n, 0);

    return derive(async function* () {
      if (!n) {
        return;
      }
      let left = n;

      for await (const item of source) {
        yield item;

        if (!--left) {
          return;
        }
      }
    });
  }

  function skip(n: number) {
    validate(n, 0);

    return derive(async function* () {
      let index = 0;

      for await (const item of source) {
        if (index++ >= n) {
          yield item;
        }
      }
    });
  }

  function filter<S extends T>(test: (item: T, index: number) => item is S): Collection<S>;
  function filter(test: Predicate<T>): Collection<T>;
  function filter(test: Predicate<T>) {
    return derive(async function* () {
      for await (const { item, result } of ordered(source, test, size)) {
        if (result) {
          yield item;
        }
      }
    });
  }

  return {
    all,
    toArray: all,
    take,
    limit: take,
    skip,
    drop: skip,
    filter,
    concurrency(n) {
      validate(n);

      return derive(() => source[Symbol.asyncIterator](), n);
    },
    chunk(n) {
      validate(n);

      return derive(async function* () {
        let group: T[] = [];

        for await (const item of source) {
          group.push(item);

          if (group.length === n) {
            yield group;
            group = [];
          }
        }

        if (group.length) {
          yield group;
        }
      });
    },
    takeWhile(test) {
      return derive(async function* () {
        for await (const { item, result } of ordered(source, test, size)) {
          if (!result) {
            return;
          }
          yield item;
        }
      });
    },
    dropWhile(test) {
      return derive(async function* () {
        let dropping = true;
        let index = 0;

        for await (const item of source) {
          if (dropping && (await test(item, index++))) {
            continue;
          }
          dropping = false;
          yield item;
        }
      });
    },
    map(fn) {
      return derive(async function* () {
        for await (const { result } of ordered(source, fn, size)) {
          yield result;
        }
      });
    },
    flatMap(fn) {
      return derive(async function* () {
        for await (const { result } of ordered(source, fn, size)) {
          yield* result;
        }
      });
    },
    async first() {
      for await (const item of source) {
        return item;
      }
    },
    async count() {
      let count = 0;

      for await (const item of source) {
        void item;
        count++;
      }

      return count;
    },
    async find(test) {
      for await (const { item, result } of ordered(source, test, size)) {
        if (result) {
          return item;
        }
      }
    },
    async some(test) {
      for await (const { result } of ordered(source, test, size)) {
        if (result) {
          return true;
        }
      }

      return false;
    },
    async every(test) {
      for await (const { result } of ordered(source, test, size)) {
        if (!result) {
          return false;
        }
      }

      return true;
    },
    async reduce(fn, initial) {
      let value = initial;
      let index = 0;

      for await (const item of source) {
        value = await fn(value, item, index++);
      }

      return value;
    },
    async forEach(fn) {
      for await (const item of ordered(source, fn, size)) {
        void item;
      }
    },
  };
}
