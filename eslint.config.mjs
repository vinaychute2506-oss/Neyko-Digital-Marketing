import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Unrelated sibling project & generated evidence/backups:
    "Zomato Pipeline/**",
    "evidence_8_5_6/**",
    "evidence_8_5_7/**",
    "evidence_8_6/**",
    "backups_8_5_6_r/**",
    "backups_8_5_7/**",
    "scratch/**",
    "record-demo.js",
  ]),
]);

export default eslintConfig;
