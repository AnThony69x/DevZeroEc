# ADR-0001 · Arquitectura modular pragmática

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
Es una landing: casi todo es presentación. Aplicar Clean Architecture completa a cada sección crearía decenas de archivos sin valor. Aun así queremos reglas claras para trabajar dos personas y una IA.

## Decisión
Módulos por funcionalidad en `src/modules/`. Cada módulo tiene **solo las capas que necesita**. Hoy: `home` (presentation) y `contact` (domain, application, infrastructure, presentation). Dependencias hacia dentro: `presentation → application → domain ← infrastructure`.

## Alternativas descartadas
- **Todo en `components/`:** mezcla animaciones, lógica y datos; no escala.
- **Capas completas en todos los módulos:** ceremonia sin beneficio.

## Consecuencias
- Cambiar el proveedor de correo no toca las reglas de negocio.
- Hay que resistir crear carpetas de capa vacías.
