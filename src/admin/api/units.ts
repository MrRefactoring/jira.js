import { type PageRequest, requestPages } from '#/core/pageRequest';
import { UnitPageSchema, type UnitPage } from '../models/unitPage';
import { CreateUnitResponseSchema, type CreateUnitResponse } from '../models/createUnitResponse';
import { JobStatusSchema, type JobStatus } from '../models/jobStatus';
import { UnitResponseSchema, type UnitResponse } from '../models/unitResponse';
import type { GetUnits } from '../parameters/getUnits';
import type { CreateUnit } from '../parameters/createUnit';
import type { GetUnitJobStatus } from '../parameters/getUnitJobStatus';
import type { GetUnit } from '../parameters/getUnit';
import type { UpdateUnit } from '../parameters/updateUnit';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Gets the details of units in your organization. */
export function getUnits(
  client: Client,
  parameters: GetUnits,
  options?: RequestOptions,
): PageRequest<UnitPage, 'data.units'> {
  return requestPages({
    method: 'getUnits',
    initial: parameters,
    key: 'data.units',
    strategy: 'linkUrl',
    fetchPage: async parameters => {
      const config: SendRequestOptions<UnitPage> = {
        url: `/admin/v1/orgs/${parameters.orgId}/units`,
        method: 'GET',
        searchParams: {
          name: parameters.name,
          cursor: parameters.cursor,
          limit: parameters.limit,
          sort: parameters.sort,
        },
        schema: UnitPageSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    signal: options?.signal,
  });
}

/**
 * Creates units in the given organization. This is an asynchronous operation and returns a jobId. To check the job
 * status, follow the status link returned in links.status.
 */
export async function createUnit(
  client: Client,
  parameters: CreateUnit,
  options?: RequestOptions,
): Promise<CreateUnitResponse> {
  const config: SendRequestOptions<CreateUnitResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/units`,
    method: 'POST',
    body: parameters.body,
    schema: CreateUnitResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Retrieves the current status of an async unit job. This endpoint should be used in conjunction with the Create a Unit
 * API to ensure a unit is successfully created.
 */
export async function getUnitJobStatus(
  client: Client,
  parameters: GetUnitJobStatus,
  options?: RequestOptions,
): Promise<JobStatus> {
  const config: SendRequestOptions<JobStatus> = {
    url: `/admin/v1/orgs/${parameters.orgId}/units/jobs/${parameters.jobId}`,
    method: 'GET',
    schema: JobStatusSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Gets the details of a unit. */
export async function getUnit(client: Client, parameters: GetUnit, options?: RequestOptions): Promise<UnitResponse> {
  const config: SendRequestOptions<UnitResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/units/${parameters.unitId}`,
    method: 'GET',
    schema: UnitResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Updates the details of a unit. */
export async function updateUnit(
  client: Client,
  parameters: UpdateUnit,
  options?: RequestOptions,
): Promise<UnitResponse> {
  const config: SendRequestOptions<UnitResponse> = {
    url: `/admin/v1/orgs/${parameters.orgId}/units/${parameters.unitId}`,
    method: 'PATCH',
    body: {
      name: parameters.name,
      description: parameters.description,
    },
    schema: UnitResponseSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
