# Estrategia de pruebas

Pocas pruebas, en lo que tiene riesgo. Una landing no necesita 90 % de cobertura; necesita que el formulario, los idiomas y la accesibilidad no se rompan.

| Nivel | Herramienta | Qué se prueba | Dónde |
| --- | --- | --- | --- |
| Unitario | Vitest | Entidad `ContactMessage`, caso de uso con un `ContactMessageSender` falso, esquema Zod, utilidades | junto al archivo (`*.test.ts`) |
| Componente | Vitest + Testing Library | `contact-form` (validación, estados, mensajes traducidos) | junto al archivo |
| e2e | Playwright | Flujo de contacto (con envío simulado), cambio de idioma, cambio de tema, navegación por teclado | `tests/e2e/` |
| Accesibilidad | `@axe-core/playwright` | Cero violaciones graves en home y contacto, en claro y oscuro | `tests/e2e/` |
| Rendimiento | Lighthouse CI | Presupuesto de [rendimiento-y-accesibilidad.md](../03-diseno/rendimiento-y-accesibilidad.md) | CI |

## Qué NO se prueba

Secciones puramente visuales, animaciones y efectos (se revisan a mano y con Lighthouse). No se prueban librerías de terceros.

## Reglas

- La capa `domain` y `application` se prueban **sin mocks de framework**: son TypeScript puro; por eso se aíslan.
- Resend se sustituye por un doble de prueba en `infrastructure`; las pruebas **nunca** envían correos reales.
- Cada bug corregido añade una prueba que lo reproduce.
- e2e corre sobre el build de producción (`pnpm build && pnpm start`), no sobre `dev`.
- Las pruebas e2e se ejecutan en `es` y `en`.

## Mínimo antes de la fase 6 (contacto)

1. Pruebas de dominio y caso de uso (reglas de validación, caso feliz y fallo del sender).
2. Prueba de la Server Action: rechaza datos inválidos aunque se salte el formulario; honeypot descarta en silencio.

## Verificación en navegador real (efectos)
Los efectos de cursor y el canvas no se prueban bien en jsdom. En la fase 4 se verificaron con `next start` y Chrome headless por el protocolo de depuración (37 comprobaciones). Para que el modo headless tenga ratón hay que lanzar Chrome con `--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2`: la emulación por CDP de `pointer`/`hover` se ignora. El guion es desechable y no está en el repositorio; el e2e permanente llega en la fase 8 (Playwright).

## Ejecutar e2e

`pnpm exec playwright install chromium` (una vez), `pnpm build` y `pnpm e2e`. Las pruebas están en `tests/e2e/`. El formulario solo se envía vacío: no se manda ningún correo; el envío simulado completo está en las pruebas de la Server Action.
