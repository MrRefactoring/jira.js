import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export const baseline = '6.5.0';

type Entries = Record<string, { types: string; import: string } | string>;

function checkRuntimeExports(
  path: string,
  oldModule: Record<string, unknown>,
  newModule: Record<string, unknown>,
): void {
  const shape = (schema: unknown) => (schema as { shape?: object } | undefined)?.shape ?? {};

  for (const name of Object.keys(oldModule)) {
    if (!Object.hasOwn(newModule, name)) throw new Error(`Missing runtime export ${path}.${name}`);
    if (!path.endsWith('/models') && !path.endsWith('/parameters')) continue;
    for (const field of Object.keys(shape(oldModule[name]))) {
      const id = `${path}.${name}.${field}`;
      if (!Object.hasOwn(shape(newModule[name]), field)) {
        throw new Error(`Missing schema field ${id}`);
      }
    }
  }
}

export async function compatibilityProbe(workspace: string): Promise<string> {
  const previous = join(workspace, 'node_modules/jira-baseline');
  const current = join(workspace, 'node_modules/jira.js');
  const entries = (dir: string): Entries => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).exports;
  const before = entries(previous);
  const after = entries(current);
  const program = ts.createProgram(
    Object.values(before).flatMap(entry => (typeof entry === 'string' ? [] : [join(previous, entry.types)])),
    { module: ts.ModuleKind.NodeNext, strict: true, skipLibCheck: true },
  );
  const checker = program.getTypeChecker();
  const lines = ['type Check<T, U, Name> = [T] extends [U] ? true : Name;'];
  lines.push('type NullableWindow<T> = { [K in keyof T]: K extends "maxResultWindow" ? T[K] | null : T[K] };');
  let methods = 0;
  for (const [path, entry] of Object.entries(before)) {
    const next = after[path];
    if (!next) throw new Error(`Missing package export ${path}`);
    if (typeof entry === 'string') continue;
    if (typeof next === 'string') throw new Error(`Missing typed export ${path}`);

    const source = program.getSourceFile(join(previous, entry.types))!;
    const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source)!);
    const suffix = path.slice(1);
    const oldModule = await import(pathToFileURL(join(previous, entry.import)).href);
    const newModule = await import(pathToFileURL(join(current, next.import)).href);
    checkRuntimeExports(path, oldModule, newModule);

    const names = symbols.map(s => `${s.name} as Export${lines.length}_${s.name}`);
    lines.push(`import type { ${names.join(', ')} } from 'jira.js${suffix}';`);
    if (path === '.' || path === './browser' || suffix.includes('/', 1)) continue;
    for (const symbol of symbols) {
      if (!/^create.+Client$/.test(symbol.name)) continue;
      const client = checker.getTypeOfSymbol(symbol).getCallSignatures()[0].getReturnType();
      for (const group of client.getProperties()) {
        for (const method of checker.getTypeOfSymbol(group).getProperties()) {
          if (!checker.getTypeOfSymbol(method).getCallSignatures().length) continue;
          const id = `${path.slice(2)}.${group.name}.${method.name}`;
          const signature = (pkg: string) =>
            `ReturnType<typeof import('${pkg}${suffix}').${symbol.name}>['${group.name}']['${method.name}']`;
          const oldType = signature('jira-baseline');
          const searchPage =
            path === './server' &&
            [
              'board.getIssuesForBacklog',
              'board.getIssuesWithoutEpicForBoard',
              'board.getIssuesForBoardEpic',
              'board.getIssuesForBoard',
              'board.getIssuesForBoardSprint',
              'epic.getIssuesWithoutEpic',
              'epic.getIssuesForEpic',
              'sprint.getIssuesForSprint',
              'issueSearch.search',
              'issueSearch.searchUsingSearchRequest',
            ].includes(`${group.name}.${method.name}`);
          let expectedResult = `ReturnType<${oldType}>`;
          if (searchPage) expectedResult = `Promise<NullableWindow<Awaited<${expectedResult}>>>`;
          if (id === 'cloud.screenTabs.getTabsForScreens') {
            expectedResult =
              "import('jira.js').PaginatedResponse<import('jira.js/cloud/models').ScreenTabPage, import('jira.js/cloud/models').ScreenTabSummary>";
          }
          const newType = signature('jira.js');
          const key = id.replaceAll('.', '_');
          lines.push(
            `const input_${key}: Check<Parameters<${oldType}>, Parameters<${newType}>, 'Review inputs of ${id}'> = true;`,
            `const result_${key}: Check<ReturnType<${newType}>, ${expectedResult}, 'Review result of ${id}'> = true;`,
          );
          methods++;
        }
      }
    }
  }
  if (!methods) throw new Error('No baseline methods found');
  console.log(
    `[compatibility] Checking ${Object.keys(before).length} paths and ${methods} methods against ${baseline}.`,
  );

  return lines.join('\n');
}
