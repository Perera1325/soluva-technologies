// Runs database migrations during the Vercel build. Skipped (not failed) while no database is connected yet.
import { spawnSync } from "node:child_process";

if (!process.env.DATABASE_URL && !process.env.DIRECT_URL && !process.env.DATABASE_URL_UNPOOLED) {
  console.log("[migrate] DATABASE_URL is not set: skipping migrations.");
  process.exit(0);
}
const r = spawnSync("npx", ["prisma", "migrate", "deploy"], { stdio: "inherit", shell: process.platform === "win32" });
process.exit(r.status ?? 1);
