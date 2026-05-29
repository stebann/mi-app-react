# mi-app-react

Learning project — built with production-grade architecture and best practices as if it were a large app.

Vite + React 19 + TypeScript (~6.0) SPA. React Router v7 for routing.

## Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | `tsc -b && vite build` — typecheck first, then bundle |
| `npm run lint` | ESLint flat config (eslint.config.js) |
| `npm run preview` | Serve production build locally |

No test runner is configured.

## TypeScript quirks

- `verbatimModuleSyntax` — use `import type` / `export type` for type-only imports.
- `erasableSyntaxOnly` — no enums, no namespaces, no parameter properties.
- Project references: `tsconfig.app.json` (src/) and `tsconfig.node.json` (vite.config.ts). To typecheck without building: `tsc -b`.
- `"types": ["vite/client"]` in app tsconfig — `import.meta.env` etc. are typed.

## Build toolchain

- **Vite 8** with `@vitejs/plugin-react` (uses [Oxc](https://oxc.rs), not SWC or Babel).
- CSS nesting is native (no PostCSS/Sass preprocessor).
- React Compiler is explicitly NOT enabled.

## Architecture

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`.
- Router: `createBrowserRouter` in `src/routes/index.tsx`, rendered via `RouterProvider` in `App.tsx`.
- Pages live in `src/pages/<Name>/index.tsx` — one folder per view.
- Generic/reusable components in `src/components/ui/`. Layout components in `src/components/layout/`.
- Custom hooks in `src/hooks/`, API services in `src/services/`, utilities in `src/utils/`, shared types in `src/types/`.
- Routes currently: `/login` (Login), `*` (NotFound). Root `/` redirects to `/login`.

## Project ethos

- Every feature should follow the patterns of a real production app: centralized routing, separation of concerns, reusable UI primitives, typed services.
- Simplicity is valued, but never at the cost of scalability.
