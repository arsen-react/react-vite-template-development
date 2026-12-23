# Template plan

What needs to be done to make this template ready for front-end developers to start new projects from. Phases are in priority order. Tick items off as they are finished.

## Phase 2: Certificates and security

**Skipped for now.**

Goal: no shared private keys in the template.

- [x] Remove the `cert/` folder. The dev server now runs on `http://localhost`.
- [x] Add key and certificate files to `.gitignore`.
- [ ] If local HTTPS is needed, have each developer generate their own certificate (for example with `mkcert`).
- [ ] Ask anyone who installed the old certificate as a trusted root to remove it.
- [x] Make production builds work without certificate files.

## Phase 3: API and authentication

Goal: a developer can add an endpoint and use it straight away.

- [x] Replace Redux and RTK Query with an axios client (`src/api/apiClient.ts`).
- [x] Move the API base URL to an environment variable and add `.env.example`.
- [x] Save the new token after a refresh and use it for the retry.
- [x] When a refresh is rejected, clear the token.
- [x] Add example endpoints: `posts` (list, create, delete) and `users` (list), using the JSONPlaceholder test API.
- [x] Add a page that uses them, with paging, loading, error and empty states.
- [ ] Redirect to login when the token is cleared. The login page exists now; do this together with protected routes (Phase 4).

## Phase 4: Layout and routing

Goal: the starter pages show the patterns developers should copy.

- [x] Stop the fixed header from covering page content.
- [x] Connect the sidebar menu to real routes and highlight the active one.
- [x] Add a 404 page and a route error page.
- [x] Add a login page. There is no backend yet, so it saves a fake token; the request is in `src/features/auth/authApi.ts`.
- [ ] Add protected routes. Skipped for now.
- [ ] Add a link to the login page and a log out button. Neither exists yet.
- [x] Remove the placeholder `Button` component.
- [x] Replace the default page title, favicon and logo with neutral placeholders.
- [x] Choose a darker brand green in `src/app/theme.ts`: `#4F7212`, 5.6:1 contrast with white.

## Phase 5: Dependencies and config

- [x] Add `@ant-design/icons` to `package.json`.
- [x] Remove `fs`, `path` and `@vitejs/plugin-react-refresh`.
- [x] Move the Vite plugins to `devDependencies`.
- [x] Remove `filterWarningsPlugin` from `vite.config.ts`.
- [x] Do not publish source maps in production builds, so the original source code is not public.
- [x] Upgrade all packages to their latest major versions (December 2026).
- [ ] Upgrade TypeScript from 6 to 7 once `typescript-eslint` supports it. Still blocked in December 2026: version 8.77.0 supports only TypeScript below 6.1.
- [x] Restructure `src` and use the current patterns of each library.
- [x] Agree on the folder structure and describe it in `STRUCTURE.md`.
- [x] Keep only one lockfile: delete `package-lock.json` and use pnpm.
- [x] Split packages by page, so a page's own components, such as the table, are downloaded only with that page.
- [x] Reduce the main file, which was 712 kB. `AdminLayout` now loads only when a page needs it, and React and the router have their own file, which stays cached when only app code changes. The largest file is now 350 kB.
- [x] Stop pages from downloading features they do not use, with `sideEffects` in `package.json`.

## Phase 6: Team workflow

- [x] Add a Prettier config and a format script. It uses Prettier's default style.
- [x] Add Vitest and React Testing Library with one example test: `src/features/auth/LoginForm.test.tsx`.
- [x] Add a pre-commit hook that runs lint and formatting, with husky and lint-staged.
- [x] Add a CI workflow that checks formatting, types and lint, and runs the tests and build: `.github/workflows/ci.yml`.
- [ ] Import `.github/rulesets/main.json` in the GitHub settings, so a pull request cannot be merged until CI passes. The steps are in `README.md`.

## Phase 7: Languages and themes

- [x] Add translations with i18next: English, and German as an example.
- [x] Add a dark theme with a short fade when switching. It follows the system setting until the user chooses.
- [x] Show the sidebar and header on the home page too.

## Open decisions

- Do projects need a state library (such as Zustand) or request caching (such as TanStack Query)? Neither is installed.
- Is the admin layout part of every project, or an optional example?
