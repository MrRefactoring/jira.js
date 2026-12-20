# Webhooks

A webhook sends an HTTP `POST` request from Jira to a URL that you register.
Jira sends the request when an event occurs on the site.
`jira.js/webhooks` supplies types for this request and a function to verify its signature.

```typescript
import type { WebhookHeaders, WebhookPayload } from 'jira.js/webhooks';

app.post('/jira', (request, response) => {
  const headers = request.headers as WebhookHeaders;
  const payload = request.body as WebhookPayload;

  switch (payload.webhookEvent) {
    case 'jira:issue_created':
      console.log(payload.issue.key, 'created by', payload.user?.displayName);
      break;

    case 'sprint_started':
      console.log(payload.sprint?.name, 'started');
      break;
  }

  response.sendStatus(200);
});
```

The types add no code to a bundle.
You can use them with Express, Fastify, Hono, a Lambda handler, or a `node:http` server.

## The payload

`WebhookPayload` is a TypeScript union. In a `switch` on `webhookEvent`, TypeScript selects the payload type for each event.
Assign the payload to `never` in the `default` branch.
If the switch does not include an event, this assignment causes a compile error.

```typescript
default: {
  const unhandled: never = payload;

  throw new Error(`unhandled webhook event: ${JSON.stringify(unhandled)}`);
}
```

The library has types for 57 events in 16 groups.
The groups include issue, issue property, worklog, comment, attachment, issue link, issue type, project, version, filter, and user.
They also include site options (`option_*`), sprint, board, app access, and Jira expression groups.
The app access group has 2 events for access failures. The Jira expression group has 1 event for an expression failure.

The library exports a type for each group. Examples include `IssueWebhookPayload` and `SprintWebhookPayload`.

The base type has these fields.

| Field | Value |
|---|---|
| `timestamp` | Time of the event in milliseconds from the epoch |
| `webhookEvent` | Event type |
| `matchedWebhookIds` | IDs of matching registrations. Only for webhooks that an app registers with the REST API. |

## Payload documentation {#what-is-documented-and-what-is-not}

Atlassian supplies a full example for issue events. For other events, Atlassian gives only the type of entity in the request.

The library uses this example and a live response for the issue payload. The entity field is mandatory only in the issue payload.

```typescript
case 'jira:issue_updated':
  payload.issue;                   // Issue — always there
  payload.issue_event_type_name;   // 'issue_updated', 'issue_commented', 'issue_generic'…
  payload.changelog;               // what changed
  payload.comment;                 // set when the update was someone commenting
  break;
```

An edit, comment, or transition can each send a `jira:issue_updated` event.
Read `issue_event_type_name` for the specific event.
A site administrator can add issue events. The type of this field is a string and accepts custom event names.

The entity field is optional in all other groups.
The field name identifies the entity. Examples include `sprint`, `board`, `worklog`, `attachment`, `project`, `version`, and `filter`.
Atlassian gives no complete example for these payloads. Make sure that an optional field has a value before you use it.

## The headers

Node.js uses lowercase names for incoming HTTP headers. Node.js frameworks also use these names.
All header values are strings. This includes the number of retries.

| Header | Value |
|---|---|
| `x-atlassian-webhook-identifier` | Delivery ID. It is unique on the site and stays the same for retries. Store it to identify a repeat delivery. |
| `x-atlassian-webhook-flow` | `Primary` for the event itself, with a limit of 30 seconds. `Secondary` for events from a bulk or cascading change, with a limit of 15 minutes. |
| `x-atlassian-webhook-retry` | Number of retries. The first request has no retry header. |
| `x-atlassian-webhook-trace` | Value that a Connect app adds to the request that causes the event. |
| `x-hub-signature` | `sha256=…` for webhooks with a secret. Pass this value to `verifyWebhookSignature`. |

When you delete an issue, Jira sends `jira:issue_deleted` as `Primary`.
Jira then sends related `comment_deleted`, `attachment_deleted`, and `issuelink_deleted` events as `Secondary`. These events can arrive after some minutes.

## Payload types {#there-is-no-parser}

The examples use TypeScript casts for the webhook body and headers. The library does not parse or validate webhook payloads.
The payload format depends on the site, the custom fields in `issue.fields`, the installed apps, and the Jira version.
A fixed schema can reject valid requests.

## Signature verification {#verifying-the-signature}

A webhook that you register with a secret includes the `x-hub-signature` header.
The header has the format `sha256=<hex>`. Its value is the HMAC-SHA256 digest of the raw request body with that secret.
Use `verifyWebhookSignature` to make sure that the sender used the same secret.

```ts
import express from 'express';
import { verifyWebhookSignature, type WebhookPayload } from 'jira.js/webhooks';

app.post('/jira', express.raw({ type: 'application/json' }), async (request, response) => {
  const trusted = await verifyWebhookSignature({
    body: request.body,
    secret: process.env.JIRA_WEBHOOK_SECRET!,
    signature: request.get('x-hub-signature'),
  });

  if (!trusted) return response.sendStatus(401);

  const payload = JSON.parse(request.body.toString()) as WebhookPayload;

  response.sendStatus(200);
});
```

Use the original bytes of the request body.
`express.json()` supplies a parsed object. `JSON.stringify` can change the key order, spaces, or format of numbers.
If the bytes change, the signature check fails. Use the raw body option in your framework.

The function returns `false` if the request has no signature header or the algorithm is different from `sha256`.
It also returns `false` if the digest is not hexadecimal or has an incorrect value.
Use the same HTTP response for all these failures. This gives the sender the same response for each failure.
The function throws an error if the secret is empty.

The function compares the digests in constant time.
It uses the global `crypto.subtle` in Node.js and browsers. It adds no external dependencies to a browser bundle.

## Webhook registration {#registering-one}

You can register webhooks from 2 locations.

- **Administration page.** Open `https://your-domain.atlassian.net/plugins/servlet/webhooks`. These webhooks stay active until you remove them.
- **REST API.** Connect and OAuth 2.0 apps can use `POST /rest/api/3/webhook`.
  The registration expires after 30 days unless `refreshWebhooks` extends it. These requests include `matchedWebhookIds`.
  The library supplies `jira.webhooks.registerDynamicWebhooks`, `getDynamicWebhooksForApp`, `refreshWebhooks`, and `deleteWebhookById`.

Refer to [Webhooks](https://developer.atlassian.com/cloud/jira/platform/webhooks/) in the Jira Cloud platform documentation.
