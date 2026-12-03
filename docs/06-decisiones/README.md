# Registro de decisiones (ADR)

Cada decisión importante se escribe aquí en pocas líneas, **para que nadie (persona o IA) la deshaga sin saber por qué se tomó**. Si una decisión cambia, no se borra: se marca `Reemplazada por ADR-XXXX` y se crea una nueva.

## Plantilla

```md
# ADR-000X · Título

- **Estado:** Aceptada | Reemplazada por ADR-XXXX
- **Fecha:** AAAA-MM-DD

## Contexto
## Decisión
## Alternativas descartadas
## Consecuencias
```

## Índice

| ADR | Decisión | Estado |
| --- | --- | --- |
| [0001](0001-arquitectura-modular-pragmatica.md) | Arquitectura modular pragmática | Aceptada |
| [0002](0002-una-sola-pagina.md) | Landing de una sola página + contacto | Sustituida por 0013 |
| [0003](0003-i18n-next-intl.md) | Idiomas es/en con next-intl | Aceptada |
| [0004](0004-temas-con-tokens-semanticos.md) | Temas claro/oscuro con tokens semánticos | Aceptada |
| [0005](0005-server-action-para-contacto.md) | Server Action para el formulario de contacto | Aceptada |
| [0006](0006-motion-por-defecto.md) | Motion por defecto; GSAP condicional | Aceptada |
| [0007](0007-reglas-con-lint.md) | Reglas de arquitectura verificadas con lint | Aceptada |
| [0008](0008-fuentes-visuales-y-motores.md) | Fuentes visuales y motores de animación | Aceptada |
| [0009](0009-componentes-base-propios.md) | Componentes base propios; shadcn solo como cliente de registros | Aceptada |
| [0010](0010-404-global-bilingue.md) | 404 global bilingüe con `global-not-found` (experimental) | Aceptada, con riesgo |
| [0011](0011-efectos-del-paquete-b-sin-motor.md) | Efectos del paquete B con código propio y sin motor de animación | Aceptada |
| [0012](0012-modulos-con-api-publica.md) | Módulos con API pública (`index.ts`) y un componente por carpeta | Aceptada |
| [0013](0013-sitio-multipagina.md) | El sitio pasa a tener varias páginas | Aceptada |
| [0014](0014-rediseno-estudio-de-software.md) | Rediseño visual: estudio de software, oscuro y minimalista | Aceptada |
| [0015](0015-anime-js.md) | Anime.js como motor de animación, con CSS primero | Aceptada |
| [0016](0016-capa-de-movimiento-con-anime.md) | Capa de movimiento de la landing con Anime.js | Aceptada |
| [0017](0017-paleta-primary-y-demo-interactiva.md) | Paleta con `primary`/`accent` y maqueta interactiva en el Hero | Aceptada |
| [0018](0018-logos-de-tecnologias-con-devicon.md) | Logos de tecnologías con Devicon, guardados en local | Aceptada |
| [0019](0019-landing-orientada-a-venta.md) | Landing orientada a vender: orden nuevo y menos texto | Aceptada |
| [0020](0020-titulo-que-se-escribe.md) | El título del Hero se escribe y se borra | Aceptada |
