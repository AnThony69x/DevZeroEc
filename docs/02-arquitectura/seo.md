# SEO

Páginas interiores (fase 7): usan `pageMetadata()` de `shared/lib/seo` (canonical, `hreflang`, Open Graph con la imagen del idioma) y están en el sitemap.

**Estado (fase 5):** implementado `generateMetadata` (título, descripción, canonical, `hreflang` es/en/x-default, Open Graph, Twitter), `opengraph-image.tsx` por idioma (1200×630, tema oscuro), `sitemap.ts`, `robots.ts` y JSON-LD `Organization` + `WebSite`. Las URL salen de `NEXT_PUBLIC_SITE_URL` (`src/shared/lib/seo/`); **en producción hay que definirla** o los canónicos apuntarán a `localhost`. Pendiente: `/contact` en el sitemap (fase 6), logo y redes en `Organization` (no existen), favicon claro/oscuro y Lighthouse (fase 8). Imágenes optimizadas: la landing no tiene imágenes (ni raster ni `next/image`); cuando haya proyectos reales, `next/image` con `alt` y tamaños.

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

Lighthouse SEO ≥ 95, validar JSON-LD y `hreflang` antes del despliegue (ver roadmap, fase 8).
