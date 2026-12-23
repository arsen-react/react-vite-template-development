# CLAUDE.md

Template for front-end developers to start new React projects from. Keep code generic and easy to copy; no project-specific business logic.

- `README.md`: setup and usage, written for developers
- `STRUCTURE.md`: folder, naming and comment rules, and the steps for adding a feature or page. Follow it for every new file.
- `PLAN.md`: roadmap and known problems. Check it before starting work, and tick items off when done.

Rely on this file instead of rescanning the whole project. Open only the files a task touches. Update this file when structure, conventions or the gotchas below change.

## Stack

React 19, TypeScript 6 (strict), Vite 8 (`@vitejs/plugin-react`), Ant Design 6, axios, React Router 8, i18next with react-i18next, ESLint 10 (flat config, `eslint.config.js`), Prettier (default style), Vitest 5 with React Testing Library. Node `^22.22.2 || ^24.15.0 || >=26.0.0`. Package manager: pnpm, version set in `packageManager`. No state library yet; ask before adding one.

## Commands

- `pnpm dev`: dev server on `http://localhost`
- `pnpm typecheck`: `tsc -b`, checks `src` and `vite.config.ts`
- `pnpm lint`: zero warnings allowed
- `pnpm format`: formats everything except Markdown; `pnpm format:check` only reports
- `pnpm test`: runs all tests once; `pnpm test:watch` reruns them on change
- `pnpm build`: type check and production build

A pre-commit hook (husky, lint-staged) runs ESLint and Prettier on the staged files. GitHub Actions (`.github/workflows/ci.yml`) runs all checks on pull requests to `main` and after each merge. `.github/rulesets/main.json` is a rule to import on GitHub that blocks merging until the `check` job passes; if you rename the job, change it there too.

## Where things are

- `src/main.tsx`: entry, renders `App`
- `src/setupTests.ts`: runs before each test file
- `src/app/App.tsx`: providers (Ant Design `ConfigProvider` and `App`, router)
- `src/app/router.tsx`: all routes, with lazy pages, 404 and error page. Home, Dashboard and Posts are inside `AdminLayout`, with their own error boundary so the sidebar stays; Login and the 404 page are not. No route is protected.
- `src/app/theme.ts`: the light and dark Ant Design themes. Some colours are set by hand because the derived ones have too little contrast.
- `src/i18n/`: `i18n.ts` (setup) and `locales/<language>.json` (all texts). TypeScript reports unknown and missing keys.
- `src/api/`: `apiClient.ts`, the axios instance; on 401 it refreshes the token once for all waiting requests and retries each once. `tokenStorage.ts`: `getToken`, `saveToken`, `clearToken` (`localStorage`).
- `src/config/`: `paths.ts` (route paths), `env.ts` (environment variables, typed in `src/vite-env.d.ts`)
- `src/features/`: example features `posts` (requests, `CreatePostModal`) and `users` (requests). Copy their pattern. `auth` has `LoginForm` and the login request. `settings` has `ThemeSwitch`, `LanguageSwitch` and `useThemeMode`.
- `src/types`, `src/enums`, `src/constants`: global, each split as `features/<feature>/<feature>.<kind>.ts`
- `src/layouts/AdminLayout/`: sidebar and header; menu items are in `navItems.tsx`. `src/layouts/index.ts` exports a lazy loader, like pages.
- `vite.config.ts`: also puts React and the router in their own build file, for caching
- `src/pages/`: one folder per page, with lazy loaders in `index.ts`: `HomePage`, `LoginPage`, `DashboardPage`, `PostsPage` (example, with `postsLoader.ts`), `NotFoundPage`, `ErrorPage`, `LoadingPage`
- `public/logo.svg`: placeholder logo, also the favicon. The app name is only in `<title>` in `index.html`.
- `tsconfig.app.json` covers `src`; `tsconfig.node.json` covers `vite.config.ts`

## Project skills

Installed in `.claude/skills/` and recorded in `skills-lock.json`. Commit both.

- `frontend-design`: use when designing new pages or restyling existing ones. Build with Ant Design components and theme tokens.
- `vercel-react-best-practices`: use when writing or reviewing React code. Skip its Next.js and server rules, and `bundle-barrel-imports`: this project imports its own code through index files on purpose.
- `web-design-guidelines`: use when asked to review UI or accessibility. Keep this project's sentence case for headings and buttons, not Title Case.

### Check the skills before and after every code change

**Before:** pick the skills that match the change, load them, and read the rules that apply.

| Change | Skills |
| --- | --- |
| New page, or a change to how something looks | `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices` |
| Other React code: components, hooks, data loading | `vercel-react-best-practices` |
| Config, types, constants or docs only | None |

**After:**

1. Check the changed files against the same skills and fix what they find. Leave unrelated code alone; report problems there instead.
2. Run `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm test`. Also run `pnpm build` if packages, config or routes changed.
3. Tell the user which skills were checked and what was fixed or skipped.

If a skill disagrees with this file or `STRUCTURE.md`, the project files win.

## Conventions

- Import from other folders through their index only: `@/pages`, never `@/pages/HomePage`. Use relative imports inside the same top folder. ESLint enforces this. `@/` is set in `tsconfig.app.json`.
- Import from `react-router`, and `RouterProvider` from `react-router/dom`. `react-router-dom` is no longer used.
- Named exports only. Every folder has an `index.ts`.
- Load page data in a React Router loader (`<name>Loader.ts` in the page folder) and pass `request.signal` to the requests. After a change, call `revalidate()`. Do not fetch in `useEffect`.
- Never export a lazy page or layout from `src/pages/index.ts` or `src/layouts/index.ts`, only its loader.
- Feature code goes in `src/features/<name>/`. Put requests there as functions that use `apiClient`, not plain `axios` or `fetch`.
- `api`, `config`, `constants`, `enums`, `i18n` and `types` must not import from `app`, `features`, `hooks`, `layouts` or `pages` (circular imports). `features` must not import from `app`.
- Put a test next to the file it tests: `LoginForm.test.tsx`. Find elements by label, role or text, and import `it`, `expect` and `vi` from `vitest`.
- No visible text in components: add it to every file in `src/i18n/locales` and use `t("group.key")` from `useTranslation`. This includes `aria-label`s.
- Use `import type` for types. Use real `enum`s, not `const enum`.
- Keep code comments short: one line, saying why, not what. No comment when the code is clear, and no commented-out code.
- Every colour must work in both themes, with at least 4.5:1 contrast for text. Do not hardcode colours in components.
- Style with Ant Design tokens: `--ant-*` variables in CSS modules, or `theme.useToken()` in components.

## Current gotchas

Remove each one when it is fixed.

- Keep TypeScript on 6.0: `typescript-eslint` does not support 6.1 or newer yet. Check its peer range before upgrading.
- `sideEffects` in `package.json` lets each page download only the features it uses. A file imported only for its effect, such as `import "./setup"`, must be added to that list, or production builds leave it out.
- `VITE_API_URL` defaults to the JSONPlaceholder test API, which does not save changes.
- After adding a package, restart the dev server if a page fails with "Failed to fetch dynamically imported module".
- The token header (`token`), refresh address (`/refreshToken`) and response (`{ token }`) (see the auth constants and types) are placeholders until there is a real backend.
- The login is fake: `requestLogin` in `src/features/auth/authApi.ts` accepts any valid email with any password and returns a fixed token.
- The theme is set by a script in `index.html` before React starts, so the page does not flash. Its `"theme"` key must match `SettingsStorageKey.Theme`.
- Import Ant Design languages from `antd/locale/<code>`.
- Routes are not protected, and clearing the token does not redirect to `/login`.
