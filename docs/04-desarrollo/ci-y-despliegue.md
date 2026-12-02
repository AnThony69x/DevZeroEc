# CI y despliegue

## Integración continua (GitHub Actions)

Archivo `.github/workflows/ci.yml`, en cada PR y push a `develop`/`main`:

1. Checkout y `pnpm` con caché.
2. `pnpm install --frozen-lockfile`
3. `pnpm lint`
4. `pnpm typecheck`
5. `pnpm test`
6. `pnpm build`
7. `pnpm audit --audit-level=high`
8. (Fase 2) `pnpm check:i18n`
9. (Fase 7) e2e con Playwright y Lighthouse CI.

El workflow existe (`.github/workflows/ci.yml`) pero **aún no se ha ejecutado en GitHub**; las versiones de las acciones (`checkout`, `setup-node`, `pnpm/action-setup`) están por confirmar en su primera ejecución. Un PR no se mezcla si el CI falla. Proteger `main` y `develop` en GitHub: PR obligatorio y CI verde.

## Entornos

| Entorno | Rama | Destino |
| --- | --- | --- |
| Producción | `main` | Vercel (dominio final) |
| Preview | cada PR y `develop` | URL de preview de Vercel |

Las variables de entorno se configuran por entorno en Vercel. Los previews usan una clave de Resend de prueba o un destinatario interno, **nunca** el buzón real de clientes.

## Despliegue

- Vercel conectado al repositorio de GitHub.
- Dominio y DNS: TBD (ver [vision-y-marca.md](../01-producto/vision-y-marca.md)).
- Resend: verificar el dominio de envío (SPF/DKIM) antes de producción.
- Cabeceras de seguridad en `next.config.ts` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Lista antes de publicar

- [ ] Variables de entorno en Vercel
- [ ] Dominio de Resend verificado y correo de prueba recibido
- [ ] `robots.ts` permite indexar (y los previews **no** se indexan)
- [ ] Lighthouse ≥ 90 / SEO ≥ 95, en claro y oscuro, `es` y `en`
- [ ] Cabeceras de seguridad aplicadas
- [ ] Analítica (si se decide; respetando consentimiento)
