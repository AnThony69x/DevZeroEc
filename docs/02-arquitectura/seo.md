# SEO

| Elemento | Dónde | Regla |
| --- | --- | --- |
| `title` / `description` | `generateMetadata` por página | Únicos, traducidos (namespace `Meta`). Título ≤ 60, descripción ≤ 155 caracteres |
| Open Graph / Twitter | `generateMetadata` + `opengraph-image.tsx` | Imagen 1200×630 por idioma |
| `hreflang` | `alternates.languages` | `es`, `en`, `x-default` |
| `sitemap.ts` | `src/app/` | Todas las URL × idiomas |
| `robots.ts` | `src/app/` | Permitir todo; apuntar al sitemap |
| Datos estructurados | JSON-LD en el layout | `Organization` (nombre, logo, URL, redes) y `WebSite` |
| Canonical | `alternates.canonical` | URL absoluta con idioma |
| Favicon / manifest | `app/` | Versión clara y oscura (`prefers-color-scheme`) |

## Reglas de contenido

- Un solo `<h1>` por página; jerarquía `h2`/`h3` sin saltos.
- `alt` descriptivo en imágenes informativas; `alt=""` en decorativas.
- URLs en minúscula, con guiones, sin parámetros para contenido principal.
- Palabras clave objetivo: **TBD** (definir en [vision-y-marca.md](../01-producto/vision-y-marca.md) junto con el público).

## Verificación

Lighthouse SEO ≥ 95, validar JSON-LD y `hreflang` antes del despliegue (ver roadmap, fase 7).
