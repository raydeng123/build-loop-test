import js from "@eslint/js";

export default [
  { ignores: ["dist/**", "jest.config.js"] },
  js.configs.recommended,
  {
    rules: {
      "no-unused-vars": "error",
      "no-console": "warn"
    }
  }
];
