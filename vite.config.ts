import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import checker from "vite-plugin-checker";

export default defineConfig({
  plugins: [
    react(),
    checker({
      typescript: { buildMode: true },
      eslint: {
        useFlatConfig: true,
        lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
      },
      overlay: {
        initialIsOpen: "error",
        position: "br",
      },
    }),
  ],
  resolve: {
    // Imports starting with @/, configured in tsconfig.app.json
    tsconfigPaths: true,
  },
  build: {
    sourcemap: true,
  },
});
