// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Todos los .ts/.tsx de src (sin pruebas). */
function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

const root = new URL("../../", import.meta.url).pathname; // src/ (este archivo está en src/shared/lib)
const files = sources(root);
const isClient = (code: string) => /^\s*["']use client["']/.test(code);

describe("JavaScript del navegador", () => {
  const clientFiles = files.filter((f) => isClient(readFileSync(f, "utf8")));

  it("revisa todo src/, módulos incluidos (si no, esta prueba pasaría en falso)", () => {
    const names = clientFiles.map((f) => f.replace(root, "src/"));
    expect(names.some((n) => n.startsWith("src/shared/"))).toBe(true);
    expect(names.some((n) => n.startsWith("src/modules/"))).toBe(true);
  });

  it("ningún componente de cliente importa cn() (arrastra tailwind-merge, ~10 kB gzip): usar cx()", () => {
    const offenders = clientFiles.filter((f) =>
      /from\s+["']@\/shared\/lib\/utils["']/.test(readFileSync(f, "utf8")),
    );
    expect(offenders.map((f) => f.replace(root, "src/"))).toEqual([]);
  });

  it("ningún componente de cliente importa (ni por un index.ts) archivos que usen cn() (Card, Button, Container…)", () => {
    const usesCn = new Set(
      files.filter((f) =>
        /from\s+["']@\/shared\/lib\/utils["']/.test(readFileSync(f, "utf8")),
      ),
    );
    // "ruta" puede ser un archivo o una carpeta con index.ts; los index.ts se siguen hasta los archivos reales.
    const resolve = (
      spec: string,
      from: string,
      seen = new Set<string>(),
    ): string[] => {
      const base = spec.startsWith("@/")
        ? join(root, spec.slice(2))
        : spec.startsWith(".")
          ? join(from, "..", spec)
          : null;
      if (base === null) return [];
      const file = [".ts", ".tsx", "/index.ts", "/index.tsx"]
        .map((ext) => base + ext)
        .find((candidate) => files.includes(candidate));
      if (!file || seen.has(file)) return [];
      seen.add(file);
      if (!/\/index\.tsx?$/.test(file)) return [file];
      const reexports = [
        ...readFileSync(file, "utf8").matchAll(/from\s+["']([^"']+)["']/g),
      ];
      return [
        file,
        ...reexports.flatMap(([, next]) => resolve(next, file, seen)),
      ];
    };
    const offenders = clientFiles.filter((f) =>
      [...readFileSync(f, "utf8").matchAll(/from\s+["']([^"']+)["']/g)].some(
        ([, spec]) => resolve(spec, f).some((target) => usesCn.has(target)),
      ),
    );
    expect(offenders.map((f) => f.replace(root, "src/"))).toEqual([]);
  });
});
