# Project structure

How files are organised in this template, and where to put new ones.

## The rules

1. **Each feature and each page has its own folder.**
2. **Types, enums and constants are global.** They live in `src/types`, `src/enums` and `src/constants`, not inside the feature. All three use the same path: `features/<feature>/<feature>.<kind>.ts`.
3. **Every folder has an `index.ts`** that exports what other folders may use.
4. **Import from the top folder only**, never from a file inside it.

```ts
// Good
import { apiClient } from "@/api";
import type { RefreshTokenResponse } from "@/types";

// Bad: ESLint reports an error
import { apiClient } from "@/api/apiClient";
```

Inside the same top folder, use a relative import such as `./tokenStorage`. Importing from your own index can create a circular import.

## Folders

```text
src/
  main.tsx                      Entry point
  setupTests.ts                 Runs before each test file
  app/                          Providers, router, theme
  api/                          axios client and token refresh
  config/                       Route paths and environment variables
  i18n/                         Translations
    i18n.ts
    locales/                    One JSON file per language
  layouts/
    index.ts                    Layout loaders, like pages/index.ts
    AdminLayout/
  pages/
    index.ts
    HomePage/
      HomePage.tsx
      index.ts
    PostsPage/                  Example page that loads data
      PostsPage.tsx
      PostsPage.module.css
      postsLoader.ts
      index.ts
  features/
    index.ts
    auth/                       Login form and request
      authApi.ts
      LoginForm.tsx
      LoginForm.test.tsx        Example test
      index.ts
    settings/                   Theme and language switches
    posts/                      Example feature
      postsApi.ts
      CreatePostModal.tsx
      index.ts
  types/
    index.ts
    api/                        Types shared by all API requests
    features/
      auth/
        auth.types.ts
        index.ts
  enums/
    index.ts
    api/                        Enums used by src/api
    features/
      auth/
        auth.enums.ts
        index.ts
  constants/
    index.ts
    features/
      auth/
        auth.constants.ts       API addresses and other fixed values
        index.ts
```

Create `src/components/` when you have the first component that several features share. Give each component its own folder, like pages. Do the same with `src/hooks/` for shared hooks.

## Where does it go?

| You are adding | Put it in |
| --- | --- |
| A type or interface | `src/types/features/<feature>/<feature>.types.ts` |
| An enum | `src/enums/features/<feature>/<feature>.enums.ts` |
| An API address or other fixed value | `src/constants/features/<feature>/<feature>.constants.ts` |
| API requests, hooks or a component for one feature | `src/features/<feature>/` |
| A page | `src/pages/<Name>Page/` |
| The data a page needs | `src/pages/<Name>Page/<name>Loader.ts` |
| A route path | `src/config/paths.ts` |
| Text the user sees | Every file in `src/i18n/locales/` |
| A test | Next to the file it tests, as `<file>.test.ts` or `.test.tsx` |

The props type of a component can stay in the component's own file.

## Who can import what

```text
app  ->  layouts, pages  ->  features  ->  api  ->  config, constants, enums, i18n, types
```

Imports go from left to right only. `api` must never import from `features`: features import `api`, so it would be a circular import. ESLint checks this for `api`, `config`, `constants`, `enums`, `i18n` and `types`.

## Adding a feature

`src/features/posts` is a working example. The steps below add another one, `comments`.

1. Types, in `src/types/features/comments/comments.types.ts`:

   ```ts
   export interface Comment {
     id: number;
     postId: number;
     name: string;
     body: string;
   }
   ```

2. API addresses, in `src/constants/features/comments/comments.constants.ts`:

   ```ts
   export const COMMENTS_API = {
     list: "/comments",
   } as const;
   ```

3. The feature, in `src/features/comments/commentsApi.ts`:

   ```ts
   import { apiClient } from "@/api";
   import { COMMENTS_API } from "@/constants";
   import type { Comment } from "@/types";

   export async function getComments(postId: number, signal?: AbortSignal) {
     const { data } = await apiClient.get<Comment[]>(COMMENTS_API.list, {
       params: { postId },
       signal,
     });
     return data;
   }
   ```

4. Add an `index.ts` to each new `comments` folder:

   | File | Content |
   | --- | --- |
   | `src/types/features/comments/index.ts` | `export * from "./comments.types";` |
   | `src/constants/features/comments/index.ts` | `export * from "./comments.constants";` |
   | `src/features/comments/index.ts` | `export { getComments } from "./commentsApi";` |

5. Add `export * from "./comments";` to the `index.ts` one level up, in all three places: `src/types/features`, `src/constants/features` and `src/features`.

If the feature needs an enum, add it the same way in `src/enums/features/comments/comments.enums.ts`.

Now any page can use it: `import { getComments } from "@/features";`.

## Adding a page

Example: `ProfilePage`.

1. Create `src/pages/ProfilePage/ProfilePage.tsx` with `export function ProfilePage()`.
2. Create `src/pages/ProfilePage/index.ts` with `export { ProfilePage } from "./ProfilePage";`.
3. Add a loader to `src/pages/index.ts`. Do not export the page itself there, or it is downloaded on first load instead of when it is opened.

   ```ts
   export const loadProfilePage = async () =>
     (await import("./ProfilePage")).ProfilePage;
   ```

4. Add `profile: "/profile"` to `src/config/paths.ts`.
5. Add the route in `src/app/router.tsx`. Put it in the `children` of `AdminLayout` if the page should show the sidebar and header.

   ```tsx
   { path: paths.profile, lazy: { Component: loadProfilePage } },
   ```

6. To show it in the sidebar, add it to `src/layouts/AdminLayout/navItems.tsx`, and its label to the `nav` group in `src/i18n/locales`.

If the page needs data, add a loader next to it and use it in the route. React Router then shows the loading state, cancels old requests and shows the error page if a request fails. Copy `src/pages/PostsPage`:

- `postsLoader.ts` gets the data.
- `PostsPage.tsx` reads it with `useLoaderData`, and calls `revalidate()` after a change.
- `src/pages/index.ts` exports `loadPostsLoader` next to `loadPostsPage`.
- The route uses both: `lazy: { Component: loadPostsPage, loader: loadPostsLoader }`.

## Texts and languages

Do not write visible text in a component. Add it to every file in `src/i18n/locales`, then use its key:

```tsx
const { t } = useTranslation();

return <h1>{t("posts.title")}</h1>;
```

TypeScript reports a key that does not exist, or that is missing in one of the languages.

To add a language, for example French:

1. Copy `src/i18n/locales/en.json` to `fr.json` and translate it.
2. Add `French = "fr"` to `Language` in `src/enums/features/settings/settings.enums.ts`.
3. Run `pnpm typecheck`. It shows the three places to add it: `i18n.ts`, `LANGUAGE_NAMES` and `App.tsx`.

## Tests

Copy `src/features/auth/LoginForm.test.tsx`. Test what the user sees and does, not how the component works inside:

- Find elements by label, role or text, such as `getByLabelText("Email")`.
- Replace the feature's requests with `vi.mock("./authApi")`, so a test never calls a real API.
- Do not export tests from an `index.ts`.

## Files imported only for their effect

Some files export nothing and only run code, for example `import "./setup"`. Add such a file to `sideEffects` in `package.json`. Otherwise it works in development, but the production build leaves it out. CSS files are already on the list.

## Comments

Keep comments short: one line, in plain words.

- Say **why**, not what. If the code is already clear, write no comment.
- Do not leave commented-out code. Git keeps the old version.

```ts
// Good
// A 401 without a token is a normal answer, such as a wrong password

// Bad: repeats the code
// Clear the token
clearToken();
```

## Before and after a change

1. **Before:** read the rules here. With Claude Code, the matching project skills are checked too (see `CLAUDE.md`).
2. **After:** run `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm test`, and check the change against the same rules and skills.

## Names

| Kind | Style | Example |
| --- | --- | --- |
| Component or page, file and folder | PascalCase | `ProfilePage/ProfilePage.tsx` |
| Feature folder | camelCase | `users/` |
| Other files | camelCase | `usersApi.ts` |
| Types, enums and constants files | `<feature>.<kind>.ts` | `users.types.ts` |
| Enum and its members | PascalCase | `UserRole.Admin` |
| Constant | UPPER_CASE | `USERS_API` |

Names must be unique across a top folder, because everything is exported from one index. Start them with the feature name when they could clash: `UserStatus`, not `Status`.
