// PreToolUse (Bash): hace cumplir las reglas de commit de CLAUDE.md.
//  1. Sin atribución a IA en el mensaje (Co-Authored-By, Claude, Anthropic, modelos).
//  2. Sin entrada nueva en BITACORA.md no hay commit.
// Exit 2 = bloquear y devolver el motivo a Claude.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const block = (msg) => {
  console.error(`Commit bloqueado: ${msg}`);
  process.exit(2);
};

const { tool_input } = JSON.parse(readFileSync(0, "utf8"));
const command = tool_input?.command ?? "";
// "git commit" cuenta solo como comando real: al inicio o tras ; & | ( o salto de línea (admite `git -C dir commit`).
// Así no se bloquea un texto que solo menciona "git commit" dentro de una cadena o un documento.
const found =
  /(^|[;&|(\n])\s*(?:\S*\/)?git(?:\s+-\S+(?:\s+\S+)?)*\s+commit\b/.exec(
    command,
  );
if (!found) process.exit(0);

// Solo se inspeccionan los argumentos del propio commit: desde "git commit" hasta el primer separador de comandos
// (; & | o salto de línea) que no esté entre comillas. Lo encadenado después (p. ej. `&& git merge feature/claude-x`)
// y rutas como ".claude/" anteriores no cuentan.
const rest = command.slice(found.index + found[0].length);
let quote = null;
let end = rest.length;
for (let i = 0; i < rest.length; i++) {
  const c = rest[i];
  if (quote) {
    if (c === quote) quote = null;
    else if (c === "\\" && quote === '"') i++;
  } else if (c === '"' || c === "'") quote = c;
  else if (c === "\\") i++;
  else if (c === ";" || c === "&" || c === "|" || c === "\n") {
    end = i;
    break;
  }
}
const message = rest.slice(0, end);
if (
  /co-authored-by|generated with|anthropic|\bclaude\b|\b(opus|sonnet|haiku|fable)\b/i.test(
    message,
  )
) {
  block(
    "el mensaje menciona a una IA o añade coautor. Quita Co-Authored-By y cualquier referencia a Claude, Anthropic o modelos.",
  );
}

try {
  const pending = execFileSync(
    "git",
    ["status", "--porcelain", "--", "BITACORA.md"],
    {
      cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
      encoding: "utf8",
    },
  ).trim();
  if (!pending)
    block(
      "BITACORA.md no tiene cambios. Anota primero lo realizado (/bitacora) y vuelve a intentarlo.",
    );
} catch {
  // Si Git falla, no se bloquea por esta comprobación.
}
process.exit(0);
