// Run the local Next CLI without POSIX-only environment prefixes or invoking a shell.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const pages = process.argv.includes("--pages");
const cli = createRequire(import.meta.url).resolve("next/dist/bin/next");
const result = spawnSync(process.execPath, [cli, "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "true", GITHUB_PAGES: String(pages), NEXT_TELEMETRY_DISABLED: "1" },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

// First-load scripts and fonts may have finished loading before the worker
// took control. Include the exact exported files in its installation request.
const assets = readdirSync(join("out", "_next", "static"), { recursive: true })
  .filter(file => /\.(css|js|woff2)$/.test(file))
  .map(file => "_next/static/" + file.replaceAll("\\", "/")).sort();
if (!assets.length) throw new Error("No exported assets to cache");
const version = createHash("sha256").update(readFileSync("out/index.html")).update(assets.join("\n")).digest("hex").slice(0,12);
const worker = readFileSync("public/sw.js", "utf8")
  .replace("const ASSETS = [];", "const ASSETS = " + JSON.stringify(assets) + ";")
  .replace("local-build", version);
writeFileSync("out/sw.js", worker);
console.log("Offline assets:", assets.length, "· build", version);
