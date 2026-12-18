# Relay Docs Style Guide

This guide codifies the voice, tone, structure, and change-handling conventions for the Relay developer docs. It is written to be consumed by both humans authoring MDX and AI agents producing doc updates from upstream PRs (in `solver`, `relay-kit`, `protocol`, etc.).

This file lives at the repo root as `CLAUDE.md` so AI coding agents (Claude Code, Cursor, PR-time automation) pick it up automatically. It is also the style guide for human contributors — treat it like any other doc: edit, review, and keep it current.

---

## 1. How to use this guide

When writing or editing an MDX page, identify the **page type** by its path (see the path-glob table below), apply the matching **profile** in §3, then layer the global rules in §2. When the update is triggered by a change in an upstream repo, also apply the **change-type playbook** in §4.

### 1.1 Path → profile mapping

| Path pattern                                         | Profile                | Section |
| ---------------------------------------------------- | ---------------------- | ------- |
| `features/*.mdx`                                     | Feature guide          | §3.1    |
| `use-cases/*.mdx`                                    | Use-case guide         | §3.2    |
| `references/api/*.mdx` (with `openapi:` frontmatter) | API endpoint reference | §3.3    |
| `references/api/api_core_concepts/*.mdx`             | API concept page       | §3.3a   |
| `references/api/api_guides/*.mdx`                    | API integration guide  | §3.3b   |
| `references/relay-kit/sdk/**/*.mdx`                  | SDK reference          | §3.4    |
| `references/relay-kit/hooks/*.mdx`                   | Hooks reference        | §3.5    |
| `references/relay-kit/ui/*.mdx`                      | UI component reference | §3.6    |
| `references/api/quickstart.mdx`                      | Quickstart (exception) | §3.7    |
| `how-it-works/*.mdx`                                 | **Retired** — see §6   | —       |

Pages in `solutions/`, `resources/`, `security/`, `references/protocol/`, `references/websockets/` are out of scope for this guide's v1. Edit them by pattern-matching against existing pages in the same folder.

**Nav-organization stubs (ignore):** `references/api/advanced.mdx`, `references/api/core.mdx`, and `references/api/utilities.mdx` are empty files that exist only to create group headers in the API Reference sidebar. They render no content, so frontmatter requirements and other §2 / §3 rules do not apply. Automation should skip them.

### 1.2 Platform, protocol, and solver positioning

These rules apply to all public surfaces, including pages outside the profile table, examples, snippets, diagrams, and generated content:

- **Approved headline:** “Swap, pay, and transact across every chain, instantly.”
- **Approved introduction:** “Relay is a developer platform that gives you instant global access to the onchain economy. Swap, pay, and transact across every blockchain from a single onchain balance using a simple set of enterprise-grade APIs.” Use this on `what-is-relay.mdx`; adapt supporting pages to their audience rather than repeating it everywhere.
- **Relay platform** provides quotes, routing, transaction steps, tracking, and application tooling (API, RelayKit, Relay App). **Relay Protocol** provides settlement infrastructure. **Solvers** supply liquidity and fill cross-chain orders using their own capital. Keep these roles distinct.
- **What is Relay?** describes the platform only. Keep protocol positioning in the separate Relay Protocol section. Explain solvers as part of transaction mechanics (“a solver fills the order”), not as a public integration audience; do not add solver onboarding guides or position the protocol as an open solver market.
- Lead supporting platform overviews, solutions, and use cases with what the reader can do: swap, pay, and transact from their existing balance. Use “developer platform” when defining Relay; do not substitute “payments network” or “onchain transaction platform.” Keep explanations of internal layers in the relevant walkthroughs and references.
- Keep route support, gas requirements, timing, refund conditions, and security assumptions explicit in technical docs. The headline does not replace those constraints or imply pooled custody, zero-latency guarantees, or availability on unsupported routes.
- Use “solvers” for the participant class and “a solver” for one order. Do not frame Relay as a single solver or use “our solver,” “Relay's solver,” or “the Relay Solver” as a product identity. Do not imply an auction, open participation, or a live multi-solver platform unless verified.
- Describe actual fund flows: deposits, solver-funded fills, settlement, and withdrawals. Do not describe protocol deposits as payments directly to a solver. If an integration actually uses a direct transfer (for example app-balance funding), state that exception accurately; never relabel an EOA as a Depository or change a transaction target for positioning.
- Distinguish deployed platform routes from protocol capabilities and future rollouts. API suffixes (`/requests/v3`), response namespaces (`protocol.v2`), and contract versions are not interchangeable release labels.
- Ground “decentralized,” “trustless,” and “non-custodial” in verified mechanics and scope. Preserve signer, permission, upgrade, halt, and recovery assumptions. Do not replace security explanations with absolute guarantees.
- Keep regulatory, licensing, and fundraising arguments out of public positioning. Document screening behavior and restrictions without making legal conclusions or removing safety information.
- Preserve API field names, signed payloads, addresses, and historical changelog facts. Response excerpts may omit display-only descriptions; do not invent replacement strings and present them as live API output. Fix generated wording at its source, and flag upstream changes for review.
- Entry-point changes must keep platform integration and protocol settlement paths distinct. Update inbound links, check reachable legacy pages, and inspect rendered diagrams and navigation. Flag quickstart walkthrough changes for human review before publication.

---

## 2. Global rules (apply to every in-scope page)

These apply to every in-scope page regardless of type.

### 2.1 Frontmatter

Every page must have frontmatter. At minimum:

```yaml
---
title: "<Page title>"
description: "<One-sentence summary, starts with a verb when possible>"
---
```

Add `sidebarTitle: "<Short label>"` when the title is long and a shorter label is preferred in the sidebar (common on hooks and UI components). Add `openapi: <method> <path>` only on API endpoint reference pages (see §3.3).

### 2.2 Heading levels

- `title` in frontmatter serves as H1 — never use `#` in the body.
- `##` is the primary body heading on every page type.
- `###` is for subsections of a `##` section.
- Do not go deeper than `###`; use **bold lead-in** prose to call out smaller subdivisions.

A historical drift on SDK action pages (which previously opened with `### Arguments`) was corrected on 2026-04-17 — all pages under `references/relay-kit/sdk/actions/` now use `##` as the primary heading.

### 2.3 Voice

Voice varies by page type (see profiles). These rules apply everywhere:

- Write in **active voice** ("Relay bridges assets", not "Assets are bridged by Relay").
- Use **imperative** phrasing for step-by-step instructions ("Get a quote", "Execute the bridge", "Call `getQuote()`").
- Address the reader as **"you"** when describing the reader's actions.
- Use **the product name** (Relay, RelayKit, the SDK, the widget) as the subject when the sentence is defining or describing product behavior. Prefer a named subject over generic "it" / "the system" framing.
- **"We/our" is permitted on every page type** when the voice is Relay-as-a-team giving advice, positioning, or narrating a flow ("We recommend protecting your API key on the backend…", "Our SDK handles the retry automatically…", "Below we'll walk through an end-to-end example"). Reach for the product name when defining behavior, and for "we/our" when advising or narrating — both are first-class on reference pages too.

### 2.4 Tone

All pages use clear, Stripe-adjacent prose — plain English, short paragraphs (2–3 sentences max), concrete numbers when available (e.g. "median bridge time is 2.7 seconds"). The depth of conceptual explanation varies by page type:

- Reference pages (§3.3–§3.6): terse, definition-first.
- Feature guides (§3.1): practical and task-oriented.
- Use-case guides (§3.2): positioning-first, marketing-adjacent but grounded.

### 2.5 MDX components

- `<Tip>` — helpful hints and best practices.
- `<Warning>` — critical warnings (security-sensitive usage, deprecations, breaking constraints).
- `<Info>` — additional context or side-notes that aren't warnings.
- `<Note>` — short cross-cutting reminders, especially on API reference pages where the body is otherwise empty.
- **Callout length cap: 15 lines maximum.** `<Tip>`, `<Warning>`, `<Info>`, and `<Note>` are reserved for quick pointers. Keep them under 15 rendered lines, and do not nest code blocks or tables inside them. When the point needs more room, leave a one-sentence callout and link out to the feature guide, API reference, or concept page that carries the full explanation.
- `<CodeGroup>` — use when one page shows the same flow in multiple surfaces (e.g. `SDK` + `API`, or `SDK` + `Hooks` + `API`). Order labels **SDK → Hooks → UI → API** when all apply.
- `<Card>` / `<CardGroup>` — overview/landing pages only.
- Imported `/snippets/*.mdx` — prefer a snippet over duplicated prose for anything that appears on ≥2 pages (e.g. `<AppBalance />`, `<GetAnApiKey />`, `<DeprecatedExecuteApi />`).
- Horizontal rules (`---`) separate major sections on feature guides. Do not use them on reference pages.

### 2.6 Links and cross-references

- Internal links use root-relative paths: `[Fast Fill](/features/fast-fill)` — not relative (`../features/...`), not absolute URLs (`https://docs.relay.link/...`).
- Anchor links use the Mintlify-generated slug: `/references/api/api-keys#how-to-get-an-api-key`.
- When introducing a concept that has its own page, link on first mention.
- External links (GitHub, viem, tanstack, etc.) open in the same tab by default unless the page already uses `target="_blank"` in a `<Card>` block.

### 2.7 Tables

Parameter tables are the dominant structured element on reference pages.

- Columns: `Property` / `Description` / `Required` for SDK, Hooks, UI.
- `Property` cells use `**paramName**` (bold, no backticks) — consistent with current practice across SDK, hooks, and UI.
- Keep cell descriptions concise; move long explanations into prose below the table.
- `Required` column uses ✅ / ❌. **Only include the `Required` column when the table has a mix of required and optional params** — if everything is required (or everything is optional), omit the column entirely. Use a compound value like `✅ (❌ if X)` when requirement is conditional.
- Precede every parameter table with a one-line intro sentence ("Arguments:" / "Parameters:" are acceptable, but a full sentence reads better).
- When the table intentionally shows only a subset of parameters, call that out in the intro sentence and link to the full reference (e.g. "The most commonly used parameters are below; see [`<full ref>`](/...) for the complete list.").

### 2.8 Code examples

- **Default language: TypeScript or JavaScript.** Use another language only when the page is specifically about that surface (e.g. a curl example on an API page).
- **Avoid multiple tabs** unless the tabs show genuinely isolated scenarios or examples. Do not use tabs to show the same flow in two syntactically similar styles.
- **Assume types exist.** For TypeScript snippets, do not write out the full type definitions inline — lean on inference and imported types. The goal is a paste-and-run block, not a type tutorial.
- Feature guide examples use `<CodeGroup>` with at least `SDK` and `API` variants. Add `Hooks` when the flow is idiomatic in React.
- SDK/Hooks examples use `typescript`. UI component examples use `tsx`.
- Each code block is self-contained — include imports, client construction, and any prerequisite setup, so the reader can paste-and-run.
- Comment the `// 1. …`, `// 2. …` flow of multi-step examples.
- Placeholders: `YOUR_API_KEY`, `WALLET_ADDRESS`, `RECIPIENT_ADDRESS` (all caps, snake_case).
- When a block exceeds 45 lines, wrap it with `expandable` so it collapses by default.

### 2.9 Text emphasis

- **Bold** is for parameter names, values the reader has to type/recognize, and UI element names.
- `Backticks` are for code values, endpoints, file paths, addresses, and type names in prose.
- In **parameter tables**, `Property` cells use `**paramName**` (bold, no backticks) — see §2.7. This is the established convention in this repo.
- In **prose references** to a parameter, use ``**`paramName`**`` (bold + backticks) to match the convention used in guides like `features/fast-fill.mdx`.
- **Avoid italics.** Prefer bold when something needs emphasis. Italics are reserved for the rare case where bold already carries a structural meaning on the same line.

### 2.10 Paragraph length

Keep paragraphs to **2–3 sentences max**. If a paragraph runs longer, split it or convert the tail into a bullet list / callout. This rule applies to every in-scope page type.

### 2.11 Automated style checks

Mintlify's Vale check (`Mintlify Validation - vale-spellcheck`) lints the MDX lines each PR changes. It reads `.vale.ini` at the repo root and warns without blocking the merge. Rules live in `styles/Relay/`, one YAML file per rule, and accepted spellings live in `styles/config/vocabularies/Relay/accept.txt`.

To add a rule:

1. Pick a rule from this guide that a pattern can check, such as a term swap, a banned phrase, or a heading level. Leave judgment calls to review.
2. Copy the closest existing rule into a new file in `styles/Relay/`: `Terminology.yml` for a swap, `RelayNetwork.yml` for a banned phrase, `Headings.yml` for a structure check.
3. Start the file with a comment that names the section of this guide it enforces, and cite the same section in `message`.
4. Set `level: suggestion`. Raise it to `warning` once a full-repo run shows no false positives.
5. Run `vale $(git ls-files '*.mdx')` locally and check every new alert before you open the PR.

To accept a word the spell check flags, add one line to `accept.txt`. Entries are case-sensitive regular expressions, and an entry also exempts that word from `Terminology.yml`, so never add a word that appears in a swap key.

---

## 3. Per-page-type profiles

Each profile includes: canonical exemplar, voice, tone, expected sections, and notes.

**How to read the "Sections" list in each profile:** the only strictly required element is the intro paragraph (§3.1) or its equivalent opening content on reference pages (frontmatter that renders as the page entry). Every other section is **optional** — but when a page includes it, the section should follow the form and ordering below. Automation consuming this file should validate the shape of sections that are present, not flag missing ones.

### 3.1 Feature guide (`features/*.mdx`)

- **Exemplar:** `features/fast-fill.mdx`
- **Voice:** "you" for reader actions; product-as-subject for definitions ("Fast Fill is a feature that…"); "we" acceptable for advisory prose.
- **Tone:** practical, task-oriented, moderately warm. Each feature guide answers: what is it, who needs it, how do you wire it up, what goes wrong.
- **Required:** frontmatter (per §2.1) and an **Intro paragraph** — one paragraph, starts with `<FeatureName> is a feature that …` or similar definitional framing. Nothing else is mandatory.
- **Optional sections (if included, use this form and order):**
  1. Snippet imports.
  2. `## Requirements` — numbered list, each item formatted as `**Requirement Name** — Explanation.` with an inline link to the thing that fulfills it.
  3. `## How to use it?` — one or two prose paragraphs describing the flow, followed by `### Example` containing a `<CodeGroup>` with at least SDK and API labels.
  4. `## Caveats` — bullet list of gotchas and recommendations.
  5. Additional `### Example` variants, inline `<Info>` callouts (for parameter-specific notes), imported snippets (e.g. `<AppBalance />`).

### 3.2 Use-case guide (`use-cases/*.mdx`)

- **Exemplar:** `use-cases/bridging.mdx` (mirror structure also in `cross-chain-swaps.mdx`).
- **Voice:** product-as-subject ("Relay enables…"); "we/our" acceptable for positioning ("Our comprehensive approach to App Fees…"); reader's "you" used sparingly.
- **Tone:** positioning-first, marketing-adjacent, but anchored in concrete numbers and links to the underlying primitives. Short.
- **Required:** frontmatter (per §2.1) and an **Intro paragraph** describing what the use case is and Relay's angle on it.
- **Optional sections (if included, use this form and order):**
  1. Hero image (`![title](/images/<Name>.png)`) between frontmatter and intro.
  2. **Benefits block** — 3–5 bolded lead-ins, each on its own line, formatted as `**Benefit Name** - Explanation`. No surrounding bullets. These read as a scannable list without `-`/`*` markers.
  3. `## How it Works` — one paragraph, prose, links to the underlying primitives (Depository Contract, Quote API, etc.).
  4. Closing CTA — "To learn how to integrate Relay into your application, check out our [Quickstart Guide](/references/api/quickstart)." or equivalent link.
- **Do not use:** code examples, `<CodeGroup>`, parameter tables, `<Warning>`/`<Info>` callouts. Use-case pages stay prose-only.

### 3.3 API endpoint reference (`references/api/*.mdx` with `openapi:` frontmatter)

- **Exemplar:** `references/api/get-quote-v2.mdx`.
- **Source of truth:** the OpenAPI spec (https://api.relay.link/documentation/json). The MDX page is a **stub** that tells Mintlify which operation to render.
- **Required frontmatter:**
  ```yaml
  ---
  title: "<Short human title, Title Case>"
  description: "<One-sentence summary of what the endpoint returns/does>"
  openapi: <method> <path>
  ---
  ```
- **Body content:** optional. Leave empty unless one of these applies:
  - Endpoint is deprecated (§4.3).
  - The endpoint has a cross-cutting note that OpenAPI can't express (use a `<Note>` or `<Info>` callout; keep it short).
- **Voice/tone:** not applicable to the auto-generated body. Keep `title`/`description` terse and imperative ("Execute a quote", "Get execution status").
- **Naming:** prefer `<verb>-<noun>` filenames (`get-quote`, `execute`, `claim-app-fees`). Versioned endpoints append `-v2`/`-v3`. The previous version is retained as a deprecated page — see §4.3.

### 3.3a API concept page (`references/api/api_core_concepts/*.mdx`)

Treat structurally like a **feature guide** (§3.1) minus Requirements. These pages explain API-level concepts (trade types, fees, refunds, step execution). Voice leans slightly more technical than `features/`.

### 3.3b API integration guide (`references/api/api_guides/*.mdx`)

Treat structurally like a **feature guide** (§3.1). Usually end-to-end walkthroughs with a `<CodeGroup>`.

### 3.4 SDK reference (`references/relay-kit/sdk/**/*.mdx`)

- **Exemplar:** `references/relay-kit/sdk/actions/getQuote.mdx`.
- **Voice:** imperative / third-person in table descriptions ("The chain id to deposit funds on"); "you" permitted in transitional prose and callouts.
- **Tone:** technical, reference-manual density.
- **Required:** frontmatter (`title` is the exact function/export name as it appears in source, case-sensitive; `description` starts with a verb).
- **Optional sections (if included, use this form and order):**
  1. `## Arguments` (or `## Parameters` — prefer `Arguments` for SDK actions, `Parameters` for top-level exports like `createClient`), followed by a parameter table per §2.7. For complex nested arguments, follow the argument table with a dedicated `## <Name> Parameters` sub-table (see `getQuote`'s `## Quote Parameters`).
  2. One or more `## <Variant> Example` sections, each a single `typescript` code block. Common variants: `Native Bridge`, `Cross-Chain Swap`, `Wrap/Unwrap`, `Send`, `Server-Side`.
  3. Closing `**Note** -` paragraph linking to the related conceptual page when context is needed.
  4. `<Warning>` callouts directly under an argument table for security-critical usage (API keys, client-only secrets).
- **Do not:** use `<CodeGroup>` for SDK-only examples. Reserve CodeGroup for pages that span multiple surfaces.

### 3.5 Hooks reference (`references/relay-kit/hooks/*.mdx`)

- **Exemplar:** `references/relay-kit/hooks/useQuote.mdx`.
- **Voice:** same as SDK reference, with "you" appearing more in prose because React hooks naturally orient around the consumer.
- **Tone:** technical, oriented toward React integrators.
- **Required:** frontmatter including `sidebarTitle` (the hook name).
- **Optional sections (if included, use this form and order):**
  1. `## Parameters` — table per §2.7.
  2. `## Return Data` — short prose describing the object shape; link to underlying types or related pages.
  3. `## Usage` — `<CodeGroup>` with clear labels (`Fetching a Quote`, `Executing a Quote`, etc.).
  4. `## Query Function` — standalone code block showing the underlying `queryX` export for non-React consumers.

### 3.6 UI component reference (`references/relay-kit/ui/*.mdx`)

- **Exemplar:** `references/relay-kit/ui/swap-widget.mdx`.
- **Voice/tone:** technical reference, "you" used sparingly.
- **Required:** frontmatter including `sidebarTitle`.
- **Optional sections (if included, use this form and order):**
  1. Hero screenshot (`![<ComponentName>](/images/<component-slug>.png)`) between frontmatter and the first `##` section.
  2. `## Parameters` — table per §2.7.
  3. `## Usage` — a single `tsx` code block (not a CodeGroup). Include all imports and realistic placeholder state.
  4. Additional `## Theming` / `## Configuration` sections where configuration surface is rich.
- **Sub-component sections:** When a page covers related auxiliary components (e.g. `SlippageToleranceConfig` on the swap widget page), add a `## <Sub-component Name>` section with a short paragraph, then `### Parameters` and `### Usage`.

### 3.7 Quickstart (exception)

`references/api/quickstart.mdx` is intentionally one-of-a-kind. Do not impose a profile on it. It gets its own treatment because its job is different from reference and different from feature guides — it is the "you are here" entry point for API integration. When editing quickstart, pattern-match against the existing page; when changes originate from upstream (new onboarding step, new default parameter), flag for human review rather than letting automation rewrite it.

**Entry path.** The homepage cards point at `what-is-relay`, `references/api/overview`, and `references/protocol/overview` — quickstart is not one of them. It is reached through the API Reference tab in `docs.json` and through the lead paragraph of `references/api/overview.mdx`, which is now its only inbound link from the top of the platform path. Treat that link as load-bearing: a change to the homepage cards, the API Reference tab, or that lead must keep a path to quickstart, and any such change is a human review step.

---

## 4. Change-type playbooks

These describe how a diff in `solver`, `relay-kit`, or `protocol` should map to doc updates. The goal is to make the intent of each update legible to a PR author reviewing an AI-generated draft.

### 4.1 New feature / new primitive

This guide does not yet prescribe a fixed rule for where net-new features land (product feature vs. new endpoint vs. new hook). The observed pattern, summarized from the current docs, is:

- New product-facing capability → new MDX in `features/` following §3.1.
- New API endpoint → new MDX in `references/api/` following §3.3; wire into `docs.json` under the relevant API group.
- New SDK action / hook / UI component → new MDX in the matching `references/relay-kit/<subpath>/` following §3.4 / §3.5 / §3.6.
- Related existing pages (use-cases, feature guides, quickstart) may also need updates; this is a judgment call and should be a human review step for now.

Automation design for this flow is intentionally deferred; the current rule is "make a draft, flag surfaces that might need a companion update, let the PR author decide."

### 4.2 Breaking change

Breaking changes are renames, removals, signature changes, return-shape changes, and endpoint path changes.

- **Edit pages in place.** The page describing the changed surface is updated to reflect the new shape. Do not leave an "old version" trace in-line.
- **Log in the product's changelog source.** Breaking-change narratives live in a changelog, not on the page itself. Each product line has one source, and all of them roll up into `changelog.mdx` (§4.6):
  - `references/api/changelog.mdx` — API endpoint changes, hand-authored in this repo.
  - `relay-kit` package `CHANGELOG.md` files — written as changesets in that repo, and published as written. `.changelog/relay-kit-overrides.md` here rewrites individual entries after the fact (§4.6).
  - `.changelog/app.md` — the relay.link line, hand-authored here in the same shape as the API file. Curated copy rather than a log of merged PRs, so it is empty by default and the App section is omitted until an entry exists.
  - `.changelog/dashboard.md` — the dashboard.relay.link line, same shape and same curated-copy rule. Its backfill starts at the 2026-07-16 public launch; pilot-era work is described by that entry rather than dated to when it merged.
  - `.changelog/protocol.md` — the Protocol line: changes to Relay's onchain contracts that integrators call or check, both the platform execution contracts (router, approval proxy) and the protocol settlement contracts, same shape and same curated-copy rule, kept by hand. It starts with the router 3.2 entry of 2026-10-14.
- **Update inbound links.** Any page that referenced the old name / path / signature must be updated in the same PR.
- **No inline `<Warning>` callout on the updated page.** The changelog is the record. Exception: when the rename has a migration subtlety that every reader must see (e.g. param reordering with silent behavior change), add a one-liner `<Info>` with the date and a pointer to the changelog entry.

### 4.3 Deprecation

Deprecation applies when the old surface continues to exist and work, but is marked as superseded. Current practice (observed on `get-intents-status`, `get-config`, `get-price`, `get-currencies`, `get-quote`):

- Keep the page in place — same filename, same frontmatter (including the original `openapi:` path).
- Insert a single `<Warning>` callout immediately after the frontmatter pointing to the replacement:
  ```mdx
  <Warning>Please use [<Replacement>](/references/api/<replacement-slug>) as this is deprecated</Warning>
  ```
  When the same deprecation message is reused on ≥2 pages, prefer importing a shared snippet (see `/snippets/DeprecatedExecuteApi.mdx`).
- Move the page into the `"Deprecated"` nav group in `docs.json`.
- **No sunset date required.** Pages stay live indefinitely until someone decides to delete them.
- This pattern is codified **for API endpoint reference pages** today. SDK / Hooks / UI have not needed deprecations yet; when they do, apply the same pattern (Warning callout + move to a "Deprecated" group in the relevant tab) unless a different convention is agreed.

### 4.4 Bug fix / behavior change

- If the fix changes observable behavior (error shape, timing guarantee, success/failure classification), update the relevant page's prose and add a changelog entry per §4.2.
- If the fix restores documented behavior, no doc update is required.
- If the fix is invisible to integrators (internal refactor), no doc update is required.

### 4.5 API changelog page format

`references/api/changelog.mdx` is the API product line's changelog, hand-authored in this repo. It is deliberately kept out of `docs.json` — readers get the API entries through the unified changelog (§4.6), so this page is a source file, not a published surface. Structure:

```mdx
---
title: "API Changelog"
description: "Record of breaking changes, deprecations, and notable additions to the Relay API"
---

## <YYYY-MM-DD> — <Short summary>

**Breaking** — `<endpoint or field>`: <what changed, with before/after>. [Migration note if any.]

**Deprecated** — `<endpoint>` is now deprecated. Use [<Replacement>](/references/api/<replacement-slug>) instead.

**Added** — `<endpoint or field>`: <what's new>.
```

Entries are newest-first. Each entry is a `##` heading with the date and a one-line summary. Body uses bolded change-type leads (`**Breaking**`, `**Deprecated**`, `**Added**`) on their own lines — matching the bolded-lead pattern already used on use-case pages (§3.2).

The `## YYYY-MM-DD — <summary>` heading shape is parsed by `scripts/build-changelog.mjs`; an entry that deviates from it is silently dropped from the unified changelog.

### 4.6 Unified changelog (`changelog.mdx`)

`changelog.mdx` is generated — **never edit it by hand.** `scripts/build-changelog.mjs` merges the five sources listed in §4.2 into one date-ordered page of Mintlify `<Update>` blocks, and an hourly GitHub Action opens or updates a pull request with the result. It is its own tab in `docs.json` (`navigation.tabs`), alongside Relay Platform, API Reference, RelayKit, and Relay Protocol. Because the tab holds this page alone, the page sets `mode: "center"` so no single-item sidebar renders.

- Each day renders as one `<Update>` with `### API` / `### RelayKit` / `### App` / `### Dashboard` / `### Protocol` sections.
- **API, App, Dashboard, and Protocol entry text is reproduced verbatim from its source.** Fix wording in that source, not here.
- **RelayKit changesets publish as written, and `.changelog/relay-kit-overrides.md` rewrites the ones worth rewriting.** An override names the changeset commits it replaces in `Covers:`, plus `Type:` and optional `Tags:`/`Date:`; see that file's header for the format. Package versions and commit links are **derived from `Covers`**, never hand-written, so they cannot drift. A changeset with no override renders raw — which is why relay-kit carries changeset guidance and a `lint:changesets` floor.
- **Every build prints the changesets publishing raw, newest first, keyed by commit.** That list is the work queue for overrides, so nothing tracks a last-synced cursor. Scout's `write-changelog-entry` skill reads it, appends to the override file, and opens a review PR. Never edit `changelog.mdx` — it is generated.
- **Filtering is custom.** Mintlify's own changelog filters render in the table of contents, which `mode: "center"` hides. Instead, `enhanceChangelogPage()` in `script.js` binds the tags Mintlify renders under each date (`[data-component-part="update-tag"]`, from the `tags={[…]}` prop): click one to narrow to that product line, click it again to clear, several tags OR together. **The `?tags=` query string is the source of truth**, re-read on every navigation event, so a shared link, a back/forward step, and a click on the Changelog tab each land on the filter the URL names.
- **A sticky filter bar sits above the timeline.** `script.js` injects it from the tags actually present on the page, in `TAG_ORDER`, with an `All` chip that clears the filter. Both chip sets drive the same state, so clicking either updates both.
- **The bar's offset is measured, not declared.** It clears the navbar using a height read at runtime, and publishes its own height as `--cl-bar-height`, which `style.css` adds to Mintlify's `--scroll-mt` in a `calc()` on the day's sticky date column — that column parks at the same offset and would otherwise sit behind the bar. Adding rather than replacing keeps their value and its unit; reading the variable in JS and re-emitting it in pixels mis-converts a `rem`.
- **The bar is injected, not generated into the MDX**, and borrows `bg-background-light dark:bg-background-dark` from Mintlify's own sticky elements. Filtering needs the script either way, so no script means no bar rather than an inert control.
- **The filter reaches inside a day.** A date that survives it still hides the sections and entries belonging to other product lines, down to individual bullets inside a change-type group. Sections map to tags by heading (`API`, `App`, `Dashboard`, `Protocol`); inside `### RelayKit` the tags come from the package attribution the generator appends (`SDK 7.0.0`), matched only when a version follows the name so prose mentioning "the SDK" is not read as one.
- **Anything the parser cannot judge stays visible** — an item-less group, a section with no groups, an entry with no attribution — and with no filter active every element the script hides is restored outright rather than re-derived. Hiding content over a markup mismatch is a worse failure than the filter quietly not working.
- The filter hangs off Mintlify's `data-component-part` attributes (`update-tag`, `update-tag-list`, `update-content`), verified against a deployed build. If an upgrade renames them the filter stops working, so re-check it after a Mintlify bump.
- **Releases are dated by the commit that added their CHANGELOG section**, read from a full clone of relay-kit. No npm registry: that dates every release in the file (989 versions) rather than only tagged or currently-published ones, and keeps the build offline apart from the clones.
- A changeset whose body starts with `[internal]` never publishes. That is relay-kit's marker for a change with no customer-visible effect.
- **The sync opens a pull request, it does not push to `main`.** `bot/changelog-sync` is rebuilt as `main` plus one commit on every run, so the diff is always exactly what is pending; an existing open PR is updated in place, and is left untouched when the content has not changed. When `main` catches up the branch is deleted, which closes the PR — but only if the branch carries nothing beyond `main`, since deleting a PR head branch discards its review. **The page therefore only updates when someone merges** — the sync is hourly, publication is not.
- Regenerate with `node scripts/build-changelog.mjs`; `--check` fails when the committed page differs from a fresh build. Its only external input is a full-depth clone of relay-kit, which is public — no registry, no secret, and every hand-written source lives in this repo; a PR gate is viable on non-fork branches, and unlike an npm-backed build it will not start failing the moment relay-kit publishes. It would not run on the sync PR itself: `gh` opens that with `GITHUB_TOKEN`, and events from that token trigger no workflows. Consequence to expect either way: a PR that edits a source file gets a preview without that entry, which appears after merge at the next `:17`.

---

## 5. Terminology

- **Relay** — the umbrella name, always capitalized, no italics. Name the platform or protocol when describing a specific responsibility.
- **Relay platform** — quotes, routing, tracking, and application tooling. Capitalize Platform in titles and navigation labels.
- **Relay Protocol** — the protocol integration surface; **Relay Settlement** names its intent-settlement system. Keep Relay Vaults' separate liquidity role explicit.
- **Relay Network** — avoid as a substitute for the platform, protocol, or solver participants; name the responsible layer.
- **Relay Depository Contract** — capitalized, link to `/references/protocol/overview` on first mention.
- **RelayKit** — one word, both caps, when referring to the suite of SDK + Hooks + UI packages. Package names on disk / in imports are lowercase-hyphenated (`relay-kit`, `relay-sdk`, `relay-kit-hooks`, `relay-kit-ui`).
- **SDK** — all caps in prose. The full name is "Relay SDK" on first mention, "the SDK" thereafter.
- **solver** — lowercase in prose (participant role, not a product identity). Use the plural for general descriptions; singular is appropriate for the solver filling an individual order.
- **relayer** — lowercase; use for the transaction-broadcasting role, or when explaining existing API fields. Do not rename wire fields such as `relayerGas` or `RelayerWitness`.
- **quote** / **Quote** — lowercase in prose ("get a quote"); capitalized only when referring to the API/SDK type (e.g. "the `Quote` object").
- **API key** — capital `API`, lowercase `key`. Normalize `API Key` and `api key` variants to `API key` in prose (do not touch code, URLs, or HTTP header names).
- **cross-chain** — hyphenated, lowercase.
- **same-chain** — hyphenated, lowercase.
- **onchain** — one word, no hyphen.
- **Chain names** — use canonical casing: `Ethereum`, `Base`, `Arbitrum`, `Optimism`, `Solana`, `Bitcoin`, `Sui`, `Tron`, `Eclipse`.
- **Token symbols** — all caps, no backticks in prose: `ETH`, `USDC`, `DAI`. Use backticks only when showing the symbol in code or when distinguishing from a token name.
- **Contract addresses** — backticked, lowercased hex.
