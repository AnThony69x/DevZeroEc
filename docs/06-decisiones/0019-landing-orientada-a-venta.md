# ADR-0019: landing orientada a vender

- **Estado:** aceptada (sustituye el orden de [ADR-0014](0014-rediseno-estudio-de-software.md))
- **Fecha:** 2026-12-02

## Contexto

La landing tenía mucho texto, ideas repetidas y los servicios y productos quedaban lejos.

## Decisión

- Orden: Hero, Servicios, Productos, llamada breve, Cómo trabajamos, Nosotros, Tecnologías, Preguntas, llamada final.
- Se elimina «Por qué nosotros»; «Nosotros» queda en un párrafo, los nodos y tres razones.
- Proceso en cuatro pasos, Tecnologías en una franja sin repetidos y cinco preguntas.
- El Hero lleva al formulario y a los productos.

## Consecuencias

Menos contenido que mantener. Los textos retirados siguen en el historial de git.

## Navegación (2026-12-02)

Los cuatro enlaces de la barra llevan a secciones del inicio (`/#x`), en su mismo orden. `/services` y `/about` se abren desde un botón de su sección. Las páginas internas tienen «Volver al inicio» (`BackHome`, en `PageHeader`). La sección visible la marca `NavLink`, también con movimiento reducido. El hueco bajo la barra fija lo da `scroll-padding-top` en `html`.
