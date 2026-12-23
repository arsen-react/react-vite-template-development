# React + Vite template

This is a template for front-end developers. Use it as the starting point for a new React project instead of setting up the build, routing, UI library, tests and CI from scratch.

> **Status:** in development. See [PLAN.md](PLAN.md) for known problems and planned work.

## What's included

| Area | Tool |
| --- | --- |
| UI | React 19, Ant Design 6 |
| Language | TypeScript 6 (strict mode) |
| Build and dev server | Vite 8 |
| Routing | React Router 8, lazy-loaded pages |
| API requests | axios |
| Languages | i18next: English and German |
| Themes | Light and dark |
| Code checks | ESLint 10, TypeScript, Prettier |
| Tests | Vitest 5, React Testing Library |
| Before each commit | husky, lint-staged |
| CI | GitHub Actions |

## Getting started

You need Node.js 24.15 or newer, but not version 25 (22.22.2 or newer also works if you are on version 22) and [pnpm](https://pnpm.io/installation).

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the dev server:

   ```bash
   pnpm dev
   ```

3. Open the `http://localhost` address shown in the terminal, including the port.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server |
| `pnpm build` | Checks types and builds for production into `dist` |
| `pnpm typecheck` | Checks types only |
| `pnpm lint` | Runs ESLint |
| `pnpm format` | Formats all files except Markdown |
| `pnpm format:check` | Checks formatting without changing files |
| `pnpm test` | Runs all tests once |
| `pnpm test:watch` | Runs tests again when files change |
| `pnpm preview` | Serves the production build locally |

## Checks before you merge

When you commit, a hook runs ESLint and Prettier on the files in the commit. It fixes what it can, and stops the commit if an ESLint problem is left.

GitHub Actions then checks formatting, types and lint, and runs the tests and build, on every pull request to `main` and after each merge. The steps are in `.github/workflows/ci.yml`.

To block merging until these checks pass, import the rule once per repository:

1. On GitHub, open **Settings > Rules > Rulesets**.
2. Choose **New ruleset > Import a ruleset** and select `.github/rulesets/main.json`.
3. Choose **Create**.

This also stops direct pushes to `main`, so every change needs a pull request. In private repositories, GitHub enforces rules only on paid plans.

## Project structure

```text
src/
  app/         Providers, router and theme
  api/         axios client with token refresh
  config/      Route paths and environment variables
  constants/   API addresses and other fixed values, by feature
  enums/       Enums, by feature
  features/    One folder per feature
  i18n/        Translations
  layouts/     Page layouts
  pages/       One folder per page
  types/       Types, by feature
```

Always import from the folder, for example `import { paths } from "@/config"`. There is no state library yet. Add one, such as Zustand, when a project needs shared state.

[STRUCTURE.md](STRUCTURE.md) has the full rules, and the steps for adding a feature or a page.

## Working with Claude Code

The template includes skills in `.claude/skills/` for design, accessibility and React performance. [CLAUDE.md](CLAUDE.md) tells Claude to check them before and after each code change. To run a check yourself, ask "review my UI" or "review this page for performance".

## Example feature

The Posts page (`/posts`) shows how to load, create and delete data. It uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public test API that accepts changes but does not save them.

| To learn how to | Look at |
| --- | --- |
| Send requests | `src/features/posts/postsApi.ts` |
| Load data for a page | `src/pages/PostsPage/postsLoader.ts` |
| Show data, with paging in the URL | `src/pages/PostsPage/PostsPage.tsx` |
| Build a form with validation | `src/features/posts/CreatePostModal.tsx` |

To remove it from your project:

1. Delete `src/pages/PostsPage`, and the `posts` and `users` folders in `src/features`, `src/types/features` and `src/constants/features`.
2. Remove their lines from the `index.ts` files next to those folders.
3. Remove `posts` from `src/config/paths.ts`, `src/app/router.tsx` and `src/layouts/AdminLayout/navItems.tsx`, and its texts from `src/i18n/locales`.
4. Run `pnpm typecheck`. It reports anything you missed.

## Environment variables

Copy `.env.example` to `.env.local` and set `VITE_API_URL` to your API address. Until you do, requests go to the JSONPlaceholder test API, so set it before you connect the login or handle real data. Everything that starts with `VITE_` is visible in the browser, so never put secrets there.

## Languages and themes

The switches are in the header and on the login page. Until the user chooses, the app follows the language of the browser and the theme of the system. Choices are kept in `localStorage`.

- Texts are in `src/i18n/locales`, one file per language. German is an example; replace it with the languages you need. [STRUCTURE.md](STRUCTURE.md#texts-and-languages) has the steps.
- Colours for both themes are in `src/app/theme.ts`.

## API and login token

Use `apiClient` from `@/api` for every request. Requests send the saved token automatically. When the API answers 401, the token is refreshed once and the request is sent again. The header name and refresh address are in `src/constants/features/auth/auth.constants.ts`, and the response format is in `src/types/features/auth/auth.types.ts`. Change them to match your backend.

The login page is at `/login`. Its login is fake: it accepts any valid email with any password, sends nothing and saves a fixed token. To connect your backend, replace `requestLogin` in `src/features/auth/authApi.ts` with a real request, and change the login types in `src/types/features/auth/auth.types.ts` if needed.

Pages are not protected yet, so they open without a login. To log out, use `clearToken()` from `@/api`. The token is kept in `localStorage`.

## Starting a new project from this template

1. Copy the template into a new folder or repository. In a new folder, run `git init` before `pnpm install`, or the commit hook is not set up.
2. Change `name` in `package.json` and `<title>` in `index.html`.
3. Set your API address in `.env.local`, and the token settings in `src/constants/features/auth/auth.constants.ts`.
4. Set your brand colours in `src/app/theme.ts`, for the light and the dark theme. Check that text is readable in both, for example in the selected menu item.
5. Replace the logo and favicon, `public/logo.svg`.
6. Connect the login to your backend (see [API and login token](#api-and-login-token)).
7. Choose your languages (see [Languages and themes](#languages-and-themes)).
8. Import the rule that blocks merging until the checks pass (see [Checks before you merge](#checks-before-you-merge)).
9. Rewrite this README for your project.
