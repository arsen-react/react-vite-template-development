# Template plan

What needs to be done to make this template ready for front-end developers to start new projects from. Phases are in priority order. Tick items off as they are finished.

## Phase 1: Make it work

Goal: `npm run build` and `npm run lint` both pass on a fresh clone.

- [x] Rename `src/types.d.ts` to `src/antd-theme.d.ts`. It was hiding `src/types/index.ts`, so imports from `"types"` failed.
- [x] Remove the unused variables and imports reported by `tsc` (`api.ts`, `Button.tsx`, `AdminLayout.tsx`).
- [x] Install the missing ESLint packages. `@eslint-react/eslint-plugin` and `eslint-plugin-import-x` replace `eslint-plugin-react` and `eslint-plugin-import`, which do not support ESLint 10.
- [x] Fix whatever lint reports once it can run.

## Phase 2: Certificates and security

Goal: no shared private keys in the template.

- [x] Remove the `cert/` folder. The dev server now runs on `http://localhost`.
- [x] Add key and certificate files to `.gitignore`.
- [ ] If local HTTPS is needed, have each developer generate their own certificate (for example with `mkcert`).
- [ ] Ask anyone who installed the old certificate as a trusted root to remove it.
- [x] Make production builds work without certificate files.

## Phase 3: API and authentication

Goal: a developer can add an endpoint and use it straight away.

- [ ] Register the API reducer and middleware in `src/store/store.ts`.
- [ ] Move the API base URL to an environment variable and add `.env.example`.
- [ ] Save the new token after a refresh. The retry currently sends the old one.
- [ ] When a refresh fails, clear the token and redirect to login.
- [ ] Add one example endpoint and one example Redux slice.

## Phase 4: Layout and routing

Goal: the starter pages show the patterns developers should copy.

- [ ] Stop the fixed header from covering page content.
- [ ] Connect the sidebar menu to real routes and highlight the active one.
- [ ] Add a 404 page and a route error page.
- [ ] Add a login page and protected routes.
- [ ] Replace the placeholder `Button` component with a real example.
- [ ] Replace the default page title, favicon and logo.

## Phase 5: Dependencies and config

- [x] Add `@ant-design/icons` to `package.json`.
- [x] Remove `fs`, `path` and `@vitejs/plugin-react-refresh`.
- [x] Move the Vite plugins to `devDependencies`.
- [x] Remove `filterWarningsPlugin` from `vite.config.ts`.
- [ ] Decide whether production builds should publish source maps. They are currently on.
- [x] Upgrade all packages to their latest major versions (December 2026).
- [ ] Upgrade TypeScript from 6 to 7 once `typescript-eslint` supports it.
- [ ] Reduce the `vendor` chunk (about 670 kB, 218 kB gzipped), which is over the 600 kB warning limit.

## Phase 6: Team workflow

- [ ] Add a Prettier config and a format script.
- [ ] Add Vitest and React Testing Library with one example test.
- [ ] Add a pre-commit hook that runs lint and formatting.
- [ ] Add a CI workflow that runs type check, lint, tests and build.

## Open decisions

- Is the admin layout part of every project, or an optional example?
- Do projects need translations (i18n) or a dark theme from the start?
