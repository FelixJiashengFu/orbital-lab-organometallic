// Cross-platform static export (no basePath) for the Tauri desktop & Android shells.
// Using a script instead of `STATIC_EXPORT=true next build` keeps Windows (cmd/PowerShell) happy.
import { spawnSync } from "node:child_process";

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, STATIC_EXPORT: "true", GITHUB_PAGES: "false", NEXT_TELEMETRY_DISABLED: "1" },
});
process.exit(result.status ?? 1);
