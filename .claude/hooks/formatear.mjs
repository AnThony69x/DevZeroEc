// PostToolUse (Edit|Write): formatea con Prettier el archivo recién editado.
// Nunca bloquea: si algo falla solo avisa por stderr.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const EXT = /\.(ts|tsx|js|mjs|css|json)$/;
const SKIP = /(^|\/)(node_modules|\.next|coverage)\//;

try {
  const { tool_input } = JSON.parse(readFileSync(0, "utf8"));
  const file = tool_input?.file_path;
  if (file && EXT.test(file) && !SKIP.test(file)) {
    execFileSync("pnpm", ["exec", "prettier", "--write", "--ignore-unknown", file], {
      cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
      stdio: ["ignore", "ignore", "pipe"],
    });
  }
} catch (error) {
  console.error(`formatear.mjs: no se pudo formatear (${error.message.split("\n")[0]})`);
}
process.exit(0);
