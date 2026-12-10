// Lists which creative slots still use placeholders.
// Reads paths from src/creative/manifest.ts with a simple regex so it needs no build step.
import { readFileSync, existsSync } from "node:fs";

const src = readFileSync(new URL("../src/creative/manifest.ts", import.meta.url), "utf8");
const slots = [...src.matchAll(/id: "([^"]+)",\s*kind: "([^"]+)",\s*path: "([^"]+)"/g)];

let missing = 0;
for (const [, id, kind, path] of slots) {
  const ok = existsSync(new URL(`../public${path}`, import.meta.url));
  if (!ok) missing++;
  console.log(`${ok ? "OK         " : "PLACEHOLDER"}  ${id.padEnd(11)} ${kind.padEnd(6)} public${path}`);
}
console.log(`\n${slots.length - missing}/${slots.length} slots generated.`);
process.exitCode = missing ? 1 : 0;
