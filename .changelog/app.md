# relay.link changelog

The App line of [docs.relay.link/changelog](https://docs.relay.link/changelog). Curated copy
about the relay.link app — not a log of merged pull requests, and not derived from
relay-client. Add an entry when there is something worth announcing to users.

`scripts/build-changelog.mjs` reads this file directly. It uses the same shape as
`references/api/changelog.mdx`: newest first, one `##` heading per date, and one paragraph per
change led by a bolded type.

```md
## 2026-08-03 — Global search finds every matching request

**Changed** — Searching a transaction hash now lists every request that matches it, instead
of opening the first match directly.
```

- **Types**: `**Breaking**`, `**Deprecated**`, `**Behavior change**`, `**Added**`, `**Changed**`, `**Fixed**`, `**Removed**`. They group per day on the published page.
- The date is the day the change reached users, and must be a real calendar date.
- A heading that does not match `## YYYY-MM-DD — <summary>` is skipped, so keep the shape exact.
- Write for someone using the app: what changed, and what it means for them.

<!-- Entries below, newest first. -->

## 2026-12-31 — Vaults retired

**Removed** — The Vaults pages are gone from relay.link, and their URLs now open the [withdrawal guide](/references/protocol/vaults/guides/withdrawing). If you still hold a vault position, you can withdraw it directly from the vault contract on Ethereum or Arbitrum.

## 2026-12-08 — Zero / Atlas destination support

**Added** — You can now bridge USDT to Zero / Atlas on [relay.link/bridge/atlas](https://relay.link/bridge/atlas). Connect any standard EVM wallet or paste a 20-byte EVM address as the recipient; funds can arrive at any valid EVM address, while sending out of Atlas requires an active Atlas account with trading enabled in Atlas.

