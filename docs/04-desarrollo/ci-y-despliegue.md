# CI y despliegue

## Integración continua (GitHub Actions)

Archivo `.github/workflows/ci.yml`, en cada PR y push a `develop`/`main`:

1. Checkout y `pnpm` con caché.
2. `pnpm install --frozen-lockfile`
3. `pnpm lint`
4. `pnpm typecheck`
5. `pnpm test` (incluye la paridad es/en, el contraste de los temas y los componentes)
6. `pnpm build`
7. `pnpm e2e` (Playwright y axe sobre el build; [testing.md](testing.md))
8. Lighthouse CI (`lighthouserc.json`: rendimiento, accesibilidad y buenas prácticas ≥ 90, SEO ≥ 95)
9. `pnpm audit --audit-level=high`

El workflow (`.github/workflows/ci.yml`) se ejecutó con éxito en GitHub (38 s, commit `87728a5`). Aviso conocido: `checkout@v4`, `setup-node@v4` y `pnpm/action-setup@v4` declaran Node 20 (en desuso) y GitHub las fuerza a Node 24; subirlas a versiones nuevas cuando existan. Un PR no se mezcla si el CI falla. Proteger `main` y `develop` en GitHub: PR obligatorio y CI verde.

## Entornos

| Entorno | Rama | Destino |
| --- | --- | --- |
| Producción | `main` | Vercel (dominio final) |
| Preview | cada PR y `develop` | URL de preview de Vercel |

Las variables de entorno se configuran por entorno en Vercel. Los previews usan una clave de Resend de prueba o un destinatario interno, **nunca** el buzón real de clientes.

## Ver el sitio sin dominio (Vercel)

1. En [vercel.com](https://vercel.com), entrar con GitHub → **Add New → Project** → importar el repositorio. Framework detectado: Next.js; no cambiar comandos.
2. Añadir la variable `ENABLE_EXPERIMENTAL_COREPACK` = `1`: así Vercel usa el pnpm de `packageManager` ([documentación](https://vercel.com/docs/builds/configure-a-build)). No definir `NEXT_PUBLIC_SITE_URL`: se usa la dirección `*.vercel.app` y `robots.txt` pide no indexar.
3. **Deploy**. Producción sale de `main`; cada rama o PR tiene su propia dirección de prueba.
4. El formulario no envía hasta configurar `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` en Vercel.
5. Con dominio propio: definir `NEXT_PUBLIC_SITE_URL` y volver a desplegar.

## Despliegue

- Vercel conectado al repositorio de GitHub.
- Dominio y DNS: TBD (ver [vision-y-marca.md](../01-producto/vision-y-marca.md)).
- Resend: verificar el dominio de envío (SPF/DKIM) antes de producción.
- Cabeceras de seguridad en `next.config.ts` (CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS). La CSP no usa nonce (obligaría a renderizar cada petición), por eso permite scripts en línea. La barra de comentarios de los previews de Vercel quedará bloqueada. Al definir el dominio, valorar `includeSubDomains` en HSTS.

## Lista antes de publicar

- [ ] Variables de entorno en Vercel
- [ ] Dominio de Resend verificado y correo de prueba recibido
- [ ] `robots.ts` permite indexar (y los previews **no** se indexan)
- [ ] Lighthouse ≥ 90 / SEO ≥ 95, en claro y oscuro, `es` y `en`
- [x] Cabeceras de seguridad aplicadas (comprobar en el dominio final)
- [ ] Analítica (si se decide; respetando consentimiento)
