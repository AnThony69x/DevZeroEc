# Roadmap

Se avanza **fase por fase**. Marcar `[x]` al terminar cada tarea.

## Fase 0 — Marca y contenido
- [ ] Completar los TBD de [vision-y-marca.md](vision-y-marca.md) (idioma, servicios, público, diferenciador)
- [ ] Logotipo y favicon
- [ ] Textos de cada sección

## Fase 1 — Configuración del proyecto
- [ ] Crear proyecto Next.js con pnpm ([setup.md](../04-desarrollo/setup.md))
- [ ] TypeScript strict, ESLint, Prettier
- [ ] Alias `@/*`
- [ ] Repositorio Git con ramas `main` y `develop`

## Fase 2 — Design System
- [ ] `tokens.css` (colores, fuentes) y fuentes con `next/font`
- [ ] shadcn/ui init + `button`, `card`
- [ ] `container`, `navbar`, `footer`
- [ ] `shared/config/site.ts`

## Fase 3 — Landing principal (contenido estático)
- [ ] Hero
- [ ] About
- [ ] Services
- [ ] Technologies
- [ ] Projects
- [ ] Process
- [ ] CTA

## Fase 4 — Experiencia interactiva
- [ ] Motion provider con reduced motion
- [ ] Terminal animada
- [ ] Spotlight / glow cards
- [ ] Grid background
- [ ] Code particles / cursor
- [ ] Animaciones de scroll

## Fase 5 — Módulos complementarios
- [ ] Página Nosotros
- [ ] Página Servicios
- [ ] Página Proyectos
- [ ] Contacto: dominio + caso de uso + Resend + formulario ([contact.md](../05-modulos/contact/README.md))

## Fase 6 — Optimización y despliegue
- [ ] Metadata, Open Graph, `sitemap.ts`, `robots.ts`
- [ ] Lighthouse ≥ 90 (móvil)
- [ ] Accesibilidad (teclado, contraste, lectores de pantalla)
- [ ] Despliegue en Vercel + dominio
