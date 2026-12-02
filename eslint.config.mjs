import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        ...globals.browser,
        ym: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error",
      "no-console": "off",
      "eqeqeq": ["error", "always"],
      "semi": ["warn", "always"]
    }
  },
  {
    files: ["app.js"],
    languageOptions: {
      globals: {
        ADVENT_DATA: "readonly",
        UI_DICTIONARY: "readonly"
      }
    }
  },
  {
    files: ["content.js", "content-en.js", "i18n.js"],
    rules: {
      "no-unused-vars": "off"
    }
  }
];
