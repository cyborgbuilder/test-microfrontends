# Corporate Microfrontends Proof of Concept

Two small Next.js applications demonstrate Vercel's path-routed microfrontend model in a pnpm/Turborepo monorepo.

| Application | Local port | Routes |
|---|---:|---|
| `corporate-poc-web` | 3000 | `/`, `/about`, `/contact`, and unmatched paths |
| `corporate-poc-careers` | 3001 | `/careers`, `/careers/:path*`, careers assets and API |
| Microfrontends proxy | 3024 | Combined local origin for both applications |

The complete experiment and acceptance criteria are in [MICROFRONTEND_POC_PLAN.md](./MICROFRONTEND_POC_PLAN.md).

## Prerequisites

- Node.js 22 or newer
- pnpm 11 (the repository pins the expected version)
- Git
- A Vercel team that can create two projects and a microfrontends group for deployed tests

If pnpm is not installed globally, use Corepack, which is included with the supported Node.js installation:

```powershell
corepack.cmd pnpm install --frozen-lockfile
corepack.cmd pnpm dev
```

Corepack reads the pinned pnpm version from the root `package.json`. On Windows, the `.cmd` form also avoids PowerShell execution-policy problems with `.ps1` command shims.

## Install and verify

```bash
pnpm install --frozen-lockfile
pnpm check
```

For the first install, omit `--frozen-lockfile` if the lockfile has not been created yet.

Run all local applications through Turborepo:

```bash
pnpm dev
```

On Windows without a global pnpm installation, the equivalent command is:

```powershell
corepack.cmd pnpm dev
```

Open the **Microfrontends Proxy** URL printed in the terminal, expected to be <http://localhost:3024>. Do not use a child application's direct port when testing cross-app routing.

Run only one application to exercise production fallback after the Vercel projects have been deployed:

```bash
pnpm dev:web
pnpm dev:careers
```

Run the browser suite after installing Playwright's Chromium binary:

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

## What to test manually

1. Open `/`, accept the dummy consent value, and enable high contrast.
2. Navigate to `/careers`; confirm the state and shared header persist.
3. Open a role and return to `/about`; confirm route ownership changes correctly.
4. Request `/api/web/health` and `/api/careers/health`.
5. Request `/web-assets/web-mark.svg` and `/careers-assets/careers-mark.svg`.
6. Visit a missing careers role and a missing corporate page; confirm each application renders its own 404.

## Vercel preview setup

The repository is ready for deployment but does not create or modify your Vercel account automatically.

1. Push this repository to a Git provider supported by Vercel.
2. Import it as two Vercel projects:
   - Project `corporate-poc-web`, Root Directory `apps/web`
   - Project `corporate-poc-careers`, Root Directory `apps/careers`
3. Keep **Include source files outside of the Root Directory** enabled for shared workspace packages.
4. Keep **Skip deployment for unchanged projects** enabled.
5. In the Vercel team settings, create a Microfrontends group containing both projects.
6. Select `corporate-poc-web` as the default application.
7. If Vercel assigns different project/domain names, update application keys and `development.fallback` URLs in `apps/web/microfrontends.json` before testing.
8. Deploy Preview first. Verify `/` and `/careers` under the same preview domain.
9. Set a `VERCEL_MFE_DEBUG=1` cookie or use the Vercel Toolbar, then confirm `x-vercel-mfe-app` reports the expected owner for each route.

Do not promote the routing configuration to production until the preview checks in the PoC plan pass.

## Repository map

```text
apps/web                 Default application and microfrontends.json
apps/careers             Independently routed careers application
packages/ui              Shared, build-time UI and state fixture
packages/config-eslint   Shared ESLint flat configuration
packages/config-typescript Shared TypeScript configuration
packages/test-utils      Shared route fixtures and unit tests
tests/e2e                Composite-origin Playwright tests
```

## Important limitations

- Cross-application links perform hard navigations. Vercel's cross-zone link components prefetch to reduce the visible cost.
- Shared UI is compiled into each application; it is not loaded from another app at runtime.
- The fallback URLs in `microfrontends.json` are expected project domains and must be updated if the deployed domains differ.
- The local proxy can validate composition, but independent Preview deployments, debug headers, deployment skipping, and rollback require Vercel projects.
