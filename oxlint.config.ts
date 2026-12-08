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

    // Temporarily off while adopting the preset; enabled one rule per commit.
    "import/consistent-type-specifier-style": "off",
    "import/no-namespace": "off",
    "no-console": "off",
    "quality/no-array-filter-map": "off",
    "quality/no-known-value-widening": "off",
    "react-hooks/rules-of-hooks": "off",
    "typescript/array-type": "off",
    "typescript/no-non-null-assertion": "off",
    "typescript/no-unsafe-assignment": "off",
    "typescript/no-unsafe-type-assertion": "off",
    "unicorn/prefer-string-raw": "off",
  },
});
