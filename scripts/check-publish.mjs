// Guard: refuse to publish while dependencies still point at local file:
// links. Swap them for semver ranges first (see PUBLISHING.md).
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const local = Object.entries(pkg.dependencies ?? {}).filter(([, v]) => v.startsWith("file:"));
if (local.length > 0) {
  console.error("Refusing to publish: local file: dependencies remain:");
  for (const [name, v] of local) console.error(`  ${name}: ${v}`);
  console.error("Replace them with semver ranges per PUBLISHING.md, then retry.");
  process.exit(1);
}
console.log("check-publish: all dependencies are registry ranges. OK");
