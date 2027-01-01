import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createCloudClient } from '#/cloud/createCloudClient';
import { WorkflowIdSchema, type WorkflowId } from '#/cloud/models/workflowId';
import {
  GetWorkflowTransitionRuleConfigurationsSchema,
  type GetWorkflowTransitionRuleConfigurations,
} from '#/cloud/parameters/getWorkflowTransitionRuleConfigurations';
import { ApiError, createClient, type SendRequestOptions } from '#/core';

const host = 'https://example.atlassian.net';
const path = '/rest/api/3/workflow/rule/config';
const page = { values: [{ workflowId: { name: 'Published' } }], startAt: 2, maxResults: 1, total: 3, isLast: true };
const response = { updateResults: [] };

function setup() {
  const requests: SendRequestOptions[] = [];
  const fetch = vi.fn<typeof globalThis.fetch>(async (_url, init) =>
    Response.json(init?.method === 'GET' ? page : response),
  );
  const transport = createClient({ host, fetch, onSchemaMismatch: 'throw' });
  const rules = createCloudClient({
    sendRequest(options) {
      requests.push(options);

      return transport.sendRequest(options);
    },
  }).workflowTransitionRules;

  return { rules, fetch, requests };
}

type RuleOperations = ReturnType<typeof setup>['rules'];

const condition = {
  id: 'condition-id',
  key: 'condition-key',
  configuration: {
    disabled: true,
    value: '{}',
  },
};
const conditions = { conditions: [condition] };
const ruleIds = { workflowRuleIds: ['rule-id'] };

function createRequest<Fields extends object>(ids: WorkflowId[], fields: Fields) {
  const workflows = ids.map(workflowId => Object.freeze({ workflowId, ...fields }));
  Object.freeze(workflows);

  return Object.freeze({ workflows });
}

const mutations = [
  {
    name: 'update',
    endpoint: path,
    fields: conditions,
    run: (rules: RuleOperations, ids: WorkflowId[]) =>
      rules.updateWorkflowTransitionRuleConfigurations(createRequest(ids, conditions)),
  },
  {
    name: 'delete',
    endpoint: `${path}/delete`,
    fields: ruleIds,
    run: (rules: RuleOperations, ids: WorkflowId[]) =>
      rules.deleteWorkflowTransitionRuleConfigurations(createRequest(ids, ruleIds)),
  },
];

describe('Cloud workflow transition rules', () => {
  it('omits draft from the public GET parameters and schema', () => {
    expectTypeOf<'draft'>().not.toExtend<keyof GetWorkflowTransitionRuleConfigurations>();
    expect(GetWorkflowTransitionRuleConfigurationsSchema.shape).not.toHaveProperty('draft');
  });

  it('omits draft from the shared workflow ID schema and both mutation inputs', () => {
    type Update = Parameters<RuleOperations['updateWorkflowTransitionRuleConfigurations']>[0];
    type Delete = Parameters<RuleOperations['deleteWorkflowTransitionRuleConfigurations']>[0];

    expect(WorkflowIdSchema.shape).not.toHaveProperty('draft');
    expectTypeOf<WorkflowId['draft']>().toEqualTypeOf<unknown>();
    expectTypeOf<'draft'>().not.toExtend<keyof Update['workflows'][number]['workflowId']>();
    expectTypeOf<'draft'>().not.toExtend<keyof Delete['workflows'][number]['workflowId']>();
  });

  it.each([{}, { draft: false }, { draft: true }, { draft: 'true' }])(
    'ignores legacy GET draft input %j and keeps the other query parameters',
    async draft => {
      const { rules, fetch, requests } = setup();
      const parameters = Object.freeze({ startAt: 2, types: ['condition', 'validator'], ...draft });

      await expect(rules.getWorkflowTransitionRuleConfigurations(parameters)).resolves.toEqual(page);

      expect(requests[0]?.searchParams).not.toHaveProperty('draft');
      expect(fetch).toHaveBeenCalledExactlyOnceWith(
        `${host}${path}?startAt=2&types=condition&types=validator`,
        expect.objectContaining({ method: 'GET' }),
      );
      expect(parameters.draft).toBe(draft.draft);
    },
  );

  describe.each(mutations)('$name', ({ endpoint, fields, run }) => {
    it('forwards the workflow IDs and mutation fields', async () => {
      const { rules, fetch, requests } = setup();
      const ids = [{ name: 'First workflow' }, { name: 'Second workflow' }];
      const expected = createRequest(ids, fields);

      await expect(run(rules, ids)).resolves.toEqual(response);

      expect(requests[0]?.body).toStrictEqual(expected);
      expect(fetch).toHaveBeenCalledExactlyOnceWith(
        `${host}${endpoint}`,
        expect.objectContaining({ method: 'PUT', body: JSON.stringify(expected) }),
      );
    });

    it.each([true, false])('forwards legacy draft %j and propagates the Jira HTTP 400', async draft => {
      const { rules, fetch, requests } = setup();
      const legacy = Object.freeze({ name: 'Legacy workflow', draft });
      const ids = [{ name: 'Published workflow' }, legacy];
      const expected = createRequest(ids, fields);
      const body = { errorMessages: ['The draft field is no longer supported.'], errors: {} };
      fetch.mockResolvedValueOnce(Response.json(body, { status: 400 }));

      const error = await run(rules, ids).catch((error: unknown) => error);

      expect(error).toBeInstanceOf(ApiError);
      expect(error).toMatchObject({ status: 400, body });
      expect(requests[0]?.body).toStrictEqual(expected);
      expect(fetch).toHaveBeenCalledExactlyOnceWith(
        `${host}${endpoint}`,
        expect.objectContaining({ method: 'PUT', body: JSON.stringify(expected) }),
      );
    });
  });
});
