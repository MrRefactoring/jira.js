import { appendFileSync } from 'node:fs';

const OUTPUT = process.env.LIVE_COVERAGE_OUTPUT;

const calls: string[] = [];

function requestUrl(input: RequestInfo | URL) {
  if (typeof input === 'string') {
    return input;
  }

  return input instanceof URL ? input.href : input.url;
}

if (OUTPUT) {
  const original = globalThis.fetch;

  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = requestUrl(input);
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();

    try {
      calls.push(`${method} ${new URL(url).pathname}`);
    } catch {
    }

    return original(input, init);
  };
}

export function flushRecordedCalls(): void {
  if (!OUTPUT || calls.length === 0) {
    return;
  }

  appendFileSync(OUTPUT, `${calls.join('\n')}\n`, 'utf8');
  calls.length = 0;
}
