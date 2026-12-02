# Bitácora

Registro cronológico de **cada avance** del proyecto. **La entrada más reciente va arriba.**

Se anota al terminar cada tarea o avance (no solo al hacer commit) y siempre antes de un commit/push. Ver reglas en [`CLAUDE.md`](CLAUDE.md). Debe contar qué se hizo y por qué, no repetir el diff.

## Formato de entrada

```md
## AAAA-MM-DD · título corto

- **Qué se hizo:** …
- **Archivos / módulos:** …
- **Decisiones:** … (omitir si no hubo)
- **Verificado:** `pnpm lint` ✅ · `pnpm build` ✅ · prueba manual … (di solo lo que realmente se ejecutó)
- **Pendiente / riesgos:** …
- **Commit:** `<hash>` (se completa después del commit)
```

## Entradas

## 2026-12-01 · Documentación v2: idiomas, temas, calidad y decisiones

- **Qué se hizo:** se amplió la documentación antes de programar. Nuevos: `i18n.md` (es/en con next-intl), `temas-claro-oscuro.md` (tokens semánticos), `contenido.md` (texto vs estructura), `seo.md`, `rendimiento-y-accesibilidad.md`, `calidad.md` (lint que hace cumplir las capas), `testing.md`, `ci-y-despliegue.md` y `docs/06-decisiones/` con 7 ADR. Se reescribieron arquitectura, estructura de carpetas, stack, setup, convenciones, módulos, roadmap (ahora 8 fases) y reglas de `CLAUDE.md`.
- **Archivos / módulos:** `CLAUDE.md`, `README.md`, `docs/**`. Se eliminaron los módulos `about`, `services` y `projects` (pasan a ser secciones de la landing).
- **Decisiones:** ADR-0001 a 0007. Idiomas es (por defecto) y en; temas claro/oscuro/sistema; una sola página + `/contact`; Server Action en vez de API route; datos en `src/content/`; reglas de capas verificadas con ESLint.
- **Verificado:** enlaces entre documentos revisados con un script (0 rotos). Los comandos de `setup.md` y los valores del tema claro **no** están verificados.
- **Pendiente / riesgos:** confirmar contra la documentación oficial las versiones y la API de Next.js, next-intl, Tailwind y shadcn al instalarlas; medir el contraste real del tema claro; completar los TBD de `vision-y-marca.md`.
- **Commit:** véase `git log`

## 2026-12-01 · Repositorio remoto en GitHub

- **Qué se hizo:** se creó el repositorio privado `AnThony69x/DevZeroEc` (https://github.com/AnThony69x/DevZeroEc), se configuró `origin` y se subieron `main` y `develop`.
- **Archivos / módulos:** configuración de Git (sin cambios en el código).
- **Verificado:** `gh repo view` confirma visibilidad PRIVATE; ambas ramas rastrean `origin`.
- **Pendiente / riesgos:** ninguno por ahora.
- **Commit:** véase `git log`

## 2026-12-01 · Inicialización de Git

- **Qué se hizo:** `git init` con rama `main`. La rama `develop` se crea a partir del primer commit (Git no permite ramas sin commits).
- **Archivos / módulos:** `.git/`.
- **Verificado:** `git status` lista `BITACORA.md`, `CLAUDE.md`, `README.md` y `docs/` sin versionar.
- **Pendiente / riesgos:** primer commit en `main` y creación de `develop`, a la espera de autorización. Sin remoto configurado.
- **Commit:** `322fed0`

## 2026-12-01 · Documentación inicial del proyecto

- **Qué se hizo:** se creó la documentación modular: `CLAUDE.md`, `README.md`, `BITACORA.md` y `docs/` en 5 carpetas (producto, arquitectura, diseño, desarrollo, módulos). Un documento por tema y una carpeta por módulo.
- **Archivos / módulos:** `CLAUDE.md`, `README.md`, `docs/**`.
- **Decisiones:** Clean Architecture pragmática (solo `contact` tiene las cuatro capas); el esquema Zod vive en `application/dto/`; `contracts/` en lugar de `repositories/`; las dependencias visuales se añaden cuando hacen falta.
- **Verificado:** enlaces relativos entre documentos revisados con un script (0 rotos). No hay código todavía.
- **Pendiente / riesgos:** completar los TBD de [vision-y-marca.md](docs/01-producto/vision-y-marca.md) antes de escribir textos; comandos de instalación de `setup.md` sin verificar contra la documentación oficial.
- **Commit:** — (el repositorio Git aún no está inicializado)
