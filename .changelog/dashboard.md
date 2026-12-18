# Relay Dashboard changelog

The Dashboard line of [docs.relay.link/changelog](https://docs.relay.link/changelog). Curated
copy about [dashboard.relay.link](https://dashboard.relay.link) — not a log of merged pull
requests, and not derived from the developer-dashboard repo. Add an entry when there is
something worth announcing to integrators.

`scripts/build-changelog.mjs` reads this file directly. It uses the same shape as
`references/api/changelog.mdx`: newest first, one `##` heading per date, and one paragraph per
change led by a bolded type.

```md
## 2026-08-03 — Global search finds every matching request

**Changed** — Searching a transaction hash now lists every request that matches it, instead
of opening the first match directly.
```

- **Types**: `**Breaking**`, `**Deprecated**`, `**Behavior change**`, `**Added**`, `**Changed**`, `**Fixed**`, `**Removed**`. They group per day on the published page.
- The date is the day the change reached integrators, and must be a real calendar date.
- A heading that does not match `## YYYY-MM-DD — <summary>` is skipped, so keep the shape exact.
- The dashboard went public on 2026-07-16. Work that shipped during the invite-only pilot is
  covered by that day's launch entry rather than dated to when it merged.
- Internal-only surfaces — staff view modes, abuse controls, onboarding plumbing — do not
  belong here. Write for an integrator using the product.

<!-- Entries below, newest first. -->

## 2026-12-18 — Turn on tokenized stocks for an App

**Added** — App admins can now turn on tokenized-asset routes, such as tokenized stocks and
other real-world assets (RWAs), for an App themselves. Open the App's **Features** section, turn
on the **Tokenized stocks** toggle, and agree to Relay's Terms of Service. The App's API keys can
then quote and fill tokenized-asset routes. You are responsible for geofencing your users and following each
asset issuer's rules. For more information, see
[Tokenized Stocks and Real-World Assets](/features/tokenized-stocks).

## 2026-10-23 — Apps now contain your API keys and their configuration

**Added** — The Dashboard now organizes your integration into Apps. Each App contains API keys
and one configuration that all of its keys use. The configuration includes rate limits,
features, the webhook, IP restrictions, allowed origins, the fee sponsorship wallet, and app
fees. Give each product or environment its own App, so that every key for it behaves the same
way. For more information, see [API keys](/references/api/api-keys).

**Added** — You can now rotate an API key without a change to its configuration. Create a
replacement key in the same App. Change your integration to use the replacement key. Then
deactivate the old key.

**Changed** — Each API key from before this release is now a separate App. Each App has the
same name and configuration as its key, so your integration does not need changes. The API
Keys page is now the Apps page, and links to `/api-keys` redirect to `/apps`.

## 2026-08-11 — Observability for your API traffic

**Added** — A new Observability page shows what your integration is actually doing: request
volume, error rates, and rate limit pressure over any time range, broken down by endpoint and
by API key. Start from the overview, then open a single endpoint to see where throttling or
errors concentrate.

This is the context the rate limit alert emails were missing. When a key hits its limit you can
now see how often, on which endpoint, and whether it is worth acting on — instead of an alert
with nowhere to go.

## 2026-07-31 — A Support role for the teams handling your tickets

**Added** — Invite teammates as Support and they get the Requests surface — search, filters,
saved views, request detail, and reindexing — without access to API keys, credentials, or
billing. Keys surface to them as names only, so support can narrow a search to the right one
without ever seeing its value.

## 2026-07-16 — The Relay Dashboard is now available

**Added** — The Relay Dashboard is out of pilot and open to every integrator at
[dashboard.relay.link](https://dashboard.relay.link) — one operational interface for your
integration, self-serve from day one.

- **Org and team management** — invite teammates, assign roles, and control access.
- **API keys** — create and configure keys, each with its own webhooks, allowlists, and rate
  limits, and get alerted by email when one hits its limit.
- **App fees and fee sponsorship** — track balances, withdraw earnings, link a sponsorship
  wallet, and sponsor your users' fees.
- **Request visibility** — compose filters across status, chains, currencies, amounts, and
  time; open built-in views like Failed and Refunds in one click; save your own named views
  with the columns you want; and drill into any request for its full route, status, and
  component-level fee breakdown.

Provisioning a standard-tier key no longer goes through a form and a Slack thread — sign up and
create one yourself.
