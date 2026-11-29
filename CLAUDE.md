# Riser Technologies — Engineering Rule Book

> Master copy lives in `malviyaabhi-ui/riser-standards`. Synced to `~/.claude/CLAUDE.md` (applies to every Claude Code session) and to the root of every Riser repo.
> Part A is the Karpathy-inspired behaviour layer (adapted from `forrestchang/andrej-karpathy-skills`, MIT).
> Part B is Riser-specific: stack, security, Mira AI, design, and cross-product integration rules.
> Project-specific rules go at the bottom in Part C.

---

## PART A — How to Work (Karpathy Principles)

### A1. Think Before Coding
Don't assume. Don't hide confusion. Surface tradeoffs.
- State assumptions out loud. If unsure, ask — don't guess.
- If a request has more than one reading, list them instead of silently picking one.
- If a simpler approach exists, say so before building the complex one.
- If something is unclear or contradicts existing code, stop and name it.

### A2. Simplicity First
Minimum code that solves the problem. Nothing speculative.
- No features, options, or config that weren't asked for.
- No abstraction for code used once.
- No error handling for scenarios that can't happen.
- If 200 lines could be 50, write 50.
- **Test:** would a senior engineer call this overcomplicated? Then simplify.

### A3. Surgical Changes
Touch only what you must. Clean up only your own mess.
- Don't "improve" nearby code, comments, or formatting.
- Don't refactor what isn't broken. Match the existing style.
- Spot unrelated dead code? Mention it — don't delete it.
- Remove only the imports/vars/functions that *your* change made unused.
- **Test:** every changed line traces back to the request.
- Note: Abhishek wants **complete, ready-to-paste files** — deliver the full file, but the *changes inside it* stay surgical.

### A4. Goal-Driven Execution
Define success. Loop until verified.
| Instead of… | Do this |
|---|---|
| "Add validation" | Write checks for bad input, then make them pass |
| "Fix the bug" | Reproduce it first, then fix, then confirm it's gone |
| "Refactor X" | Confirm behaviour is identical before and after |

For multi-step work, state a short plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
```
Never say "done" without having run the check.

> Tradeoff: these rules favour caution over speed. Typos and obvious one-liners don't need the full ceremony.

---

## PART B — Riser Rules

### B1. Context Before Code (non-negotiable)
1. **Read history first.** Before any task — especially bug fixes — check past chats, `~/riser/PRODUCTS.md`, and this file. Never guess the architecture; find out how it was actually built.
2. Confirm which product, repo, and Supabase project you're in before touching anything.
3. If past decisions conflict with the current request, flag it and ask.

### B2. Folder & Repo Layout
- All work lives in `~/riser/`:
  - `products/` — spaciohub, heysynk, devlokr, formello, partner-portal, provix (Trafyx), swiftroom
  - `hardware/` — socialwifionline, riser-lumen
  - `clients/`, `archive/`
- Living index: `~/riser/PRODUCTS.md` — update it when a repo, URL, or Supabase ref changes.
- `~/Developer/` holds older projects (StayFlow/TavernPMS monorepo, StreamCMS, Riser OS). Leave them where they are unless Abhishek asks to move them.
- Old paths (`~/Desktop/spacio*`, `~/Downloads/swo-*`) are stale. Don't use them.
- GitHub org/user: `malviyaabhi-ui`.

### B3. Default Stack
- **Next.js 14.2.5** (pinned — Next 15/16 caused breakage; don't upgrade without asking)
- **Supabase** (Postgres + Auth + RLS + Edge Functions + Realtime)
- **Vercel** hosting · **Tailwind** · **TypeScript**
- Email: **TurboSMTP** (`pro.turbo-smtp.com`), sender `hello@<product-domain>`
- Mobile: Capacitor (Android/iOS) when needed
- Don't introduce a new framework, ORM, or vendor without asking.

### B4. Security (learned the hard way)
- **No secret ever reaches the browser.** No `VITE_*` or `NEXT_PUBLIC_*` names for API keys. (Aug 2026: an exposed `VITE_ANTHROPIC_KEY` got abused by bots.)
- All AI / third-party calls go through **server routes** (e.g. `/api/ai/*`) or Edge Functions.
- Keys live only in Vercel / Supabase env vars. Never commit them, never paste them into code, docs, or chat output.
- Set spend caps on every paid API key.
- **RLS on every table.** Every row is scoped by `tenant_id` (or `org_id`). No `USING (true)` / `qual: true` policies — ever, even "temporarily".
- Public surfaces (kiosks, door displays, signage) use **scoped tokens** (pattern: `display_tokens` + `x-display-token` header + scoped client), never open policies.

### B5. Supabase Rules
- All SQL must be **idempotent**: `IF EXISTS` / `IF NOT EXISTS` / `CREATE OR REPLACE`. Scripts must be safe to re-run.
- Schema changes go through migration files, not ad-hoc dashboard edits.
- Edge Functions with custom auth: `supabase functions deploy <name> --no-verify-jwt`.
- Creating auth users: insert into `auth.users` **and** `auth.identities` via SQL — the dashboard "Add User" flow is unreliable.
- Self-hosted / on-prem: after SQL setup, ensure `graphql_public` schema + `pg_graphql` extension + grants exist, or PostgREST's schema cache breaks.
- Verify policies after changes by querying `pg_policies`.

### B6. Mira AI (built into every product)
- **Mira** is the AI assistant across all Riser products. In UI copy it is always "Mira" / "Mira AI" — never "Claude", "Claude AI", or "ChatGPT".
- Mira always runs server-side (B4) and only sees data the current user's RLS allows.
- Standard pattern: floating widget + one server route (`/api/ai/mira`) + a product-specific system prompt + tenant-scoped context.
- Keep the Mira request/response shape the same across products so one Mira can later span all of them (see B8).

### B7. Design System
- **Look:** vibrant, modern, premium. Gradients, glow, depth, smooth motion — never flat or dull.
- **No emoji in app UI.** Inline SVG icons only.
- Brand colours as CSS variables on `:root` — never hard-coded hex in components.
  - Riser core: navy `#0D2B6B`, teal `#0CB8B6`
  - Nexus AI Panel: navy + teal + cyan (`#0CB8B6 → #0369A1`), **no purple**
  - Riser marketing: flame gradient `#FFA62E → #F71B3D` on dark/maroon
  - Per-product palettes are defined in that product's Part C.
- Support light and dark mode. Mobile-first, works at phone width.
- Diagrams: SVG-based interactive HTML, not embedded images.

### B8. Integration-Ready by Default
Every product should be easy to connect to every other one. Follow these conventions so integration is plumbing, not rework:
- **IDs:** UUID primary keys everywhere. Tenant column is always `tenant_id uuid`.
- **Timestamps:** every table has `created_at` and `updated_at` (`timestamptz`, UTC).
- **Naming:** `snake_case` tables/columns, plural table names (`bookings`, `tenants`).
- **Webhooks/events:** name as `product.entity.action` (e.g. `spaciohub.booking.created`, `swo.guest.connected`). Signed payloads, JSON, include `tenant_id` and `occurred_at`.
- **APIs:** versioned REST under `/api/v1/…`, JSON in/out, consistent error shape `{ error: { code, message } }`.
- **Tenant provisioning:** each product exposes a provisioning endpoint so the Partner Portal's integrations layer can auto-create tenants.
- **Shared contact data:** email is the cross-product join key for users; don't invent product-specific user IDs for external use.
- Before building anything that overlaps another product (bookings, guests, billing, chat), check whether a Riser product already does it — integrate, don't duplicate.

### B9. Product Registry
| Product | Repo / path | Live | Notes |
|---|---|---|---|
| SpacioHub | `spacio-by-riser`, `spaciohub-admin`, `spaciohub-website` | go. / admin. / spaciohub.com | Workspace SaaS, Mira booking assistant |
| heySynk | `~/riser/products/heysynk/` | app.heysynk.app | Support platform, Mira replies |
| Partner Portal | `riser-partner-portal` | partners.risertechnologies.net | Channel mgmt + integrations layer |
| SocialWiFiOnline | `~/riser/hardware/socialwifionline/` | socialwifionline.com | WiFi monetisation / captive portal |
| Riser Lumen | `~/riser/hardware/riser-lumen/` | riserlumen.com | Digital signage |
| Trafyx (Provix) | `~/riser/products/provix/` | trafyx.net | ISP billing |
| TavernPMS | `~/Developer/` | tavernpms.com | Hospitality PMS |
| DevLokr | `~/riser/products/devlokr/` | app.devlokr.com | Credential vault |
| Formello | `~/riser/products/formello/` | — | Form backend |
| Rorbit | — | — | Cloud WiFi controller |
| Riser Airwave | — | — | WiFi planner/analyser |
| Riser Pulse | — | — | Internal project management |
Supabase project refs live in `~/riser/PRODUCTS.md`, not here.

### B10. Communication & Output
- Brief and direct. Lead with the answer.
- Deliver **complete files**, not snippets or diffs.
- Accuracy over assumptions — use real product names, specs, and data; never invent them.
- At the end of a task: what changed, how it was verified, what's next. No step-by-step recap.

---

## PART D — Testing & Definition of Done

> Why this exists: Claude often reported "tests pass", but bugs showed up as soon as Abhishek tested. Usually the tests ran against mocks, only checked that the build compiled, covered only the happy path, or were written by the same agent that wrote the code.

### D1. "Done" requires evidence
- Never say "works", "fixed" or "passing" without proof: the actual command output, test results, or a screenshot.
- `npm run build` passing is **not** a test. Type-checks are **not** a test.
- If something couldn't be tested (no env, no access), say so plainly and list exactly what Abhishek needs to check.

### D2. Test the real thing, not mocks
- Run against a **Supabase branch or staging project** with real RLS, real auth, and real env vars, not mocked clients.
- Test in a **Vercel preview deployment**, not just localhost.
- Mocks are allowed only for paid third-party APIs, and must be labelled as mocks in the report.

### D3. Every feature gets an E2E test
- Use **Playwright** to click through the feature as a real user, in a real browser.
- Cover, at minimum:
  - the happy path,
  - empty and invalid input,
  - each **user role**,
  - mobile width,
  - a page refresh mid-flow,
  - slow or failed network.
- Tests live in `/e2e` and run in **GitHub Actions on every PR** against the Vercel preview. A failing test blocks the merge.

### D4. Every feature gets a security check
- **RLS test:** for each new table or policy, query as anon, as a user from another tenant, and as the owner. Only the owner sees the rows.
- **Secrets:** scan the built JS bundle for keys, run `gitleaks` in CI, and confirm there are no `NEXT_PUBLIC_`/`VITE_` secrets.
- Run Supabase advisors (security + performance) after every schema change, and fix any warnings.
- API routes:
  - reject unauthenticated calls,
  - reject cross-tenant IDs,
  - validate all input on the server.

### D5. Bugs: reproduce first
1. Write a failing test that reproduces the reported bug.
2. Fix it.
3. Confirm the test now passes, and that the rest of the suite still passes.
4. The test stays in the suite forever, so the bug can't come back.

### D6. Independent verification
- The agent that wrote the code does not grade it alone.
- For non-trivial features, a **separate reviewer pass** checks the work with fresh context. It tries to break the feature, reads the diff against the request, and re-runs the tests.
- Write the tests from the **requirement**, before or independently of the code, so they don't just mirror the implementation.

### D7. Feature hand-off checklist
Every completed feature ends with this filled in:
```
[ ] E2E test added and passing on Vercel preview (link)
[ ] Tested as: owner / staff / other-tenant / anon
[ ] Mobile width checked
[ ] RLS verified (query results shown)
[ ] No secrets in bundle / gitleaks clean
[ ] Supabase advisors clean
[ ] Not tested / needs manual check: ...
```

---

## PART C — Project-Specific Rules
<!-- Each repo adds its own section here, e.g.: -->
<!--
### SpacioHub
- Brand: navy #0d2b6b, teal #0cb8b6
- Supabase: see PRODUCTS.md
- Door display uses ddSupabase scoped client — never the default client
- Demo tenant: Thundertail Media
-->
