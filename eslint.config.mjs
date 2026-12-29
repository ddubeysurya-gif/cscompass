
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Ignore build output and non-application working files.
  globalIgnores([
    "src/components/subjects/knowledge/knowledge-catalogue.js",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Temporary validation and migration backups
    ".task24-validation-temp/**",
    ".pdf-url-migration-backup/**",
    ".pdf-url-migration-backup-v2/**",
    "_wd06_patch_temp/**",
    "_wd06_pattern_temp/**",

    // Historical backups and audit artifacts
    "backups/**",
    "audit-task25-2-*/**",
    "CS_Compass_Task19_*/**",

    // Standalone migration utility
    "migrate-pdf-urls.cjs",
  ]),
]);

export default eslintConfig;
