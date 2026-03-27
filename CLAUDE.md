# CLAUDE.md

> Project instructions for AI-assisted development.

## Project Overview

**Micro-frontend monorepo** using Webpack 5 Module Federation + pnpm workspaces.

- `apps/shell` — Host/container (port 3000). Owns routing, auth, layout.
- `apps/remote-app` — Example remote micro-frontend (port 3001). Independently deployable.
- `packages/shared` — Shared types, constants, utils.

## Tech Stack

- React 19, TypeScript 5.9, Webpack 5.105, Module Federation 2.2
- react-router-dom 7, Zustand 5, Axios, MUI 7
- MSAL (Azure AD) — auth in shell only
- pnpm workspaces, Husky 9, commitlint

## Commands

```bash
pnpm run dev           # Start all apps in parallel
pnpm run dev:shell     # Shell only (port 3000)
pnpm run dev:remote    # Remote only (port 3001)
pnpm run build         # Build all apps
pnpm run validate      # Lint + typecheck + test + build
pnpm run generate:remote my-app 3002  # Scaffold new remote
```

## Architecture Rules

### Module Federation Pattern
- Shell is the HOST — it defines remotes in webpack config and loads them at runtime
- Remotes are independently deployable — each has its own webpack config, port, and build
- Shell EXPOSES: `acquireToken`, `ErrorBoundary` (consumed by remotes)
- Remotes EXPOSE: `./App` → their `bootstrap.tsx` mount function

### Entry Point Pattern (MUST follow)
```
src/index.ts     → import('./bootstrap')   // Async boundary for shared dep resolution
src/bootstrap.tsx → mount function + standalone dev mount
```
NEVER put code in `index.ts` besides the dynamic import.

### Mount/Unmount Pattern (remotes)
```tsx
export const mount = ({ el, initialPath, onNavigate, isAuthenticated }) => {
  const root = createRoot(el);
  root.render(<MemoryRouter><App /></MemoryRouter>);
  return {
    onParentNavigate: ({ pathname }) => { /* sync from shell */ },
    unmount: () => root.unmount(),
  };
};
```

### Shared Dependencies
- `react`, `react-dom` — singleton: true (ONE instance across all apps)
- `react-router-dom` — singleton: false (each app needs its own router context to avoid "Router inside Router" errors)
- All other deps — shared but not singleton (Module Federation deduplicates)

### Auth Architecture
- MSAL lives ONLY in the shell — no auth packages in remotes
- Shell stores tokens in sessionStorage
- Remotes read tokens from sessionStorage in axios interceptors
- Remotes import `handle401Retry` from `shell/acquireToken` via federation for 401 refresh

### Zustand Stores
- Use `useShallow` with selectors to prevent unnecessary re-renders
- Each app owns its stores — don't share store instances via federation

## What NOT To Do

- Do NOT put code in `index.ts` besides `import('./bootstrap')`
- Do NOT install `@azure/msal-*` in remote apps — auth belongs to the shell
- Do NOT use BrowserRouter in remote apps when loaded by shell — use MemoryRouter
- Do NOT share Zustand stores via federation — each app owns its state
- Do NOT hardcode remote URLs — use env vars (`REACT_APP_MICRO_APP_DOMAIN`)
