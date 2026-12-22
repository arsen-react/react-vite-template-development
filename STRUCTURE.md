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
  app/                          Providers, router, theme
  api/                          axios client and token refresh
  config/                       Route paths and environment variables
  layouts/
    AdminLayout/
  pages/
    index.ts
    HomePage/
      HomePage.tsx
      index.ts
  features/
    index.ts
    users/                      Example, see "Adding a feature"
      usersApi.ts
      index.ts
  types/
    index.ts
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
| A route path | `src/config/paths.ts` |

The props type of a component can stay in the component's own file.

## Who can import what

```text
app  ->  layouts, pages  ->  features  ->  api  ->  config, constants, enums, types
```

Imports go from left to right only. `api` must never import from `features`: features import `api`, so it would be a circular import. ESLint checks this for `api`, `config`, `constants`, `enums` and `types`.

## Adding a feature

Example: `users`.

1. Types, in `src/types/features/users/users.types.ts`:

   ```ts
   export interface User {
     id: number;
     name: string;
     role: UserRole;
   }
   ```

   Import the enum at the top with `import type { UserRole } from "@/enums";`.

2. Enums, in `src/enums/features/users/users.enums.ts`:

   ```ts
   export enum UserRole {
     Admin = "admin",
     Member = "member",
   }
   ```

3. API addresses, in `src/constants/features/users/users.constants.ts`:

   ```ts
   export const USERS_API = {
     list: "/users",
   } as const;
   ```

4. The feature, in `src/features/users/usersApi.ts`:

   ```ts
   import { apiClient } from "@/api";
   import { USERS_API } from "@/constants";
   import type { User } from "@/types";

   export async function getUsers() {
     const { data } = await apiClient.get<User[]>(USERS_API.list);
     return data;
   }
   ```

5. Add an `index.ts` to each new `users` folder:

   | File | Content |
   | --- | --- |
   | `src/types/features/users/index.ts` | `export * from "./users.types";` |
   | `src/enums/features/users/index.ts` | `export * from "./users.enums";` |
   | `src/constants/features/users/index.ts` | `export * from "./users.constants";` |
   | `src/features/users/index.ts` | `export { getUsers } from "./usersApi";` |

6. Add `export * from "./users";` to the `index.ts` one level up, in all four places: `src/types/features`, `src/enums/features`, `src/constants/features` and `src/features`.

Now any page can use it: `import { getUsers } from "@/features";`.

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

6. To show it in the sidebar, add it to `src/layouts/AdminLayout/navItems.tsx`.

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
2. **After:** run `pnpm typecheck` and `pnpm lint`, and check the change against the same rules and skills.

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
