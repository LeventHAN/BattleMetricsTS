import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ENDPOINTS } from "../src/endpoints";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "docs", "API-COVERAGE.md");

const lines = [
  "# BattleMetrics API Coverage",
  "",
  "Generated from `src/endpoints.ts`. Keep this table aligned with the BattleMetrics developer documentation when endpoints change.",
  "",
  "| Docs section | Method | Path | Wrapper method | Live secret gate | Status |",
  "| --- | --- | --- | --- | --- | --- |"
];

for (const endpoint of ENDPOINTS) {
  lines.push(`| ${endpoint.docs} | ${endpoint.httpMethod} | \`${endpoint.path}\` | \`${endpoint.namespace}.${endpoint.methodName}\` | ${endpoint.secrets} | Implemented |`);
}

lines.push(
  "",
  "## Request-only Namespaces",
  "",
  "`files` and `users` are exposed with the generic namespace `request(method, path, options)` helper because the reference wrapper does not define dedicated endpoint methods for them.",
  ""
);

await mkdir(dirname(output), { recursive: true });
await writeFile(output, lines.join("\n"), "ascii");
