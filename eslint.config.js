import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import jest from "eslint-plugin-jest";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    rules: {
      ...js.configs.recommended.rules,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ["**/*.test.js", "**/*.spec.js"],
    // Spread the flat/recommended configuration directly
    ...jest.configs["flat/recommended"],
    languageOptions: {
      globals: {
        ...globals.jest, // Use standard globals for Jest environment
      },
    },
  },
]);
//Comments are here because this is my first time using eslint in project