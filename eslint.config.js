import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import prettier from "eslint-config-prettier";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { importX } from "eslint-plugin-import-x";
import reactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

// See STRUCTURE.md
const indexImportsOnly = {
  regex: "^@/[^/]+/",
  message: 'Import from the folder index instead, for example "@/pages".',
};

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      eslintReact.configs["recommended-typescript"],
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
      prettier,
    ],
    plugins: { "import-x": importX },
    languageOptions: {
      globals: globals.browser,
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      "no-nested-ternary": "error",
      "no-debugger": "warn",
      "no-constant-condition": "warn",
      "no-unsafe-optional-chaining": "warn",
      "no-extra-boolean-cast": "off",
      "@typescript-eslint/no-explicit-any": "off",
      // Unused code is reported by TypeScript (noUnusedLocals, noUnusedParameters)
      "@typescript-eslint/no-unused-vars": "off",
      "react-hooks/exhaustive-deps": "off",
      "import-x/no-cycle": ["error", { ignoreExternal: true }],
      "no-restricted-imports": ["error", { patterns: [indexImportsOnly] }],
    },
  },
  {
    files: ["src/{api,config,constants,enums,i18n,types}/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            indexImportsOnly,
            {
              regex: "^@/(app|features|hooks|layouts|pages)$",
              message:
                "Shared folders must not import from the app or features.",
            },
          ],
        },
      ],
    },
  },
]);
