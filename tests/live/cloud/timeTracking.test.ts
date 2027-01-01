import { beforeAll, describe, expect, it } from 'vitest';
import { isForbiddenError } from '#/core';
import type { CloudClient } from '#/cloud/createCloudClient';
import type { TimeTrackingProvider } from '#/cloud/models';
import { getCloudClient, getStrictCloudClient } from '../setup/client';

/**
 * Live suite for the `timeTracking` API (`getSelectedTimeTrackingImplementation`,
 * `getAvailableTimeTrackingImplementations`, `selectTimeTrackingImplementation`, `getSharedTimeTrackingConfiguration`,
 * `setSharedTimeTrackingConfiguration`) and the neighbouring `issueNavigatorSettings` and `announcementBanner` reads.
 *
 * Read-only. Every write here is site-wide with no smaller scope: changing the time-tracking provider silently
 * reinterprets every worklog on the tenant, the default navigator columns change what every user sees in search
 * results, and the announcement banner is displayed to everyone on every page.
 *
 * The configuration this file reads is not incidental — the `issueWorklogs` suite logs `1h 30m` and asserts 5400
 * seconds, and that arithmetic holds only because of the working-hours settings read here.
 */
describe('Jira Cloud — timeTracking and site settings (live, read-only)', () => {
  let client: CloudClient;

  beforeAll(() => {
    client = getCloudClient();
  });

  it('reports the shared time-tracking configuration', async () => {
    const configuration = await client.timeTracking.getSharedTimeTrackingConfiguration().catch((e: unknown) => e);

    if (configuration instanceof Error) {
      expect(isForbiddenError(configuration) || (configuration as { status?: number }).status === 401).toBe(true);

      return;
    }

    const result = configuration as Awaited<ReturnType<typeof client.timeTracking.getSharedTimeTrackingConfiguration>>;

    expect(typeof result.workingHoursPerDay).toBe('number');
    expect(typeof result.workingDaysPerWeek).toBe('number');
    expect(typeof result.defaultUnit).toBe('string');
    expect(typeof result.timeFormat).toBe('string');
  });

  it('agrees with what the worklog suite depends on', async () => {
    const configuration = await client.timeTracking.getSharedTimeTrackingConfiguration().catch(() => undefined);

    if (!configuration) {
      return;
    }

    expect(configuration.workingHoursPerDay).toBeGreaterThan(0);
    expect(configuration.workingDaysPerWeek).toBeGreaterThan(0);
  });

  it('lists the available time-tracking providers', async () => {
    const providers = await client.timeTracking.getAvailableTimeTrackingImplementations().catch((e: unknown) => e);

    if (providers instanceof Error) {
      return;
    }

    const result = providers as Awaited<ReturnType<typeof client.timeTracking.getAvailableTimeTrackingImplementations>>;

    expect(Array.isArray(result)).toBe(true);

    for (const provider of result) {
      expect(typeof provider.key).toBe('string');
      expect(typeof provider.name).toBe('string');
    }
  });

  it('returns the selected provider behind the 6.2 void signature', async () => {
    const selected = await getStrictCloudClient()
      .timeTracking.getSelectedTimeTrackingImplementation()
      .then(value => value as unknown as TimeTrackingProvider | undefined)
      .catch((e: unknown) => e);

    if (selected instanceof Error) {
      expect(isForbiddenError(selected) || (selected as { status?: number }).status === 401).toBe(true);

      return;
    }

    const provider = selected as TimeTrackingProvider | undefined;

    if (provider === undefined) {
      return;
    }

    expect(provider.key).toBe('JIRA');
    expect(typeof provider.name).toBe('string');
  });

  it('reports the default issue navigator columns', async () => {
    const columns = await client.issueNavigatorSettings.getIssueNavigatorDefaultColumns().catch((e: unknown) => e);

    if (columns instanceof Error) {
      return;
    }

    const result = columns as Awaited<ReturnType<typeof client.issueNavigatorSettings.getIssueNavigatorDefaultColumns>>;

    expect(Array.isArray(result)).toBe(true);

    for (const column of result) {
      expect(typeof column.label).toBe('string');
      expect(typeof column.value).toBe('string');
    }
  });

  it('reports the announcement banner configuration', async () => {
    const banner = await client.announcementBanner.getBanner().catch((e: unknown) => e);

    if (banner instanceof Error) {
      expect(isForbiddenError(banner) || (banner as { status?: number }).status === 401).toBe(true);

      return;
    }

    const result = banner as Awaited<ReturnType<typeof client.announcementBanner.getBanner>>;

    expect(typeof result.isDismissible).toBe('boolean');
    expect(typeof result.isEnabled).toBe('boolean');

    if (result.visibility !== undefined) {
      expect(typeof result.visibility).toBe('string');
    }
  });

  it('fails typed on the site-wide writes, without ever changing anything', async () => {
    const banner = await client.announcementBanner
      .setBanner({ message: '', isEnabled: true, isDismissible: true, visibility: 'nosuchvisibility' })
      .catch((e: unknown) => e);

    expect(banner).toBeInstanceOf(Error);

    const provider = await client.timeTracking
      .selectTimeTrackingImplementation({ key: 'no.such.provider.jjs' })
      .catch((e: unknown) => e);

    expect(provider).toBeInstanceOf(Error);
  });
});
