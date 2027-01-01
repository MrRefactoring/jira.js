import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export const baseline = '6.6.0';

type Entries = Record<string, { types: string; import: string } | string>;

function checkRuntimeExports(
  path: string,
  oldModule: Record<string, unknown>,
  newModule: Record<string, unknown>,
): void {
  const shape = (schema: unknown) => (schema as { shape?: object } | undefined)?.shape ?? {};

  for (const name of Object.keys(oldModule)) {
    if (!Object.hasOwn(newModule, name)) {
      throw new Error(`Missing runtime export ${path}.${name}`);
    }

    if (!path.endsWith('/models') && !path.endsWith('/parameters')) {
      continue;
    }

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
  const helpers = ['issueOperations', 'querySearch', 'issueSearch', 'issueSelection', 'collection'];

  for (const helper of helpers) {
    const declaration = (dir: string) => readFileSync(join(dir, 'dist/core', helper + '.d.ts'), 'utf8');

    if (declaration(previous) !== declaration(current)) {
      throw new Error(`Review the public builder declarations in ${helper}.d.ts before comparing type arguments`);
    }
  }

  for (const [version, pkg] of [
    ['Old', 'jira-baseline'],
    ['New', 'jira.js'],
  ]) {
    const core = `./node_modules/${pkg}/dist/core`;
    lines.push(
      `type ${version}Operation<T> = T extends import('${core}/issueOperations.js').IssueOperation<infer I, infer R> ? [I, R] : T;`,
      `type ${version}Search<T> = T extends import('${core}/querySearch.js').QuerySearch<infer I, infer E extends boolean> ? [I, E] : T;`,
    );
  }
  let methods = 0;

  for (const [path, entry] of Object.entries(before)) {
    const next = after[path];

    if (!next) {
      throw new Error(`Missing package export ${path}`);
    }

    if (typeof entry === 'string') {
      continue;
    }

    if (typeof next === 'string') {
      throw new Error(`Missing typed export ${path}`);
    }

    const source = program.getSourceFile(join(previous, entry.types))!;
    const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source)!);
    const suffix = path.slice(1);
    const oldModule = await import(pathToFileURL(join(previous, entry.import)).href);
    const newModule = await import(pathToFileURL(join(current, next.import)).href);
    checkRuntimeExports(path, oldModule, newModule);

    const names = symbols.map(s => `${s.name} as Export${lines.length}_${s.name}`);
    lines.push(`import type { ${names.join(', ')} } from 'jira.js${suffix}';`);

    if (path === '.' || path === './browser' || suffix.includes('/', 1)) {
      continue;
    }

    for (const symbol of symbols) {
      if (!/^create.+Client$/.test(symbol.name)) {
        continue;
      }
      const client = checker.getTypeOfSymbol(symbol).getCallSignatures()[0].getReturnType();

      for (const group of client.getProperties()) {
        for (const method of checker.getTypeOfSymbol(group).getProperties()) {
          if (!checker.getTypeOfSymbol(method).getCallSignatures().length) {
            continue;
          }
          const id = `${path.slice(2)}.${group.name}.${method.name}`;
          const groupType = (pkg: string) =>
            `ReturnType<typeof import('${pkg}${suffix}').${symbol.name}>['${group.name}']`;
          const signature = (pkg: string) => `${groupType(pkg)}['${method.name}']`;
          const result = (pkg: string, version: 'Old' | 'New') => {
            const value = `ReturnType<${signature(pkg)}>`;

            if (path === './cloud' || path === './server') {
              if (group.name === 'search' && method.name === 'where') {
                return `${version}Search<${groupType(pkg)}>`;
              }

              if (group.name === 'issue' || (group.name === 'issues' && method.name === 'create')) {
                return `${version}Operation<${value}>`;
              }
            }

            return value;
          };
          const oldType = signature('jira-baseline');
          const newType = signature('jira.js');
          const key = id.replaceAll('.', '_');
          lines.push(
            `const input_${key}: Check<Parameters<${oldType}>, Parameters<${newType}>, 'Review inputs of ${id}'> = true;`,
            `const result_${key}: Check<${result('jira.js', 'New')}, ${result('jira-baseline', 'Old')}, 'Review result of ${id}'> = true;`,
          );
          methods++;
        }
      }
    }
  }

  if (!methods) {
    throw new Error('No baseline methods found');
  }
  console.log(
    `[compatibility] Checking ${Object.keys(before).length} paths and ${methods} methods against ${baseline}.`,
  );

  return lines.join('\n');
}
