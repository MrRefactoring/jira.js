import { expect, it, vi } from 'vitest';
import { createAdminClient } from '#/admin/createAdminClient';

it('posts account rows to remove limits and preserves the per-row outcomes', async () => {
  const rows = [{ accountId: 'user1' }, { accountId: 'user2' }];
  const data = [
    { ...rows[0], status: 'SUCCESS' },
    { ...rows[1], status: 'FAILURE' },
  ];
  const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json({ data }));
  const { meters } = createAdminClient({
    auth: {
      type: 'bearer',
      token: 'token',
    },
    fetch,
    onSchemaMismatch: 'throw',
  });

  await expect(meters.deleteAccountMeterLimits({ orgId: 'org', meterId: 'meter', rows })).resolves.toEqual({ data });
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    'https://api.atlassian.com/admin/v1/orgs/org/meters/meter/limits/delete',
    expect.objectContaining({ method: 'POST', body: JSON.stringify({ rows }) }),
  );
});
