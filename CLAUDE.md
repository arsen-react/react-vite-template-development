# CLAUDE.md

Template for front-end developers to start new React projects from. Keep code generic and easy to copy; no project-specific business logic.

- `README.md`: setup and usage, written for developers
- `STRUCTURE.md`: folder, naming and comment rules, and the steps for adding a feature or page. Follow it for every new file.
- `PLAN.md`: roadmap and known problems. Check it before starting work, and tick items off when done.

Rely on this file instead of rescanning the whole project. Open only the files a task touches. Update this file when structure, conventions or the gotchas below change.

## Stack

React 19, TypeScript 6 (strict), Vite 8 (`@vitejs/plugin-react`), Ant Design 6, axios, React Router 8, ESLint 10 (flat config, `eslint.config.js`). Node `^22.22.0 || >=24.11.0`. Package manager: pnpm. No tests and no state library yet; ask before adding one.

## Commands

- `pnpm dev`: dev server on `http://localhost`
- `pnpm typecheck`: `tsc -b`, checks `src` and `vite.config.ts`
- `pnpm lint`: zero warnings allowed
- `pnpm build`: type check and production build

## Where things are

- `src/main.tsx`: entry, renders `App`
- `src/app/App.tsx`: providers (Ant Design `ConfigProvider` and `App`, router)
- `src/app/router.tsx`: all routes, with lazy pages, 404 and error page. Dashboard and Posts are inside `AdminLayout`, with their own error boundary so the sidebar stays; Home and Login are not. No route is protected.
- `src/app/theme.ts`: Ant Design theme: the brand green and its two light tints, set by hand because the derived ones are grey
- `src/api/`: `apiClient.ts`, the axios instance; on 401 it refreshes the token once for all waiting requests and retries each once. `tokenStorage.ts`: `getToken`, `saveToken`, `clearToken` (`localStorage`).
- `src/config/`: `paths.ts` (route paths), `env.ts` (environment variables, typed in `src/vite-env.d.ts`)
- `src/features/`: example features `posts` (requests, `CreatePostModal`) and `users` (requests). Copy their pattern. `auth` has `LoginForm` and the login request.
- `src/types`, `src/enums`, `src/constants`: global, each split as `features/<feature>/<feature>.<kind>.ts`
- `src/layouts/AdminLayout/`: sidebar and header; menu items are in `navItems.tsx`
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
2. Run `pnpm typecheck` and `pnpm lint`. Also run `pnpm build` if packages, config or routes changed.
3. Tell the user which skills were checked and what was fixed or skipped.

If a skill disagrees with this file or `STRUCTURE.md`, the project files win.

## Conventions

- Import from other folders through their index only: `@/pages`, never `@/pages/HomePage`. Use relative imports inside the same top folder. ESLint enforces this. `@/` is set in `tsconfig.app.json`.
- Import from `react-router`, and `RouterProvider` from `react-router/dom`. `react-router-dom` is no longer used.
- Named exports only. Every folder has an `index.ts`.
- Load page data in a React Router loader (`<name>Loader.ts` in the page folder) and pass `request.signal` to the requests. After a change, call `revalidate()`. Do not fetch in `useEffect`.
- Never export a lazy page from `src/pages/index.ts`, only its loader.
- Feature code goes in `src/features/<name>/`. Put requests there as functions that use `apiClient`, not plain `axios` or `fetch`.
- `api`, `config`, `constants`, `enums` and `types` must not import from `app`, `features`, `hooks`, `layouts` or `pages` (circular imports). `features` must not import from `app`.
- Use `import type` for types. Use real `enum`s, not `const enum`.
- Keep code comments short: one line, saying why, not what. No comment when the code is clear, and no commented-out code.
- Style with Ant Design tokens: `--ant-*` variables in CSS modules, or `theme.useToken()` in components.

## Current gotchas

Remove each one when it is fixed.

- Keep TypeScript on 6.0: `typescript-eslint` does not support 6.1 or newer yet. Check its peer range before upgrading.
- The build warns that the main file is over 500 kB. This is not an error.
- All features are built into one file, so opening any page that uses a feature downloads all of them (see `PLAN.md`, Phase 5).
- `VITE_API_URL` defaults to the JSONPlaceholder test API, which does not save changes.
- After adding a package, restart the dev server if a page fails with "Failed to fetch dynamically imported module".
- The token header (`token`), refresh address (`/refreshToken`) and response (`{ token }`) (see the auth constants and types) are placeholders until there is a real backend.
- The login is fake: `requestLogin` in `src/features/auth/authApi.ts` accepts any valid email with any password and returns a fixed token.
- Routes are not protected, and clearing the token does not redirect to `/login`.
