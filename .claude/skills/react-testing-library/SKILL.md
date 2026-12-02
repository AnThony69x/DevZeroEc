---
name: react-testing-library
description: Escribe pruebas de componentes React con Testing Library y Vitest en este proyecto (formulario de contacto, selectores de idioma y tema, piezas interactivas). Úsala al crear o corregir pruebas de componentes cliente.
---

# Pruebas de componentes con Testing Library + Vitest

## Estado del proyecto

- Vitest 5.1.2, `jsdom`, `@testing-library/react` 16.3.3, `@testing-library/jest-dom` 8.0.0. Config en `vitest.config.ts`; pruebas junto al archivo (`x.test.tsx`). Estrategia general: `docs/04-desarrollo/testing.md`.
- **Ya existe `src/test/setup.ts`** (registrado en `setupFiles`): carga `@testing-library/jest-dom/vitest`, limpia el DOM tras cada prueba (Vitest no activa `globals`) y define un `matchMedia` falso que jsdom no trae. Modelo de prueba real: `src/shared/presentation/components/layout/theme-toggle.test.tsx`. La configuración es `vitest.config.mts`.
- Si un componente importa `@/i18n/navigation` (`Link`, `usePathname`…), `next-intl` debe procesarlo Vite: ya está en `vitest.config.mts` (`test.server.deps.inline: ["next-intl"]`); sin eso falla con "Cannot find module next/navigation". Modelo para secciones: `src/modules/home/presentation/sections/sections.test.tsx`.
- `@testing-library/user-event` **no está instalado**. Usa `fireEvent`, o añádelo justificándolo en `docs/02-arquitectura/stack.md`.

## Procedimiento

1. Prueba **comportamiento visible**, no implementación: busca por rol, etiqueta o texto (`getByRole`, `getByLabelText`), no por clases ni `data-testid` salvo último recurso.
2. Un componente que necesita idioma se envuelve en el proveedor de next-intl con mensajes de prueba (cuando exista, fase 2). Prueba la variante `es` y la `en` de lo que dependa del texto.
3. Para que la prueba demuestre algo, ejecútala antes de la corrección (debe **fallar**) y después (debe **pasar**).
4. `pnpm test` y revisa la salida.

## Ejemplo

```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { expect, it } from "vitest";
import { ContactForm } from "./contact-form";

it("muestra el error si el email es inválido", async () => {
  render(<ContactForm onSubmit={async () => ({ ok: false, errors: { email: "email.invalid" } })} />);
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "x" } });
  fireEvent.click(screen.getByRole("button", { name: /enviar/i }));
  expect(await screen.findByRole("alert")).toBeInTheDocument();
});
```

## Restricciones

- Los Server Components `async` no se renderizan con Testing Library: prueba su lógica aparte o cúbrelos con e2e (Playwright, fase 7).
- Nunca envíes correos reales ni llames a Resend: usa un doble.
- No pruebes animaciones, estilos ni librerías de terceros.
- Sin `waitFor` con tiempos fijos; espera a un elemento (`findBy…`).

## Referencias

- https://testing-library.com/docs/react-testing-library/intro/
- https://github.com/testing-library/jest-dom
- https://vitest.dev/guide/
