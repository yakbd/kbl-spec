// Writes schema/<version>/kbl.schema.json for every version from the zod source src/schema.ts (`npm run gen`).
// With --check it writes nothing and fails when a committed file differs from what the source generates (CI).
// The text itself is made by tools/schema-json.ts (`publishedText`), without the documentation keys.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { schemaPath, versions } from "../src/schema.ts";
import { publishedText } from "./schema-json.ts";

const check = process.argv.includes("--check");
let stale = false;
for (const v of versions) {
  const path = schemaPath(v);
  const text = publishedText(v);
  if (check) {
    let committed = "";
    try {
      committed = readFileSync(path, "utf8");
    } catch {}
    if (committed !== text) {
      console.error(`${path} is not what src/ generates; run \`npm run gen\` and commit the result`);
      stale = true;
    } else {
      console.log(`${path} is fresh`);
    }
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
    console.log(`wrote ${path}`);
  }
}
if (stale) process.exit(1);
