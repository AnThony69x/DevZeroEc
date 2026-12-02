# ADR-0013 · El sitio pasa a tener varias páginas

- **Estado:** Aceptada (sustituye a [ADR-0002](0002-una-sola-pagina.md))
- **Fecha:** 2026-12-02

## Contexto
La landing de una sola página no deja espacio para detallar los servicios, presentar al equipo ni publicar un aviso de privacidad, y el formulario de contacto (ya con página propia) recoge datos personales.

## Decisión
- Páginas bajo `[locale]`: inicio, `/services`, `/about`, `/contact` y `/privacy`. `/projects` solo cuando haya proyectos reales.
- El inicio conserva sus secciones (y suma «Por qué nosotros» y preguntas frecuentes).
- **Módulos:** `services` (detalle de servicios) y `legal` (privacidad). La página Nosotros **no** tiene módulo: `app/` compone secciones que ya expone `home` (sin duplicarlas).
- La lista de servicios la usan tres módulos, así que pasa a `src/content/services/` (con su icono de `lucide-react`).
- La navegación usa rutas (`/about`, `/services`) y anclas del inicio (`/#technologies`, `/#process`, `/#faq`); «Cotizar» es un botón destacado.

## Alternativas descartadas
- **Seguir con una sola página:** sin sitio para el detalle ni para el aviso de privacidad.
- **Un módulo `about` que copie las secciones de `home`:** duplicación sin lógica propia.

## Consecuencias
- Más URL que mantener, en dos idiomas, en sitemap y metadatos (`pageMetadata` en `shared/lib/seo`).
- El texto de las páginas nuevas es provisional; el de privacidad requiere revisión legal antes de publicar.
