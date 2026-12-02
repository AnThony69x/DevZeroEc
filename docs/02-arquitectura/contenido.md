# Contenido: estructura vs. texto

Para no duplicar y para que i18n funcione, el contenido se separa en dos capas:

| Qué | Dónde | Ejemplo |
| --- | --- | --- |
| **Texto traducible** | `messages/{es,en}.json` | título y resumen de un servicio |
| **Estructura no traducible** | `src/modules/<módulo>/data/*.ts` (transversal: `src/content/site.ts`) | slug, icono, orden, imagen, tecnologías, URL |

Los archivos de `content/` referencian el texto **por clave**:

```ts
// src/modules/home/data/services.ts
export interface ServiceItem {
  slug: string;          // también es la clave: Services.<slug>.title / .summary
  icon: LucideIconName;
  featured: boolean;
}
export const SERVICES: ServiceItem[] = [ /* TBD, ver vision-y-marca.md */ ];
```

```tsx
// la sección traduce
const t = await getTranslations('Services');
SERVICES.map(s => <ServiceCard key={s.slug} icon={s.icon} title={t(`${s.slug}.title`)} … />)
```

## Archivos de `content/`

| Archivo | Contiene |
| --- | --- |
| `services.ts` | lista de servicios (slug, icono) |
| `technologies.ts` | tecnologías (nombre propio, icono; no se traducen) |
| `projects.ts` | proyectos (slug, imagen, tecnologías, URL, destacado) |
| `process.ts` | pasos del proceso (orden, icono) |
| `site.ts` | nombre, URL base, redes sociales, claves de navegación |

## Las claves están tipadas

`ServiceSlug`, `PrincipleId`, `ProcessStepId` y `ProjectSlug` se derivan de las listas de `data/` (`as const`). Una sección que pide `items.${slug}.title` falla en `pnpm typecheck` si añades un slug sin su texto, y `src/modules/home/data/data.test.ts` lo comprueba además en los dos idiomas. Única excepción: `ProjectsSection`, mientras la lista esté vacía, convierte las claves con `as never` (comentado en el código).

## Reglas

- `data/` no importa nada del proyecto (solo tipos de iconos). Los datos de un módulo se exportan por su `data/index.ts`; lo que necesitan varios módulos (`site.ts`) va en `src/content/` ([ADR-0012](../06-decisiones/0012-modulos-con-api-publica.md)).
- Una clave nueva en `content/` obliga a añadir su texto en **ambos** idiomas en el mismo cambio.
- Si no hay proyectos reales, `projects.ts` queda vacío y la sección no se renderiza (no inventar proyectos).
- Si un día el contenido viene de un CMS, se sustituye `content/` por un loader en `infrastructure/` sin tocar las secciones.
