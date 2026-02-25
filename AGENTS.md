## Cursor Cloud specific instructions

This is a **frontend-only** React + Vite + TypeScript SPA (Agent Orchestration System Design), exported from Figma Make. There is no backend, database, or API — all data is mocked client-side.

### Running the app

- `npm run dev` — starts Vite dev server on `localhost:5173`
- `npm run build` — production build to `dist/`

### Key gotcha: `figma:asset/` imports

The codebase uses `figma:asset/<hash>.png` import paths (a Figma Make convention). A custom Vite plugin in `vite.config.ts` (`figmaAssetResolver`) resolves these to local files in `src/assets/`. If you see unresolved asset errors, ensure this plugin is present.

### Lint / Test

- No ESLint config or test framework is set up. There are no `lint` or `test` scripts in `package.json`.
- The only available checks are `npm run build` (TypeScript + Vite compilation) and manually verifying the running app in a browser.
