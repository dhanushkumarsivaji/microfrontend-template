<div align="center">

# Micro-Frontend Template

### Production-ready micro-frontend monorepo with Webpack 5 Module Federation, React 19, and TypeScript.

[![CI](https://github.com/YOUR_USERNAME/microfrontend-template/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/microfrontend-template/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)
[![Webpack](https://img.shields.io/badge/Webpack-5.105-8dd6f9.svg)](https://webpack.js.org/)
[![Module Federation](https://img.shields.io/badge/Module_Federation-2.2-blue.svg)](https://module-federation.io/)
[![pnpm](https://img.shields.io/badge/pnpm-9-f69220.svg)](https://pnpm.io/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Shell + Remote** | **Runtime composition** | **Independent deployment** | **Shared auth** | **AI-ready**

</div>

---

## Why This Template?

Setting up a micro-frontend architecture from scratch takes weeks — Module Federation config, shared dependency strategy, auth federation, history sync, standalone dev mode, CI/CD. This template gives you a **working, enterprise-grade setup** based on patterns from a real production system serving 10+ micro-frontends.

### What's Included

| Feature | Details |
|---|---|
| **Module Federation 2.2** | `@module-federation/enhanced` — the latest official package |
| **Shell (Host)** | React 19 + react-router-dom 7 + MUI 7 + auth + layout |
| **Remote App** | Mount/unmount pattern, standalone dev, MemoryRouter |
| **Shared Package** | Types, constants, utils — consumed by all apps |
| **Auth Federation** | Shell owns MSAL, exposes `acquireToken` via federation |
| **401 Token Refresh** | Remotes import `handle401Retry` from shell — no duplicate auth |
| **Bidirectional Navigation** | Shell ↔ remote history sync with onNavigate callbacks |
| **Standalone Dev** | Each remote runs independently on its own port |
| **TypeScript Strict** | Full type safety, federation type declarations |
| **Zustand 5** | State management per app (no cross-app store sharing) |
| **pnpm Workspaces** | Monorepo with shared dependencies |
| **Remote Generator** | `pnpm run generate:remote my-app 3002` — scaffold new remotes |
| **CI/CD** | GitHub Actions — lint, typecheck, build all apps |
| **Dependabot** | Grouped updates (webpack, react, MUI) |
| **AI Config** | CLAUDE.md for AI-assisted development |

---

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      SHELL (Host)                            │
│                    localhost:3000                             │
│                                                              │
│  ┌─────────┐  ┌─────────┐  ┌──────────────┐                │
│  │ Header  │  │ Routes  │  │ Auth (MSAL)  │                │
│  └─────────┘  └────┬────┘  └──────┬───────┘                │
│                     │              │                          │
│     ┌───────────────┼──────────────┘                        │
│     │               │                                        │
│  Exposes:        Loads at runtime:                           │
│  - acquireToken  - remoteApp/App (port 3001)                │
│  - ErrorBoundary - dashboard/App (port 3002)  ← add more   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
        │ Module Federation │
        ▼                   ▼
┌──────────────┐   ┌──────────────┐
│  Remote App  │   │  Dashboard   │   ← generate with script
│  port 3001   │   │  port 3002   │
│              │   │              │
│  Standalone  │   │  Standalone  │
│  + Federated │   │  + Federated │
└──────────────┘   └──────────────┘

┌──────────────────────────────┐
│     packages/shared          │
│  Types, constants, utils     │
│  Consumed by all apps        │
└──────────────────────────────┘
```

### Project Structure

```
microfrontend-template/
  apps/
    shell/                     # Host — owns routing, auth, layout
      config/
        webpack.common.js      # Shared webpack config (loaders, plugins)
        webpack.dev.js         # Dev: Module Federation + HMR + CORS
        webpack.prod.js        # Prod: content hashes + gzip + remote URLs from env
      src/
        index.ts               # Async boundary: import('./bootstrap')
        bootstrap.tsx          # App mount with BrowserRouter
        App.tsx                # Routes + ThemeProvider + Suspense
        components/
          Header.tsx           # Navigation bar
          ErrorBoundary.tsx    # Exposed via federation to remotes
        pages/
          Home.tsx             # Shell home page
          RemoteApp.tsx        # Loads remote via federation + handles errors
        store/
          useAuthStore.ts      # Auth state (Zustand 5)
          useGlobalStore.ts    # Global snackbar state
        utils/
          acquireToken.ts      # Token management — exposed to remotes
        types.d.ts             # Federation remote type declarations
      .env.local               # Dev environment variables
      .env.example             # Template for env vars

    remote-app/                # Example remote micro-frontend
      config/
        webpack.common.js
        webpack.dev.js         # Exposes ./App, imports from shell
        webpack.prod.js
      src/
        index.ts               # Async boundary
        bootstrap.tsx          # mount() + standalone dev mode
        App.tsx                # App root (receives props from shell)
        pages/
          Dashboard.tsx        # Example page
        store/
          useAppStore.ts       # App-local state
        utils/
          axios.ts             # HTTP client with 401 retry via shell
        types.d.ts             # Shell module type declarations
      .env.local
      .env.example

  packages/
    shared/                    # Shared code — consumed by all apps
      src/
        types/index.ts         # AppInfo, UserProfile, RemoteMountProps
        constants/index.ts     # ROUTES, SESSION_KEYS, HTTP_STATUS
        utils/index.ts         # buildUrl, sleep, retry

  .github/
    workflows/ci.yml           # Lint + typecheck + build all apps
    dependabot.yml             # Grouped dependency updates
  scripts/
    generate-remote.sh         # Scaffold new remote apps
  CLAUDE.md                    # AI instructions
  pnpm-workspace.yaml          # Monorepo config
  tsconfig.base.json           # Shared TypeScript config
```

---

## Quick Start

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/microfrontend-template.git
cd microfrontend-template

# Install (pnpm required)
pnpm install

# Start all apps in parallel
pnpm run dev
```

- **Shell**: http://localhost:3000
- **Remote App** (standalone): http://localhost:3001

Navigate to "Remote App" in the shell to see the federated micro-frontend loaded at runtime.

### Available Scripts

| Command | Description |
|---|---|
| `pnpm run dev` | Start all apps in parallel |
| `pnpm run dev:shell` | Start shell only (port 3000) |
| `pnpm run dev:remote` | Start remote only (port 3001) |
| `pnpm run build` | Build all apps for production |
| `pnpm run lint` | Lint all apps |
| `pnpm run typecheck` | TypeScript check all apps |
| `pnpm run validate` | Full CI check |
| `pnpm run generate:remote my-app 3002` | Scaffold a new remote |

---

## Key Patterns

### 1. Module Federation Entry Point

Every app has the same async boundary pattern:

```ts
// src/index.ts — ONLY this line, nothing else
import('./bootstrap');
```

This ensures shared dependencies are resolved before any app code runs.

### 2. Remote Mount/Unmount

Remotes export a `mount` function that the shell calls:

```tsx
export const mount = ({ el, initialPath, onNavigate, isAuthenticated }) => {
  const root = createRoot(el);
  root.render(<MemoryRouter initialEntries={[initialPath]}><App /></MemoryRouter>);
  return {
    onParentNavigate: ({ pathname }) => { /* shell → remote nav sync */ },
    unmount: () => root.unmount(),
  };
};
```

### 3. Auth Federation

Auth lives **only in the shell**. Remotes access tokens via:
- **sessionStorage** — read tokens directly in axios interceptors
- **Federation import** — `import { handle401Retry } from 'shell/acquireToken'` for 401 refresh

### 4. Shared Dependencies

```js
// In webpack config
shared: {
  react: { singleton: true },      // ONE instance across all apps
  'react-dom': { singleton: true },
  'react-router-dom': { singleton: true },
  // All other deps: shared but not singleton (deduplicated at runtime)
}
```

### 5. Standalone Dev Mode

Each remote can run independently. `bootstrap.tsx` checks for a dev root element:

```tsx
const devRoot = document.getElementById('_remote-dev-root');
if (devRoot) {
  createRoot(devRoot).render(<BrowserRouter><App /></BrowserRouter>);
}
```

---

## Adding a New Remote

### Quick Way (Generator)

```bash
pnpm run generate:remote my-dashboard 3002
```

### Manual Checklist

1. Create `apps/my-dashboard/` with webpack configs
2. Add to `apps/shell/config/webpack.dev.js` remotes
3. Add to `apps/shell/config/webpack.prod.js` remotes
4. Create `apps/shell/src/pages/MyDashboard.tsx`
5. Add route in `apps/shell/src/App.tsx`
6. Add type declarations in `apps/shell/src/types.d.ts`
7. Add to `pnpm-workspace.yaml` (automatic — `apps/*`)

---

## Tech Stack

| Category | Tool | Version |
|---|---|---|
| UI Framework | React | 19.2 |
| Language | TypeScript | 5.9 |
| Bundler | Webpack | 5.105 |
| Module Federation | @module-federation/enhanced | 2.2 |
| Routing | react-router-dom | 7.13 |
| State | Zustand | 5.0 |
| HTTP | Axios | 1.13 |
| UI Components | MUI (Material UI) | 7 |
| Auth | MSAL (Azure AD) | 5.6 |
| Package Manager | pnpm | 9 |
| Git Hooks | Husky + lint-staged + commitlint | 9 + 16 + 20 |
| CI/CD | GitHub Actions | - |

---

## Customization Checklist

- [ ] `package.json` (root) — name, description, repository
- [ ] `apps/shell/.env.local` — Azure AD credentials, API URLs
- [ ] `apps/remote-app/.env.local` — API URLs
- [ ] `apps/shell/src/App.tsx` — add routes for your remotes
- [ ] `apps/shell/config/webpack.dev.js` — add remote URLs
- [ ] `apps/shell/config/webpack.prod.js` — add production remote URLs
- [ ] Remove example pages or use as reference
- [ ] `pnpm run validate` to verify everything works

---

## License

[MIT](LICENSE)
