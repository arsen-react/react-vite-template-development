# React + Vite template

This is a template for front-end developers. Use it as the starting point for a new React project instead of setting up the build, routing, state and UI library from scratch.

> **Status:** in development. See [PLAN.md](PLAN.md) for known problems and planned work.

## What's included

| Area | Tool |
| --- | --- |
| UI | React 19, Ant Design 6 |
| Language | TypeScript 6 (strict mode) |
| Build and dev server | Vite 8 |
| Routing | React Router 8, lazy-loaded pages |
| State and API | Redux Toolkit, RTK Query |
| Code checks | ESLint 10, TypeScript |

## Getting started

You need Node.js 24.11 or newer (22.22 or newer also works if you are on version 22).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open the `http://localhost` address shown in the terminal, including the port.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Checks types and builds for production into `dist` |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
src/
  api/         Base API setup and token refresh
  assets/      Images and icons
  components/  Shared components
  hooks/       Shared hooks (store, theme)
  layout/      Page layouts
  pages/       One folder per page
  router/      Routes and lazy loading
  store/       Redux store
  types/       Shared types
  utils/       Helpers and Ant Design theme
```

Imports start from `src`, for example `import { useToken } from "hooks"`.

## Adding a page

For a page called `Profile`:

1. Create `src/pages/Profile/Profile.tsx` with a default export. The folder name and the start of the file name must both match the page name.
2. Add `"Profile"` to `pageList` and `Profile = "/profile"` to `RouterPaths` in `src/router/constants.ts`.
3. Add the route in `src/router/router.tsx`:

   ```tsx
   {
     path: RouterPaths.Profile,
     element: importPages.Profile,
   }
   ```

   Put it in the `children` of `AdminLayout` if the page should show the sidebar and header.

## Starting a new project from this template

1. Copy the template into a new folder or repository.
2. Change `name` in `package.json` and `<title>` in `index.html`.
3. Set your API address (`baseUrl`) in `src/api/api.ts`.
4. Set your brand colours in `src/utils/antTheme.ts`.
5. Rewrite this README for your project.
