# Roadmap

Se avanza **fase por fase**. Marcar `[x]` al terminar cada tarea y anotar el avance en [`BITACORA.md`](../../BITACORA.md).

## Fase 0 — Documentación, marca y contenido
- [x] Documentación modular y ADR iniciales
- [ ] Completar los TBD de [vision-y-marca.md](vision-y-marca.md) (servicios, público, diferenciador)
- [x] Logotipo y favicon
- [ ] Variante del logotipo para fondo oscuro
- [ ] Textos de cada sección en español e inglés: **sustituir el [contenido provisional](contenido-provisional.md)** (servicios, tecnologías, proceso, "Quiénes somos", lema)

## Fase 1 — Configuración del proyecto
- [x] Crear proyecto Next.js con pnpm ([setup.md](../04-desarrollo/setup.md))
- [x] TypeScript strict, ESLint (fronteras verificadas), Prettier
- [x] Vitest configurado y scripts de [calidad.md](../04-desarrollo/calidad.md)
- [x] CI en GitHub Actions escrito ([ci-y-despliegue.md](../04-desarrollo/ci-y-despliegue.md)); falta verlo correr en GitHub
- [ ] Protección de ramas `main` y `develop` (requiere decidir; ver BITACORA)

## Fase 2 — Fundaciones: idiomas, temas y design system
- [x] `next-intl`: rutas `[locale]`, `messages/es.json` y `en.json`, `check:i18n`
- [x] `next-themes` y `tokens.css` con tema claro y oscuro (contraste medido y probado)
- [x] Fuentes con `next/font`
- [x] `button` y `card` propios con nuestros tokens (shadcn init se pospone a la fase 4: [ADR-0009](../06-decisiones/0009-componentes-base-propios.md))
- [x] `container`, `navbar`, `footer`, `theme-toggle`, `language-switcher`, `skip-link`
- [x] 404 real bilingüe ([ADR-0010](../06-decisiones/0010-404-global-bilingue.md))
- [x] `src/content/site/`

## Fase 3 — Landing principal (estática)
**Hecha con contenido provisional** ([contenido-provisional.md](contenido-provisional.md)).
- [x] Hero (con ilustración de terminal estática)
- [x] About
- [x] Services
- [x] Technologies
- [x] Projects (la sección existe y se oculta mientras no haya proyectos reales)
- [x] Process
- [x] CTA

## Fase 4 — Experiencia interactiva
**Hecha** con el paquete B del [catálogo](../03-diseno/catalogo-de-efectos.md), con código propio y sin Motion ([ADR-0011](../06-decisiones/0011-efectos-del-paquete-b-sin-motor.md)).
- [x] **Elegir los efectos** (paquete B) y registrar la decisión como ADR
- [x] Terminal animada (solo CSS)
- [x] Foco de luz y tarjetas con foco que sigue al cursor
- [x] Cuadrícula de fondo
- [x] Fragmentos de código con el cursor (componente propio)
- [x] Animaciones de scroll (revelado) y botón con destello y magnético
- [x] Movimiento reducido en todo y solo-ratón para los efectos de cursor
- [x] Verificado en claro/oscuro y contra el presupuesto de rendimiento (198,1 kB)
- [ ] ~~Motion provider con reduced motion~~ — no hace falta: Motion no está instalado
- [ ] ~~`components.json` con registros~~ — se crea cuando se copie el primer componente de un registro (ADR-0009)

## Fase 5 — SEO base y contenido final
- [x] `generateMetadata`, hreflang, Open Graph ([seo.md](../02-arquitectura/seo.md))
- [x] `sitemap.ts`, `robots.ts`, JSON-LD, imagen Open Graph por idioma
- [x] Imágenes optimizadas: no hay imágenes en la landing todavía; la regla queda en seo.md
- [ ] Pendiente: logo y redes en `Organization`, favicon claro/oscuro

## Fase 6 — Contacto
- [x] Dominio, caso de uso, contrato ([contact](../05-modulos/contact/README.md))
- [x] Resend + Server Action (probados con un doble; **falta una prueba real con una clave de Resend y los correos definitivos**)
- [x] Formulario accesible con errores traducidos
- [x] Pruebas de dominio, caso de uso, acción y formulario
- [x] `/contact` en el sitemap

## Fase 7 — Diseño y páginas
Va antes de optimizar: no tiene sentido medir páginas que aún cambian. El sitio hoy es de una sola página ([ADR-0002](../06-decisiones/0002-una-sola-pagina.md)): **antes de crear páginas se registra el cambio en un ADR nuevo**. Cada página en es/en y en claro/oscuro.
- [x] ADR-0013: sitio multipágina
- [x] Diseño base: navbar (página activa, botón «Cotizar», menú móvil que se cierra), footer con enlaces y cabecera común de páginas interiores
- [x] Inicio: secciones «Por qué nosotros» y preguntas frecuentes
- [x] Página de Servicios con el detalle de cada servicio
- [x] Página Nosotros (compone secciones del inicio; **falta la historia real**)
- [x] Página de Privacidad (borrador visible; **requiere revisión legal**)
- [x] Sección de proyectos con el sitio propio, identificado como tal (la **página** `/projects` espera más proyectos reales)
- [x] Contenido comercial de la landing (confirmados servicios y stack)
- [x] Sitemap, metadatos y navegación de las páginas nuevas
- [x] Rediseño visual «estudio de software» ([ADR-0014](../06-decisiones/0014-rediseno-estudio-de-software.md))
- [ ] Logo, favicon y más proyectos reales

## Fase 8 — Optimización y despliegue
- [x] Playwright e2e + axe (es/en, claro/oscuro)
- [x] Lighthouse CI ≥ 90 / SEO ≥ 95 (verificado en local; falta verlo en GitHub)
- [x] Cabeceras de seguridad
- [ ] Vercel + dominio + Resend verificado ([ci-y-despliegue.md](../04-desarrollo/ci-y-despliegue.md))
