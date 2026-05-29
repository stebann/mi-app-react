# mi-app-react

Vite + React 19 + TypeScript (~6.0) SPA. Scaffolded from the default Vite template.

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
- Single-page app, not a monorepo.
- No routing library, no state management library installed.
