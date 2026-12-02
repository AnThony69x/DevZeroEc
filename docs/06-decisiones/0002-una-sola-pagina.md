# ADR-0002 · Landing de una sola página + contacto

- **Estado:** Sustituida por [ADR-0013](0013-sitio-multipagina.md)
- **Fecha:** 2026-12-01

## Contexto
La v1 planteaba la home con todas las secciones **y** páginas separadas `/about`, `/services`, `/projects`, repitiendo contenido. Aún no hay contenido real para páginas independientes.

## Decisión
Una página principal con secciones (inicio, nosotros, servicios, tecnologías, proyectos, proceso, CTA) navegables por anclas, más la página `/contact`. `about`, `services` y `projects` dejan de ser módulos.

## Alternativas descartadas
- **Páginas separadas desde el inicio:** más trabajo y contenido duplicado (mal para SEO) sin contenido que las llene.

## Consecuencias
- Menos código y menos mantenimiento.
- Si una sección crece, se promueve a módulo y página propia (con redirecciones y entrada en el sitemap).
