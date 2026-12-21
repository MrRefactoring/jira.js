import type { RequestOptions } from './schemas/index.js';

export interface Resource<T> extends PromiseLike<T> {
  get(options?: RequestOptions): Promise<T>;
}

export function resource<T>(get: (options?: RequestOptions) => Promise<T>): Resource<T> {
  const then: PromiseLike<T>['then'] = (ok, fail) => get().then(ok, fail);

  return { get, then };
}
