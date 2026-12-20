import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export const baseline = '6.4.0';

const changedInputs = new Set(['cloud.issueCustomFieldContexts.setContextDefaultValues']);
const changedResults = new Set([
  'admin.workspaces.queryWorkspaces',
  'cloud.issueCustomFieldContexts.getContextDefaultValues',
  'server.board.getIssuesForBacklog',
  'server.board.getIssuesWithoutEpicForBoard',
  'server.board.getIssuesForBoardEpic',
  'server.board.getIssuesForBoard',
  'server.board.getIssuesForBoardSprint',
  'server.epic.getIssuesWithoutEpic',
  'server.epic.getIssuesForEpic',
  'server.issues.getAgileIssue',
  'server.issues.getIssue',
  'server.sprint.getIssuesForSprint',
  'server.issueSearch.search',
  'server.issueSearch.searchUsingSearchRequest',
  'serviceDeskServer.queues.getIssuesInQueue',
  'serviceDeskServer.queueSettings.getQueueSettingsOnProject',
]);

const removedFields = new Set([
  './cloud/models.AddIssueTypesToContextSchema.defaultValue',
  './cloud/models.CustomFieldContextDefaultValueMultipleVersionPickerSchema.versionOrder',
  './cloud/models.CustomFieldContextDefaultValueSingleVersionPickerSchema.versionOrder',
  './cloud/models.CustomFieldContextDefaultValuesUpdateSchema.defaultValues',
  './cloud/models.IssueTypeDefaultValueUpdateSchema.contextId',
  './cloud/models.WorkflowIdSchema.draft',
  './cloud/parameters.AddIssueTypesToContextSchema.defaultValue',
  './cloud/parameters.GetWorkflowTransitionRuleConfigurationsSchema.draft',
  './cloud/parameters.SetContextDefaultValuesSchema.defaultValues',
]);

type Entries = Record<string, { types: string; import: string } | string>;

function checkRuntimeExports(path: string, oldModule: Record<string, unknown>, newModule: Record<string, unknown>): void {
  const shape = (schema: unknown) => (schema as { shape?: object } | undefined)?.shape ?? {};

  for (const name of Object.keys(oldModule)) {
    if (!Object.hasOwn(newModule, name)) throw new Error(`Missing runtime export ${path}.${name}`);
    if (!path.endsWith('/models') && !path.endsWith('/parameters')) continue;
    for (const field of Object.keys(shape(oldModule[name]))) {
      const id = `${path}.${name}.${field}`;
      if (!Object.hasOwn(shape(newModule[name]), field) && !removedFields.has(id)) {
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
  const lines = ['type Check<T, U, Expected, Name> = ([T] extends [U] ? true : false) extends Expected ? true : Name;'];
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
          const newType = signature('jira.js');
          const key = id.replaceAll('.', '_');
          lines.push(
            `const input_${key}: Check<Parameters<${oldType}>, Parameters<${newType}>, ${!changedInputs.has(id)}, 'Review inputs of ${id}'> = true;`,
            `const result_${key}: Check<ReturnType<${newType}>, ReturnType<${oldType}>, ${!changedResults.has(id)}, 'Review result of ${id}'> = true;`,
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
