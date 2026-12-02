import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

const ELEMENTS = ["domain", "application", "infrastructure", "presentation"];
const sameModule = {
  captured: { module: "{{ from.element.captured.module }}" },
};

// Reglas de capas: docs/04-desarrollo/calidad.md y ADR-0007
const architecture = {
  files: ["src/**/*.{ts,tsx}"],
  plugins: { boundaries },
  settings: {
    "import/resolver": {
      typescript: { alwaysTryTypes: true, project: "./tsconfig.json" },
    },
    "boundaries/elements": [
      ...ELEMENTS.map((type) => ({
        type,
        pattern: `src/modules/*/${type}`,
        capture: ["module"],
        partialMatch: false,
      })),
      { type: "shared", pattern: "src/shared", partialMatch: false },
      { type: "content", pattern: "src/content", partialMatch: false },
      { type: "i18n", pattern: "src/i18n", partialMatch: false },
      { type: "app", pattern: "src/app", partialMatch: false },
    ],
  },
  rules: {
    "boundaries/dependencies": [
      "error",
      {
        default: "disallow",
        policies: [
          { from: { element: { type: "domain" } }, allow: [] },
          {
            from: { element: { type: "application" } },
            allow: { to: { element: { type: "domain", ...sameModule } } },
          },
          {
            from: { element: { type: "infrastructure" } },
            allow: {
              to: {
                element: { type: ["domain", "application"], ...sameModule },
              },
            },
          },
          {
            from: { element: { type: "presentation" } },
            allow: [
              { to: { element: { type: "application", ...sameModule } } },
              { to: { element: { type: ["shared", "content", "i18n"] } } },
            ],
          },
          {
            from: { element: { type: "shared" } },
            allow: { to: { element: { type: "i18n" } } },
          },
          {
            from: { element: { type: "app" } },
            allow: {
              to: {
                element: { type: [...ELEMENTS, "shared", "content", "i18n"] },
              },
            },
          },
        ],
      },
    ],
  },
};

// domain: TypeScript puro, sin librerías externas
const domainPure = {
  files: ["src/modules/*/domain/**/*.ts"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        paths: [
          "react",
          "react-dom",
          "zod",
          "resend",
          "react-hook-form",
          "lucide-react",
          "motion",
          "gsap",
          "animejs",
          "next-intl",
          "next-themes",
        ].map((name) => ({
          name,
          message:
            "domain no puede importar librerías externas (docs/02-arquitectura/capas.md)",
        })),
        patterns: [
          {
            group: ["next", "next/*", "react/*", "motion/*"],
            message: "domain no puede importar frameworks",
          },
        ],
      },
    ],
  },
};

// API pública (docs/02-arquitectura/modularidad.md, ADR-0012): no se importa el interior de un módulo ni de un componente.
const deepComponent = {
  group: ["@/shared/components/*/*/*"],
  message:
    "Importa la carpeta del componente (@/shared/components/ui/button), no sus archivos internos.",
};
const publicApi = [
  {
    files: ["src/app/**", "src/shared/**", "src/i18n/**", "src/content/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/modules/*/*"],
              message:
                "Importa solo la API pública del módulo (@/modules/home), no su interior.",
            },
            deepComponent,
          ],
        },
      ],
    },
  },
  {
    files: ["src/modules/*/{presentation,application,infrastructure}/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [deepComponent] }],
    },
  },
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  architecture,
  ...publicApi,
  domainPure,
  { rules: { "no-console": ["error", { allow: ["error"] }] } },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
]);
