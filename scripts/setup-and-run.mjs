import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (Number(process.versions.node.split(".")[0]) < 22) {
  console.error("Install Node.js 22 or newer with npm and run SetupAndRun again.");
  process.exit(1);
}

const cwd = new URL("../", import.meta.url);
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
function runNpm(command) {
  const result = spawnSync(`${npm} ${command}`, {
    cwd,
    shell: true,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const lockfile = readFileSync(new URL("package-lock.json", cwd), "utf8");
const installedLock = new URL("node_modules/.botakrpg-package-lock.json", cwd);
if (
  !existsSync(new URL("node_modules/vite/bin/vite.js", cwd)) ||
  !existsSync(installedLock) ||
  readFileSync(installedLock, "utf8") !== lockfile
) {
  console.log("Installing game dependencies...");
  runNpm("ci --include=dev --prefer-offline");
  writeFileSync(installedLock, lockfile);
}

runNpm("run dev -- --open");
