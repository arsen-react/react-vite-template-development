# CLAUDE.md

Template for front-end developers to start new React projects from. Keep code generic and easy to copy; no project-specific business logic.

- `README.md`: setup and usage, written for developers
- `PLAN.md`: roadmap and known problems. Check it before starting work, and tick items off when done.

Rely on this file instead of rescanning the whole project. Open only the files a task touches. Update this file when structure, conventions or the gotchas below change.

## Stack

React 19, TypeScript 6 (strict), Vite 8 (`@vitejs/plugin-react`), Ant Design 6, Redux Toolkit 2 + RTK Query, React Router 8, ESLint 10 (flat config, `eslint.config.js`). Node `^22.22.0 || >=24.11.0`. Package manager: npm. No tests yet.

## Commands

- `npm run dev`: dev server on `http://localhost`
- `npm run build`: `tsc && vite build`
- `npm run lint`: zero warnings allowed
- `npx tsc --noEmit`: type check only

## Where things are

- `src/main.tsx`: entry; wraps the router in the Redux `Provider` and Ant Design `ConfigProvider`
- `src/router/constants.ts`: `pageList` and the `RouterPaths` enum
- `src/router/lazyRouter.tsx`: builds `importPages` by matching `/<Page>/<Page>` in file paths under `src/pages`
- `src/router/router.tsx`: route definitions. Dashboard is inside `AdminLayout`; Home is not.
- `src/layout/AdminLayout/`: sidebar and header layout
- `src/api/api.ts`: RTK Query base `api` with no endpoints; handles 401 by refreshing behind a mutex
- `src/store/store.ts`: store, `RootState`, `AppDispatch`
- `src/hooks/`: `useAppDispatch`, `useAppSelector`, `useToken` (Ant Design theme token)
- `src/utils/antTheme.ts`: theme, including custom tokens `fullHeight` and `flexCenter`
- `src/utils/dispatcher.ts`: `createDispatchers`, binds slice actions to dispatch
- `src/types/index.ts`: shared types
- `src/antd-theme.d.ts`: type declarations for the custom Ant Design tokens

## Conventions

- Imports are absolute from `src` (`paths` in `tsconfig.json`, read by Vite through `resolve.tsconfigPaths`), e.g. `import { useToken } from "hooks"`. There is no `@/` alias.
- Never name a file or folder directly in `src` after an npm package or another `src` folder (e.g. `antd.d.ts`). It hides the real module.
- Import from `react-router`, and `RouterProvider` from `react-router/dom`. `react-router-dom` is no longer used.
- Use `useAppDispatch` and `useAppSelector`, not the plain react-redux hooks.
- Add endpoints with `api.injectEndpoints`, not a second `createApi`.
- Take colours and sizes from `useToken()` where possible. A new custom token goes in both `antTheme.ts` and the type declarations.
- New page: create `src/pages/X/X.tsx` with a default export, add it to `pageList` and `RouterPaths`, then add the route in `router.tsx`.

## Current gotchas

Remove each one when it is fixed.

- Keep TypeScript on 6.0: `typescript-eslint` does not support 6.1 or newer yet. Check its peer range before upgrading.
- The build warns that the `vendor` chunk is over 600 kB. This is not an error.
- The store has no reducers, so Redux logs a warning in the dev console.
- `api` is not registered in the store, so RTK Query hooks will not work.
- Token refresh does not save the new token before retrying.
