# Corporate Website Microfrontends — Proof-of-Concept Test Plan

Status: Ready for review
Prepared: 2026-08-10
Scope: Planning only; no production architecture or production code is approved by this document.

## 1. Decision this proof of concept must support

The proof of concept (PoC) will answer one question:

> Does Vercel's path-routed microfrontend model give the corporate website enough deployment and team independence to justify its added operational, navigation, testing, and commercial complexity?

This is not only a routing demo. The test must show that the proposed setup works during local development, pull-request previews, production-like deployment, independent rollback, and shared-package changes.

At the end of the PoC, produce one of three recommendations:

1. **Adopt** — the benefits are demonstrated and all mandatory gates pass.
2. **Adopt with constraints** — the model works, but only with documented limits such as two applications, Next.js-only applications, or central ownership of shared packages.
3. **Do not adopt yet** — a single application in a Turborepo monorepo is currently simpler and meets the team's needs.

Vercel itself recommends considering a Turborepo monorepo, feature flags, or faster compilation before accepting microfrontend complexity. The PoC therefore must demonstrate independent ownership/deployment, not merely prove that multiple applications can render under one domain.

## 2. Working assumptions

- The current workspace is empty, so the PoC will be created from scratch.
- The initial PoC will use a **pnpm workspace with Turborepo**.
- Both dummy applications will use **Next.js App Router and TypeScript**. Keeping the framework constant isolates microfrontend routing and deployment behavior. A mixed-framework test is optional and should only be added if the future corporate site genuinely requires it.
- Vercel will host the deployed portion of the PoC. The full preview/fallback/rollback behavior cannot be validated with local servers alone.
- The PoC intentionally starts with **two Vercel projects**. This matches Vercel's currently included microfrontend-project allowance and prevents a third dummy application from creating an avoidable commercial dependency during the first test.
- Exact dependency versions will be pinned in the lockfile when implementation begins. `turbo` must meet Vercel's local-proxy minimum supported version; do not use unpinned `latest` dependencies in the committed PoC.

## 3. Proposed PoC architecture

### Applications and route ownership

| Application / Vercel project | Responsibility | Owned paths |
|---|---|---|
| `corporate-poc-web` | Default application, global landing pages, and routing configuration | `/`, `/about`, `/contact`, and every unmatched path |
| `corporate-poc-careers` | Independently owned careers area | `/careers`, `/careers/:path*` |

The Vercel project names, workspace package names, and names in `microfrontends.json` should match. If they cannot match, the configuration must declare `packageName` explicitly and a test must cover it.

### Shared packages

| Package | Purpose | Why it is included in the test |
|---|---|---|
| `@corporate/ui` | Header, footer, buttons, tokens, typography | Proves visual consistency and dependency-aware rebuilds |
| `@corporate/config-eslint` | Shared lint configuration | Proves tooling can be centralized without runtime coupling |
| `@corporate/config-typescript` | Shared TypeScript configuration | Proves type rules stay consistent across teams |
| `@corporate/test-utils` | Small helpers/fixtures shared by tests | Proves explicit internal dependency declarations |

Shared UI must be a build-time package. The applications must not rely on cross-application runtime imports or a shared browser-side React store. State that must survive a cross-app navigation should use a deliberate browser or server contract, such as a same-domain cookie, URL state, or `localStorage`.

### Target repository layout

```text
MicroFrontends/
├─ apps/
│  ├─ web/
│  │  ├─ app/
│  │  ├─ microfrontends.json
│  │  └─ package.json
│  └─ careers/
│     ├─ app/
│     └─ package.json
├─ packages/
│  ├─ ui/
│  ├─ config-eslint/
│  ├─ config-typescript/
│  └─ test-utils/
├─ tests/
│  └─ e2e/
├─ package.json
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml
└─ turbo.json
```

`microfrontends.json` belongs at the root of the default application's Vercel Root Directory (`apps/web`), not in both applications.

### Local ports

Use explicit development ports in the PoC configuration (for example, web `3000`, careers `3001`, proxy `3024`). This avoids relying on Unix-style command substitution in package scripts and makes the dummy project reproducible on the current Windows development environment as well as CI.

## 4. Implementation phases

### Phase 0 — Baseline and acceptance agreement

1. Record the available Node.js, pnpm, Git, and Vercel CLI versions.
2. Confirm access to a Vercel team that can create two projects and one microfrontends group.
3. Agree on the route table and the provisional performance thresholds in Section 6.
4. Create a Git repository before relying on Turborepo/Vercel affected-change behavior.
5. Decide which production-like URL can safely be used as the local proxy fallback after the first deployment.

**Exit condition:** prerequisites are available, route ownership is approved, and no credentials are stored in the repository.

### Phase 1 — Monorepo and dummy applications

1. Scaffold the pnpm workspace and Turborepo configuration.
2. Create the two minimal Next.js applications.
3. Add the shared UI/config/test packages and declare every internal dependency explicitly in the consuming package's `package.json`.
4. Give both applications the same header, footer, design tokens, error treatment, analytics test event, and consent/theme-state fixture.
5. Configure deterministic `build`, `dev`, `lint`, `typecheck`, `test`, and `test:e2e` tasks.
6. Configure task outputs and environment-variable inputs so cached builds cannot reuse the wrong environment.

**Exit condition:** clean install, lint, typecheck, unit test, and production build pass from the repository root; a second build demonstrates local Turbo cache hits.

### Phase 2 — Vercel microfrontend integration

1. Install `@vercel/microfrontends` in **both** application packages.
2. Wrap each Next.js configuration with the framework integration required by the package so JavaScript, CSS, and image assets route to the owning application.
3. Add `microfrontends.json` only to `apps/web` with `corporate-poc-web` as the default and `/careers/:path*` assigned to `corporate-poc-careers`.
4. Configure explicit local ports, the local proxy port, and a deployed fallback URL.
5. Add `PrefetchCrossZoneLinks` to both application layouts and record the behavior with and without it.
6. Add Vercel's routing validation test to the default application.

**Exit condition:** the proxy serves both route groups under one localhost origin, and routing unit tests identify the correct owner for every representative path.

### Phase 3 — Vercel projects and preview environment

1. Put the PoC in one Git repository.
2. Create two Vercel projects from that repository:
   - `corporate-poc-web`, Root Directory `apps/web`
   - `corporate-poc-careers`, Root Directory `apps/careers`
3. Keep access to source files outside each Root Directory enabled so shared workspace packages are available during builds.
4. Ensure the pnpm workspace, root lockfile, unique package names, and explicit internal dependencies allow Vercel to calculate the dependency graph.
5. Enable/retain **Skip deployment for unchanged projects**. Do not add an Ignored Build Step unless the normal affected-project behavior is insufficient.
6. Create one Vercel microfrontends group, add both projects, and make `corporate-poc-web` the default.
7. Deploy to Preview first. Enable debug headers with the Vercel Toolbar or the `VERCEL_MFE_DEBUG=1` cookie.
8. Promote only after preview routing and asset tests pass.

**Exit condition:** `/` and `/careers` work under the same preview domain, and `x-vercel-mfe-app` identifies the expected project on each response.

### Phase 4 — Automated and operational experiments

Run the matrix in Section 5 and retain evidence: CI links, deployment IDs, HTTP headers, screenshots, Playwright traces, Lighthouse reports, and rollback timings.

**Exit condition:** every mandatory scenario has a recorded pass/fail result; failures have an owner and severity.

### Phase 5 — Architecture decision

1. Summarize results and developer effort.
2. Compare the result with a simpler alternative: one Next.js application in the same Turborepo.
3. Estimate the number of real route domains/teams and the resulting Vercel project cost.
4. Write a short Architecture Decision Record (ADR) with Adopt, Adopt with constraints, or Do not adopt yet.

**Exit condition:** stakeholders can make the production decision from evidence, not assumptions.

## 5. Test matrix

| ID | Scenario | Procedure | Expected evidence |
|---|---|---|---|
| T01 | Reproducible workspace | Fresh clone, frozen-lockfile install, root build/test | All commands pass with no undeclared dependency access |
| T02 | Route validation | Test `/`, `/about`, `/careers`, `/careers/jobs/123`, an unknown path, query strings, and trailing-slash behavior | Routing utility assigns every path to the documented owner |
| T03 | Full local development | Run both apps through Turbo and browse via the microfrontends proxy | One origin serves both apps; no direct child port is required |
| T04 | Isolated local development | Run only careers; route web requests to the configured deployed fallback | `/careers` is local while `/about` comes from fallback; navigation remains usable |
| T05 | Static asset ownership | Load pages with app-specific CSS, image, font, JS chunk, route handler, and a colliding asset filename | Zero 404s; each asset is served by its owning app |
| T06 | Cross-app navigation | Navigate web → careers → web using the global header | Correct hard-navigation behavior, consistent chrome, focus restored appropriately, no visible broken state |
| T07 | State continuity | Set consent/theme fixture in web, cross to careers, and return | Agreed same-origin state persists; no runtime store is assumed |
| T08 | Independent child change | Change only `apps/careers` and push | Careers deploys; web is skipped; preview combines the correct deployments |
| T09 | Independent default change | Change only `apps/web` and push | Web deploys; careers is skipped or uses the configured preview fallback behavior |
| T10 | Shared dependency change | Change `packages/ui` | Both dependent applications rebuild; unrelated tooling does not cause unnecessary app builds |
| T11 | Turbo cache correctness | Build twice, then change app-only, shared-package, and environment inputs separately | Cache hit/miss pattern matches the package/task graph; no preview value appears in production output |
| T12 | Application-level 404/500 | Request unknown careers route and trigger a careers error | Child owns its 404/error boundary; no redirect loop or accidental default-app response |
| T13 | SEO and discovery | Inspect HTML, metadata, canonical URLs, robots rules, sitemap ownership, structured data, and social cards | One canonical URL per page; no duplicate/missing global metadata; sitemap strategy is documented |
| T14 | Analytics and consent | Trigger page views across both apps with one test session | Events share the intended session/consent identity and do not double-count navigation |
| T15 | Security policy consistency | Compare cookies, CSP, HSTS, CORS, cache headers, and deployment protection behavior | Required policies are consistent; application-specific differences are documented |
| T16 | Preview correctness | Open a pull-request preview where only one app changed | Unchanged app routes resolve through Vercel's preview fallback without a broken composite site |
| T17 | Debuggability | Enable MFE debug mode locally and debug headers remotely | Logs/headers show matched path, target app, and deployment ID; a developer can diagnose a bad route quickly |
| T18 | Child rollback | Deploy a visibly bad careers version, then roll back only careers | The shared domain returns to the previous child version without redeploying web; elapsed time recorded |
| T19 | Default-config rollback | Deploy an intentionally wrong preview route rule, verify failure, and revert before production | Routing returns to the prior configuration; blast radius and recovery steps are documented |
| T20 | Performance comparison | Measure repeated web↔web and web↔careers navigations with the same content fixture, with/without cross-zone prefetch | Five-run medians, network trace, transferred bytes, and user-visible navigation difference recorded |
| T21 | Accessibility continuity | Keyboard and screen-reader smoke test across the route boundary | Skip link, landmarks, heading order, focus, title announcement, and contrast remain correct |
| T22 | Custom-domain production smoke | After all preview gates pass, attach a disposable test domain and repeat routing/header checks | Both projects appear under one domain and route to their current production deployments |

## 6. Acceptance gates

All mandatory gates must pass before recommending production adoption.

### Functional

- 100% of the documented route cases resolve to the intended application locally and in Preview.
- No broken JavaScript, stylesheet, font, image, API/route-handler, or source-map request occurs in the smoke suite.
- Cross-app navigation preserves the agreed consent/theme fixture and does not depend on in-memory state.
- Application-level 404 and error behavior is owned and branded correctly.

### Delivery and independence

- An application-only change builds/deploys that application while the unaffected project is skipped.
- A shared UI change rebuilds all and only its dependent applications.
- A child application can be deployed and rolled back without rebuilding the default application.
- A preview remains navigable when only one application was built for the commit.
- Fresh-clone CI is green, and cached results never cross environment boundaries incorrectly.

### User experience, quality, and SEO

- No visible header/footer layout shift at the route boundary.
- Five-run median Lighthouse scores on both entry pages are at least 90 for Performance and 95 for Accessibility on the agreed test profile. If the real content fixture cannot meet these provisional values, stakeholders must approve replacement budgets before the run—not after seeing results.
- Cross-app navigation performance and transferred bytes are recorded against the same-app control. Any material regression must have an accepted mitigation and owner.
- Canonical URLs, page titles, robots behavior, sitemap ownership, analytics session identity, and consent behavior all pass their checks.

### Operations and security

- A developer can identify the handling application and deployment from Vercel's MFE debug headers.
- The team completes a child rollback in 10 minutes or less during the controlled exercise.
- Required security headers and cookie attributes are consistent across both projects.
- Ownership is explicit for `microfrontends.json`, shared UI, analytics, the global header/footer, incident response, and route conflicts.

### Commercial and organizational

- The proposed production split maps to independently owned business areas with genuinely independent release needs.
- The expected application count and monthly routing volume are costed against the current Vercel plan before approval.
- The team accepts that top-level transitions are hard navigations, even when Next.js prefetch/prerender reduces the visible latency.
- If these benefits are not demonstrated, choose the simpler single-application Turborepo design.

## 7. Suggested CI checks

Run on every pull request:

```text
install (frozen lockfile)
  └─ turbo lint typecheck test build
       └─ routing validation in default app
            └─ deploy two Vercel project previews as affected
                 └─ Playwright smoke tests against the composite preview URL
                      └─ collect headers, traces, and Lighthouse artifacts
```

Use Turborepo's task graph and summaries during initial setup to confirm why each package ran. Environment variables that affect outputs must be included in `env`/`globalEnv` or file inputs; keep application `.env` files within their application package and out of source control.

## 8. Evidence and deliverables

The PoC is complete only when it produces:

- the reproducible dummy monorepo;
- a route-ownership table and owner list;
- automated routing and browser tests;
- two Vercel project configurations and one disposable microfrontends group;
- CI/deployment evidence for app-only and shared-package changes;
- debug-header captures for representative routes;
- performance/accessibility reports and browser traces;
- a tested rollback runbook;
- a security/SEO/analytics checklist;
- an ADR with the final recommendation and cost estimate.

## 9. Estimated execution

| Work | Estimate |
|---|---:|
| Baseline, access, and scaffold | 0.5 day |
| Application/config integration and local proxy | 0.5–1 day |
| Vercel projects/group and preview setup | 0.5 day |
| Automated tests and change-scope experiments | 1 day |
| Performance, rollback, evidence, and ADR | 0.5–1 day |
| **Total** | **3–4 working days** |

The estimate assumes Vercel team/project access is available and no mixed-framework experiment is required.

## 10. Key risks to resolve early

1. **Commercial scaling:** Vercel's current documentation includes two microfrontend projects and lists additional Pro/Enterprise projects at a significant per-project monthly price. Validate current pricing before designing a many-app production split.
2. **Architecture without organizational need:** Multiple deployables add value only when route areas have meaningful ownership or release independence.
3. **Hard navigations:** Top-level cross-app navigation is not equivalent to a single Next.js client transition. Prefetching reduces latency but does not restore shared runtime state.
4. **Shared-package coupling:** A frequently changed central UI package can cause both applications to rebuild, reducing the independence benefit.
5. **Configuration blast radius:** `microfrontends.json` in the default app controls routing for the group. It needs code ownership, review, tests, and a rollback path.
6. **Preview misunderstandings:** A composite preview can contain deployments from different commits via fallback behavior. Testers must be able to see the target deployment IDs.
7. **Policy drift:** Analytics, consent, SEO, cache, and security behavior can silently differ because each application has its own framework configuration.
8. **Windows development:** Shell-specific scripts can make the documented dynamic-port example fail for part of the team; explicit ports are used in this PoC.

## 11. Official references

- [Vercel Microfrontends overview](https://vercel.com/docs/microfrontends)
- [Vercel Microfrontends quickstart](https://vercel.com/docs/microfrontends/quickstart)
- [Vercel path routing](https://vercel.com/docs/microfrontends/path-routing)
- [Vercel local development proxy](https://vercel.com/docs/microfrontends/local-development)
- [Vercel testing and troubleshooting](https://vercel.com/docs/microfrontends/troubleshooting)
- [Vercel managing microfrontends](https://vercel.com/docs/microfrontends/managing-microfrontends)
- [Vercel monorepos](https://vercel.com/docs/monorepos)
- [Turborepo repository structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository)
- [Turborepo package and task graphs](https://turborepo.dev/docs/core-concepts/package-and-task-graph)
- [Turborepo task configuration](https://turborepo.dev/docs/crafting-your-repository/configuring-tasks)
- [Turborepo environment variables and cache safety](https://turborepo.dev/docs/crafting-your-repository/using-environment-variables)

Pricing, plan limits, CLI requirements, and package APIs are time-sensitive and must be rechecked immediately before the implementation/deployment phase.
