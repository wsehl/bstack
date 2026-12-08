import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [...cloudflare.ignorePatterns, ".agents/**"],
  rules: {
    // Project rules carried over from the previous .oxlintrc.json.
    complexity: ["error", { max: 10, variant: "classic" }],
    curly: "error",
    "import/first": "error",
    // Valibot is designed to be used as `import * as v`.
    "import/no-namespace": ["error", { ignore: ["valibot"] }],
    "max-statements": ["error", { max: 50 }],
    "no-unused-vars": [
      "error",
      {
        argsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
        destructuredArrayIgnorePattern: "^_",
        varsIgnorePattern: "^_",
      },
    ],

    // No React here; the rule misreads Vitest fixtures' `use` callback as a hook.
    "react-hooks/rules-of-hooks": "off",

    // Temporarily off while adopting the preset; enabled one rule per commit.
    "quality/no-known-value-widening": "off",
    "typescript/no-non-null-assertion": "off",
  },
  overrides: [
    {
      // The CLI entry point writes command output and errors to the terminal.
      files: ["src/cli.ts"],
      rules: { "no-console": "off" },
    },
  ],
});
