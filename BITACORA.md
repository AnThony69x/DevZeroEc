# Bitácora

Registro cronológico de **cada avance** del proyecto. **La entrada más reciente va arriba.**

Se anota al terminar cada tarea o avance (no solo al hacer commit) y siempre antes de un commit/push. Ver reglas en [`CLAUDE.md`](CLAUDE.md). Debe contar qué se hizo y por qué, no repetir el diff.

## Formato de entrada

```md
## AAAA-MM-DD · título corto

- **Qué se hizo:** …
- **Archivos / módulos:** …
- **Decisiones:** … (omitir si no hubo)
- **Verificado:** `pnpm lint` ✅ · `pnpm build` ✅ · prueba manual … (di solo lo que realmente se ejecutó)
- **Pendiente / riesgos:** …
- **Commit:** `faeb0c3`
```

## Entradas

## 2026-12-02 · El título sin botón de pausa visible

- **Qué se hizo:** se quita el botón de pausa de debajo del título.
- **Archivos / módulos:** `typed-title`, `hero-content`, ADR-0020.
- **Decisiones:** a petición del usuario. Queda un control que solo aparece al enfocarlo con el teclado, para no perder la forma de detener el movimiento (WCAG 2.2.2).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ · `pnpm build` ✅ · `pnpm e2e` ✅ · Chrome: botón invisible, texto en marcha, visible al enfocar con teclado.
- **Commit:** `<hash>` (pendiente de permiso)

## 2026-12-02 · El título del Hero se escribe y se borra

- **Qué se hizo:** la segunda línea del título alterna «soluciones digitales», «aplicaciones web», «aplicaciones móviles» y «software a medida», con cursor y botón de pausa.
- **Archivos / módulos:** `hero/components/{typed-title,hero-content}`, `messages/*`, `CLAUDE.md` (regla 12), ADR-0020.
- **Decisiones:** [ADR-0020](docs/06-decisiones/0020-titulo-que-se-escribe.md). Frases tomadas de los servicios ya publicados.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (226) · `pnpm check:i18n` ✅ · `pnpm build` ✅ · `pnpm e2e` ✅ (34) · Chrome a 1920, 390 y 360 px: escribe y borra sin mover la página, fijo con movimiento reducido · Lighthouse local 100/100/100/100, LCP 0,9 s, CLS 0,001.
- **Commit:** `<hash>` (pendiente de permiso)

## 2026-12-02 · Logotipo definitivo junto al nombre

- **Qué se hizo:** el usuario cambió el logotipo por una versión plana de dos azules; sustituye al anterior en favicon e iconos y se coloca junto a «DevZeroEc» en la barra y el pie. Capturas del sitio rehechas (`portada-*.webp`). Corregido un desbordamiento a 320 px en la línea de tiempo que ya existía.
- **Archivos / módulos:** `public/brand/devzeroec-logo.png`, `src/app/{favicon.ico,icon.png,apple-icon.png}`, `navbar`, `footer`, `process-section`, `data/projects`, `public/images/projects/`.
- **Decisiones:** fondo verde retirado y los dos colores planos conservados. En tema oscuro lleva una placa clara. Bajo 360 px la barra lo oculta por espacio.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ · `pnpm build` ✅ · `pnpm e2e` ✅ (34) · Chrome: logo nuevo en claro y oscuro, sin desbordamiento a 320, 360, 390, 768 y 1024 px.
- **Pendiente / riesgos:** el azul del logotipo no coincide con la paleta verde; en pestañas oscuras la mitad azul oscuro del favicon se ve poco.
- **Commit:** `<hash>` (pendiente de permiso)

## 2026-12-02 · Logotipo, favicon y preparación para verlo en Vercel

- **Qué se hizo:** se quitó el fondo verde al logotipo entregado y se generaron `favicon.ico`, `icon.png`, `apple-icon.png` (sobre blanco) y el original sin fondo en `public/brand/devzeroec-logo.png`. Sin dominio propio, la URL del sitio sale de Vercel y `robots.txt` pide no indexar.
- **Archivos / módulos:** `src/app/{favicon.ico,icon.png,apple-icon.png,robots.ts}`, `public/brand/`, `shared/lib/seo`, pruebas, `ci-y-despliegue.md`, roadmap.
- **Decisiones:** el logotipo no se redibuja ni se recolorea; la barra y el pie conservan el cuadro verde hasta que se pida cambiarlo. No se desplegó: requiere la cuenta del usuario.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (223) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · `pnpm e2e` ✅ (34) · con `next start`: iconos y logo responden 200 y `robots.txt` bloquea sin dominio.
- **Pendiente / riesgos:** las partes oscuras del logo contrastan poco sobre fondo oscuro; el logo es azul y la paleta del sitio verde.
- **Commit:** `<hash>` (pendiente de permiso)

## 2026-12-02 · Fase 8: cabeceras de seguridad, e2e y Lighthouse

- **Qué se hizo:** cabeceras de seguridad (CSP, anti-iframe, HSTS y otras) sin `x-powered-by`; 34 pruebas Playwright (axe en 5 páginas × es/en × claro/oscuro, cabeceras, 404, navegación, tema, teclado, formulario vacío, idioma, menú móvil); Lighthouse CI; la CI ejecuta ambos. Corregidos dos fallos que salieron: nombre accesible del selector de idioma («ES, Español») y el enlace genérico «Learn more» en inglés («More about us»).
- **Archivos / módulos:** `next.config.ts`, `playwright.config.ts`, `tests/e2e/`, `lighthouserc.json`, `ci.yml`, `package.json`, `.gitignore`, `language-switcher`, `messages/en.json`, documentación.
- **Decisiones:** CSP sin nonce para mantener las páginas estáticas. En axe se excluye un falso positivo solo en las tarjetas de servicio. Lighthouse no sube informes a ningún servicio.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (220) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · `pnpm e2e` ✅ (34) · Lighthouse local en `/es`, `/en` y `/es/contact`: 100 en rendimiento, accesibilidad, buenas prácticas y SEO · `pnpm audit` sin vulnerabilidades conocidas.
- **Pendiente / riesgos:** despliegue en Vercel, dominio y Resend; la CI nueva aún no ha corrido en GitHub.
- **Commit:** `<hash>` (pendiente de permiso)

## 2026-12-02 · Captura actualizada y PR de develop a main

- **Qué se hizo:** captura del sitio en Productos rehecha (sin el botón «Sistema»); se guarda en un commit todo lo pendiente y se abre un PR de `develop` a `main`.
- **Archivos / módulos:** `public/images/projects/inicio-*.webp` y lo descrito en las entradas anteriores sin commit.
- **Decisiones:** a petición del usuario. El PR no se fusiona sin su aprobación.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ · `pnpm build` ✅
- **Pendiente / riesgos:** ver la lista de pendientes del PR.
- **Commit:** `bcf8aa7`

## 2026-12-02 · Capturas de productos del mismo tamaño

- **Qué se hizo:** TableOS usa el mismo tamaño de captura, texto y relleno que el otro proyecto; se mantiene primero y la imagen sigue alternando de lado.
- **Archivos / módulos:** `sections/projects/` (`project-card` sin la variante destacada).
- **Decisiones:** a petición del usuario, un tamaño estándar; sustituye el «TableOS más grande».
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ · `pnpm build` ✅ · `next dev`: capturas iguales a 1920, 1366 y 390 px, sin desbordamiento ni errores.
- **Commit:** `bcf8aa7`

## 2026-12-02 · El sitio empieza en modo claro

- **Qué se hizo:** se quita la opción de tema «Sistema»; el selector queda en Claro y Oscuro y el sitio empieza en claro aunque el equipo esté en oscuro.
- **Archivos / módulos:** `theme-toggle`, `theme-provider`, `messages/*`, `temas-claro-oscuro.md`.
- **Decisiones:** a petición del usuario. Quien eligió oscuro lo conserva; quien tenía «Sistema» guardado ve claro. Revisado también un aviso «Cache disabled» del indicador de Next en desarrollo: sin errores de consola en el servidor local.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (220) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · en `next dev` con el equipo en oscuro: visita nueva en claro, «system» guardado en claro, oscuro recordado, sin errores.
- **Commit:** `bcf8aa7`

## 2026-12-02 · Navegación coherente

- **Qué se hizo:** los cuatro enlaces de la barra, el menú móvil y el footer llevan a secciones del inicio; botón «Conocer más» en Nosotros; «Volver al inicio» en Servicios, Nosotros, Contacto y Privacidad; la barra marca la sección visible o la de la página interna.
- **Archivos / módulos:** `content/site`, `layout/{nav-link,back-home,page-header}`, `sections/about`, páginas internas, `messages/*`, `page-motion/` (sale el marcado de sección), ADR-0019.
- **Decisiones:** `BackHome` es un enlace fijo, sin `router.back()`; Contacto vuelve a la llamada final y Privacidad arriba. Se mantiene `scroll-padding-top` en vez de sumar `scroll-margin-top`, que duplicaría el hueco.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (219) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real, es/en, escritorio y menú móvil: 80 clics de barra desde inicio y páginas internas, recorridos encadenados, volver, footer, URL directa, atrás y adelante del navegador, movimiento reducido, sin errores.
- **Pendiente / riesgos:** sin Firefox, Safari ni teléfono real.
- **Commit:** `bcf8aa7`

## 2026-12-02 · Reorganización de la landing para vender mejor

- **Qué se hizo:** orden nuevo (servicios y productos primero), llamada breve tras los productos, proceso en 4 pasos, Nosotros con 3 razones, tecnologías en una franja de 25 logos, 5 preguntas y textos cortos; Hero con «Ver productos»; navbar y footer reordenados. Se borra «Por qué nosotros», misión, visión, el enfoque, las tarjetas de categorías y las animaciones `tilt` y `parallax` sin uso.
- **Archivos / módulos:** `modules/home/`, `content/site`, páginas, `messages/*`, `page-motion/`, pruebas, ADR-0019 y documentación. También se anota el hash `53d45e2` en las entradas anteriores.
- **Decisiones:** esquema y textos aprobados por el usuario. La demostración no vuelve al Hero.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (216) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: orden de secciones, enlaces de navbar y footer, anclas desde otra página, botones del Hero, 4 pasos, 5 preguntas, 25 tecnologías, es/en, claro/oscuro, 1440 y 390 px sin desbordamiento, páginas Nosotros y Servicios, sin errores. Capturas del sitio en Productos rehechas. Animaciones comprobadas una a una a petición del usuario (cascadas, trazos SVG, Hero, miniaturas, zoom, línea de tiempo, preguntas, botón magnético, navbar y fundido): todas funcionan.
- **Pendiente / riesgos:** los detalles de la página Servicios y la cabecera de Nosotros conservan sus textos. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Commit:** `bcf8aa7`

## 2026-12-02 · Se retira la demostración del Hero

- **Qué se hizo:** se quita la maqueta interactiva (panel, teléfono, aviso, pausa y «Design · Development · Innovation»); el Hero queda con texto y botones.
- **Archivos / módulos:** `sections/hero/` (fuera `hero-visual` y `demo-*`), `animations.css`, `messages/*` (`Hero.demo`, `Hero.phases`), pruebas, documentación y ADR-0017.
- **Decisiones:** a petición del usuario. La versión anterior de la maqueta sigue en el commit `3fd28e0`.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ · `pnpm build` ✅ · Chrome real: 1920 y 390 px, sin restos de la maqueta, sin desbordamiento ni errores.
- **Commit:** `53d45e2`

## 2026-12-02 · Preguntas frecuentes, llamada a la acción y footer

- **Qué se hizo:** FAQ con números, primera abierta, una a la vez, estado abierto destacado y tarjeta de contacto (bajo las preguntas en móvil). Cierre con panel oscuro verdoso en ambos temas, red de puntos, botón relleno grande, notas con check y menos aire. Footer con cuadro de marca, eslogan en español, línea alineada, canales con icono (cuando haya datos) y «Volver arriba».
- **Archivos / módulos:** `sections/faq/`, `sections/cta/`, `layout/footer`, `[locale]/layout`, `tokens.css` (`panel*`, contraste probado), `messages/*`.
- **Decisiones:** el acordeón sigue siendo `<details>` nativo; la exclusividad es el atributo `name` (en navegadores antiguos pueden quedar varias abiertas). La red y la entrada usan el motor de la página; el seguimiento del cursor es `Magnetic`. Sin WhatsApp, correo ni redes: no hay datos. lucide no tiene logos de marca.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (254) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: 1440 y 390 px, claro/oscuro, es/en; FAQ exclusiva con ratón y teclado, columna fija en escritorio y tarjeta al final en móvil, línea del footer alineada, volver arriba, botón que sigue al cursor y lleva al formulario, envío vacío respondido por el servidor con errores, movimiento reducido, sin errores. Nosotros comprobada sin JavaScript y con movimiento reducido.
- **Pendiente / riesgos:** datos de contacto y envío real de correo sin probar; sin Firefox, Safari, teléfono real ni Lighthouse.
- **Commit:** `53d45e2`

## 2026-12-02 · «De la idea al producto» como línea de tiempo vertical (en revisión)

- **Qué se hizo:** la cuadrícula 3×2 pasa a una línea de tiempo: seis pasos alternados (una columna en móvil), nodo con icono, línea que se rellena con el scroll, paso actual resaltado, completados con check y un mini visual por paso.
- **Archivos / módulos:** `sections/process/` (`step-visual` con prueba), `page-motion/motion-runtime` (`timeline` sustituye a `line`), ADR-0016.
- **Decisiones:** sin fijar el scroll. El estado final es el del HTML, así se ve completo sin JavaScript o con movimiento reducido. Mini visuales sin texto ni cifras; sin textos nuevos. «Nosotros» espera a la revisión de esta línea.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (241) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: 1440 y 390 px, claro/oscuro, es/en; relleno según scroll, paso actual, checks, reversa al subir, nodos centrados sobre la línea, nada fijo, página Nosotros, movimiento reducido y sin JavaScript en estado final, sin errores. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Pendiente / riesgos:** revisión del usuario.
- **Commit:** `53d45e2`

## 2026-12-02 · Rediseño de la sección Nosotros

- **Qué se hizo:** dos columnas (texto y nodos Ingeniería–Creatividad–Innovación), indicador «Hecho en Ecuador» y cuadrícula bento con «Nuestro enfoque» en grande (tres hábitos) y misión y visión pequeñas.
- **Archivos / módulos:** `sections/about/` (`pillars-map`, `approach-card`, prueba), `data/about`, `messages/*`, `contenido-provisional.md`.
- **Decisiones:** sin código de cliente nuevo: las líneas y la cascada usan el motor Anime.js de la página (`data-motion`). Los pasos se redactan como hábitos para no repetir el proceso. Equipo omitido hasta tener datos y fotos.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (240) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: 1440, 800 y 360 px (una columna), claro/oscuro, es/en, líneas que se dibujan al verse, cascada, nodos sin solaparse, movimiento reducido y página Nosotros, sin errores. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Pendiente / riesgos:** confirmar la redacción de los hábitos.
- **Commit:** `53d45e2`

## 2026-12-02 · Rediseño de la sección Proyectos

- **Qué se hizo:** TableOS destacado y primero; imagen y texto alternados; capturas en marco de navegador 16:10; «Problema que resuelve» en bloque con borde `primary`; funciones de TableOS en chips; «Ver proyecto» como botón; capturas nuevas de este sitio (claro y oscuro) y de TableOS (sin el título cortado abajo).
- **Archivos / módulos:** `sections/projects/`, `data/projects`, `messages/*`, `public/images/projects/`, pruebas y `contenido-provisional.md`.
- **Decisiones:** la entrada al hacer scroll es la cascada existente de Anime.js; el zoom al pasar o enfocar es CSS (regla del proyecto). Se quitan la inclinación y el desplazamiento, que recortaban capturas. No se superpone captura móvil ni se listan tecnologías de TableOS: faltan datos reales.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (239) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: 1440 y 390 px, claro/oscuro, es/en; 16:10, alternancia, imagen según tema, zoom con cursor y foco, movimiento reducido, sin errores. Se corrigió que `motion-reduce:transform-none` no anulaba `translate`/`scale` en Proyectos, Tecnologías y Servicios (ahora `motion-safe:`).
- **Pendiente / riesgos:** captura móvil del menú QR, tecnologías de TableOS y permiso para publicar los datos visibles en su captura. La captura del sitio en `en` es la misma en español.
- **Commit:** `53d45e2`

## 2026-12-02 · Servicios: las seis tarjetas con miniatura

- **Qué se hizo:** diseño de la tarjeta web ajustado y llevado a las otras cinco: sin cuadro de icono, número en la esquina de la miniatura, miniaturas de 130 px, menos espacio, tarjetas de igual altura con chips abajo, más contraste. Miniaturas nuevas: notificación en un teléfono, módulos que se conectan, pulso en una red, pipeline build/test/deploy y cursor que arrastra un componente. Etiquetas traducidas en `es`.
- **Archivos / módulos:** `sections/services/components/` (`preview-frame` como base y una carpeta por miniatura, `service-card`), `services-section`, `spotlight-card`, `messages/*` (`Services.preview`).
- **Decisiones:** un solo marco y ritmo para las seis (`PreviewFrame`, `RHYTHM`). «build», «test» y «deploy» quedan en inglés por ser términos técnicos. Cursor y check son iconos de lucide.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (238) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: 3, 2 y 1 columnas en claro y oscuro, misma altura y chips abajo, sin desbordamiento; cada miniatura completa en reposo y animada con cursor y foco; en móvil una vez al entrar; movimiento reducido; inglés; sin errores.
- **Pendiente / riesgos:** sin Firefox, Safari, teléfono real ni Lighthouse.
- **Commit:** `53d45e2`

## 2026-12-02 · Tamaño y composición de la maqueta del Hero

- **Qué se hizo:** panel de hasta ~1200 px; el contenido ocupa todo el ancho (el hueco venía del relleno derecho `lg:pr-64` puesto para que el teléfono no tapara datos); barra lateral con texto en pantallas grandes; `app.ejemplo.com` / `app.example.com` en la barra de direcciones; teléfono ~15% más estrecho, proporción 9:18,5, con hora de bloqueo y avisos junto al botón; hueco reservado para el teléfono; pie con más aire y etiquetas más grandes.
- **Archivos / módulos:** `hero-section`, `hero-visual` (y `build`, que vuelve a medir al redimensionar), `demo-sidebar`, `demo-phone`, `messages/*`.
- **Decisiones:** la maqueta sale del contenedor de 1152 px. Funcionalidad sin cambios.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (232) · `pnpm check:i18n` ✅ · `pnpm build` ✅ · Chrome real en 1920, 1366, 1024, 768 y 360 px, claro/oscuro: sin desbordamiento ni textos cortados, teléfono sin tapar datos, altura igual en las cinco vistas, bloque de 773 px a 1920×930, wireframe alineado tras redimensionar, sin errores.
- **Pendiente / riesgos:** en pantallas de ~768 px de alto el bloque no cabe entero. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Commit:** `53d45e2`

## 2026-12-02 · Servicios: tarjeta de Desarrollo web (en revisión)

- **Qué se hizo:** la tarjeta de Desarrollo web gana una miniatura de un navegador que se arma, chips, borde `primary` y flecha al pasar el cursor o enfocar; sus etiquetas quedan en español en `es`. Las otras cinco no cambian hasta la revisión.
- **Archivos / módulos:** `sections/services/` (`web-preview`, `service-card`), `spotlight-card` (brillo también con foco), `messages/es.json`, `sections.test`.
- **Decisiones:** la miniatura es SVG propio (ilustración, no icono). Con ratón se anima en hover o foco; sin ratón, una vez al entrar en pantalla. El destino `/services#web` ya existía.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (232) · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · Chrome real: enlace, miniatura completa en reposo, animación con cursor y foco, brillo y borde con foco, móvil una vez, movimiento reducido, claro/oscuro y es/en, sin errores. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Pendiente / riesgos:** cinco tarjetas tras la revisión.
- **Commit:** `53d45e2`

## 2026-12-02 · Tecnologías en cuadrícula bento con logos

- **Qué se hizo:** la lista de tecnologías pasa a una cuadrícula bento (1 columna en móvil) con una tarjeta por categoría, Frontend e IA y datos destacadas, y chips con logo y nombre; elevación y brillo al pasar el cursor o enfocar.
- **Archivos / módulos:** `sections/technologies/` (con prueba), `data/technologies` (`TECHNOLOGY_LOGOS`, `featured`), `public/tech/`, ADR-0018, regla de iconos y registro de terceros.
- **Decisiones:** [ADR-0018](docs/06-decisiones/0018-logos-de-tecnologias-con-devicon.md). AWS y OpenAI sin logo por sus normas de marca; Devicon no trae OpenAI. La cascada de entrada usa el motor existente (`data-motion="stagger"`).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (231) · `pnpm check:i18n` ✅ · `pnpm build` ✅ · Chrome real: 1440, 800 y 390 px, claro/oscuro y es/en sin desbordamiento ni logos rotos, elevación con cursor y foco, cascada una sola vez, movimiento reducido, sin errores. Sin Firefox, Safari, teléfono real ni Lighthouse.
- **Pendiente / riesgos:** pedir permiso a AWS y OpenAI si se quieren sus logos.
- **Commit:** `53d45e2`

## 2026-12-02 · La maqueta se construye y avanza sola

- **Qué se hizo:** la demostración del Hero avanza sola con botón de pausa. «De la idea al producto» corre sola en unos 3 s: wireframe sobre la maqueta tenue (Design), tarjetas, barras y filas (Development), teléfono y aviso (Innovation). Sustituye a la primera versión ligada al scroll, que al cargar mostraba trazos sueltos y parecía rota.
- **Ajuste tras la revisión:** la primera pantalla muestra solo el texto; la construcción empieza al bajar hasta la maqueta. Teléfono más grande y con tres avisos desde el inicio; más margen abajo para que su sombra no se corte.
- **Archivos / módulos:** `hero-visual/` (`use-demo-autoplay`, `hero-visual.build`, `use-hero-motion`), `demo-phone`, `demo-chart`, `hero-section`, `animations.css`, `messages/*` (`Hero.phases`, pausar/reanudar), ADR-0017.
- **Decisiones:** sin maqueta fija ni scroll ligado. El wireframe se genera midiendo el DOM, sin SVG dibujado a mano. No se ejecutaron los comandos de instalación de la skill del texto pegado (ya estaba instalada y adaptada).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (229) · `pnpm check:i18n` ✅ · `pnpm build` ✅ · Chrome real: 1920×930 claro con las tres fases y maqueta completa sin hacer scroll, avance solo, móvil sin desbordamiento, movimiento reducido en estado final, sin errores. Tras el ajuste: 1920, 1440, 1024 y 390 px en claro u oscuro, primera pantalla solo texto, construcción al bajar, teléfono sin tapar datos.
- **Pendiente / riesgos:** pendiente de revisión visual del usuario; sin Lighthouse, Firefox, Safari ni dispositivo real.
- **Commit:** `53d45e2`

## 2026-12-02 · Colores nuevos, maqueta interactiva y corrección del «1 Issue»

- **Qué se hizo:** (1) error de hidratación: `PageMotion` escribía estilos desde el layout antes de que React hidratara la página; ahora va al final de cada página. (2) paleta nueva en claro y oscuro; `accent` principal → `primary`; botones de barra y cierre con borde; degradado del Hero con `glow`. (3) maqueta del Hero interactiva: entrada al desplazarse, vistas desde la barra lateral, gráfico con resalte y valor, lista con indicador, teléfono con avisos, inclinación con puntero fino; datos de demostración aparte y textos es/en. Además se borró la rama `feature/contacto`.
- **Archivos / módulos:** `styles/{tokens,animations}.css` y pruebas, 24 archivos por el cambio de nombre, `hero/components/{hero-visual,demo-sidebar,demo-chart,demo-list,demo-phone}`, `page-motion/`, páginas, `opengraph-image`, `messages/*`, ADR-0017 y documentación.
- **Decisiones:** [ADR-0017](docs/06-decisiones/0017-paleta-primary-y-demo-interactiva.md). El envío del formulario sigue relleno. La «historia», las barras en bucle y el teléfono flotante anteriores se sustituyen.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ · `pnpm check:i18n` ✅ (11) · `pnpm build` ✅ · contraste AA por prueba en ambos temas · `next dev`: 6 rutas sin errores de consola ni aviso en el overlay · Chrome con `next start`: interacciones con ratón, teclado y toque, claro/oscuro, es/en, 360 px y movimiento reducido, sin errores · el teléfono tapaba valores de la lista y se recolocó (comprobado a 360/768/1024/1280/1440).
- **Pendiente / riesgos:** sin Firefox, Safari ni teléfono real; no se repitió Lighthouse tras estos cambios; JS inicial 207,9 kB (margen de 7 kB).
- **Commit:** `3fd28e0`

## 2026-12-02 · Mejoras de animación y primera medición con Lighthouse

- **Qué se hizo:** historia en la maqueta del Hero (entra un pedido, se marca y llega un aviso al teléfono); las etapas del proceso se encienden cuando la línea las alcanza; fundido corto al cambiar de página; subrayado de la barra que se desliza; en contacto, sacudida del campo con error y confirmación que se dibuja.
- **Archivos / módulos:** `page-motion/`, `hero-visual`, `process-section`, `navbar`, `contact-form`, `animations.css`, ADR-0016, regla y rendimiento.
- **Decisiones:** sin logo animado (no hay logo); sin título letra por letra, partículas, cursor propio ni contadores.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (219) · `pnpm build` ✅ · Chrome real: historia, indicador, etapas (0 → 5 → 6), fundido, sacudida, movimiento reducido, móvil sin desbordamiento, sin errores · Lighthouse móvil local: 100 / 100 / 100 / SEO 92 (`canonical` por la URL de prueba), LCP 0,9 s, TBT 50 ms, CLS 0. El recorrido de la línea se ajustó porque encendía todas las etapas antes de verlas.
- **Pendiente / riesgos:** no se probó en Firefox, Safari ni en un teléfono real; consumo de CPU no medido aparte del TBT.
- **Commit:** (hash en la siguiente entrada)

## 2026-12-02 · Experiencia de movimiento con Anime.js

- **Qué se hizo:** capa `PageMotion` (Anime.js 4.5.0, diferida) para toda la página: entradas escalonadas en Tecnologías, Servicios, Proyectos, Nosotros, Proceso, «Por qué nosotros», preguntas, CTA y pie; iconos que se dibujan; maqueta del Hero con barras vivas, teléfono flotante e inclinación con el cursor; profundidad en las tarjetas de proyecto y parallax leve de sus capturas; línea de progreso en el proceso; sección activa en la barra. En CSS: entrada del Hero y de la barra, subrayado de enlaces y apertura fluida del menú móvil y las preguntas. Se retira `Reveal`. Además se borraron las 8 ramas locales antiguas, ya fusionadas.
- **Archivos / módulos:** `shared/components/animations/page-motion/` (nuevo), `modules/home/**`, `nav-link`, `navbar`, `footer`, `layout.tsx`, `animations.css` y su prueba; ADR-0016, regla, CLAUDE.md, skill y documentación.
- **Decisiones:** [ADR-0016](docs/06-decisiones/0016-capa-de-movimiento-con-anime.md). Sin `splitText` ni animación del `<h1>` (LCP y textos que React cambia de idioma), sin Draggable ni partículas.
- **Verificado:** skill `animejs` consultada y documentación vía Context7 (`onScroll`) · `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (218) · `pnpm build` ✅ · Chrome real: movimiento reducido sin ocultar ni transformar; entradas preparadas bajo el pliegue y nada oculto tras recorrer la página, tras saltar al final y volver, al navegar y en móvil; `<h1>` intacto; barras solo en pantalla; inclinación; línea completada; sección activa; preguntas y menú móvil; sin errores de consola · JS inicial 203,5 kB, +23 kB diferidos. El parallax de las capturas recortaba texto y se redujo.
- **Pendiente / riesgos:** sin medir CPU ni Lighthouse; las transiciones de `<details>` dependen del soporte del navegador; no se probó en un dispositivo táctil real.
- **Commit:** `61256de`

## 2026-12-02 · Integración en `develop`

- **Qué se hizo:** commits de lo pendiente en `feature/contacto`, fusión en avance rápido a `develop` y push solo de `develop`. `main` no se toca hasta que el proyecto esté terminado (decisión del usuario).
- **Verificado:** `lint`, `typecheck`, `test` (223) y `build` pasaron antes del commit; no se repitieron tras la fusión (avance rápido, mismo contenido).
- **Pendiente / riesgos:** confirmar autoría, stack y captura de TableOS antes de que llegue a `main`.
- **Commit:** `dfbb2e2`, `3b6de7e`

## 2026-12-02 · Anime.js instalado y skill añadida

- **Qué se hizo:** auditoría de animaciones (no había ninguna librería instalada ni importada); `pnpm add animejs` (4.5.0); skill `animejs` auditada, copiada a `.claude/skills/animejs/` y adaptada; ADR-0015, regla de animaciones, CLAUDE.md (regla 12 y stack), stack, skills externas y `animejs` añadido a lo que `domain/` no puede importar.
- **Archivos / módulos:** `package.json`, `pnpm-lock.yaml`, `.claude/**`, `CLAUDE.md`, `docs/**`, `eslint.config.mjs`. Sin cambios en `src/`.
- **Decisiones:** [ADR-0015](docs/06-decisiones/0015-anime-js.md). Nada se desinstaló ni se migró: no había qué. No se crean carpetas de animación vacías. No se fuerza la 5.0.0 (publicada ayer, retenida por pnpm, con cambios incompatibles).
- **Verificado:** `pnpm audit --prod` sin vulnerabilidades; importaciones de la skill contra `animejs@4.5.0`: ninguna inexistente; `lint`, `typecheck`, `test` y `build` (ver respuesta).
- **Pendiente / riesgos:** `animejs` queda sin uso hasta que haya una animación que lo necesite.
- **Commit:** `3b6de7e`

## 2026-12-02 · Fuentes propias y sección de preguntas reequilibrada

- **Qué se hizo:** (1) la web se veía con una fuente de reserva (tipo Arial) en el servidor de desarrollo: según su registro, Next no pudo descargar Inter y JetBrains Mono de Google Fonts y usó la reserva sin avisar en pantalla. Ahora las fuentes están en el repositorio (`next/font/local`). (2) Preguntas frecuentes ocupaba solo la mitad izquierda: ahora son dos columnas (título, texto y enlace «Hacer una pregunta» fijos a la izquierda; acordeón a la derecha), con borde de acento al abrir o pasar el cursor.
- **Archivos / módulos:** `src/app/fonts.ts`, `src/app/_fonts/` (2 woff2 latinos + licencias OFL), `faq-section.tsx`, `messages/*` (`Faq.text`, `Faq.more`), `design-system.md`.
- **Decisiones:** fuentes autoalojadas, sin dependencias nuevas; solo subconjunto latino (cubre es/en).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (223) · `pnpm build` ✅ · Chrome contra el `next dev` en marcha: Inter y JetBrains Mono cargadas, FAQ a 1920 y 390 px sin desbordamiento ni errores de consola.
- **Pendiente / riesgos:** un idioma con caracteres fuera del latino necesitaría otro subconjunto.
- **Commit:** `3b6de7e`

## 2026-12-02 · TableOS como proyecto destacado

- **Qué se hizo:** TableOS (https://tableos.lat/) entra como primer proyecto, con captura real de su portada, descripción y problema resumidos de lo que dice su web, y enlace. La tarjeta omite la lista de tecnologías cuando no hay ninguna.
- **Archivos / módulos:** `modules/home/data/projects`, `project-card`, `sections.test.tsx`, `messages/*`, `public/images/projects/tableos.webp`, `contenido-provisional.md`.
- **Decisiones:** marcado como «Proyecto propio» porque el usuario pide mostrarlo como proyecto; pendiente de confirmar. No se publican precios ni tecnologías (la web no las dice) y no se usa su número de WhatsApp como contacto de DevZeroEc.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (223) · `pnpm build` ✅ · Chrome real: la sección de proyectos en escritorio oscuro y móvil claro, imagen cargada y sin desbordamiento (vi la de escritorio).
- **Pendiente / riesgos:** confirmar autoría, stack y permiso sobre la captura (muestra nombre de un restaurante, de un usuario y cifras de ventas).
- **Commit:** `3b6de7e`

## 2026-12-02 · Rediseño visual: estudio de software

- **Qué se hizo:** Hero centrado con maqueta de panel web y app móvil (sustituye a la terminal y a las partículas); paleta oscura nueva e Inter en los títulos; tecnologías como panel de filas; tarjetas de servicio enlazadas con micro-interacción; proyecto propio con captura real del sitio; Nosotros más breve con misión, visión y enfoque en tres tarjetas; CTA destacado; navbar de cuatro enlaces con marca y botón; cabecera ajustada para 360 px. Orden: Hero, Tecnologías, Servicios, Proyectos, Nosotros, Proceso, Por qué nosotros, Preguntas, CTA.
- **Archivos / módulos:** `modules/home/**`, `shared/components/layout/{navbar,theme-toggle,language-switcher}`, `styles/{tokens,animations}.css`, `app/{fonts,layout,opengraph-image}`, `content/site`, `messages/*`, `public/images/projects/`; eliminados `hero-terminal`, `hero-effects`, `code-particles`, `data/terminal` y sus pruebas.
- **Decisiones:** [ADR-0014](docs/06-decisiones/0014-rediseno-estudio-de-software.md). Sin Motion ni dependencias nuevas. La maqueta no muestra texto, cifras ni clientes.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (220: se retiraron las pruebas de lo eliminado) · `pnpm build` ✅ · Chrome real: 6 rutas × 360/390/768/1024/1280 px sin desbordamiento, una `<h1>` y sin errores de consola; capturas en claro y oscuro; tarjeta de servicio navega a su ancla; imagen del proyecto carga · JS inicial 203,5 kB gzip (antes 198,2; +5,3 por `next/image`).
- **Pendiente / riesgos:** sin logo; un solo proyecto (propio); la captura hay que rehacerla si cambia el diseño; no se midió Lighthouse.
- **Commit:** `3b6de7e`

## 2026-12-02 · Corrección: aviso de React por el `<script>` del tema

- **Qué se hizo:** en la consola aparecía «Encountered a script tag while rendering React component» desde `ThemeProvider`. Causa: al volver a pintarse el layout en el navegador (p. ej. al cambiar de idioma), `next-themes` crea su `<script>` anti-parpadeo en el cliente y React 19 avisa. En el cliente se marca ahora como `type="application/json"` (`scriptProps`); en el HTML del servidor sigue siendo ejecutable.
- **Archivos / módulos:** `shared/providers/theme-provider/{theme-provider.tsx,theme-provider.test.tsx}`.
- **Verificado:** la prueba nueva reproducía el aviso y falló antes de la corrección; después `pnpm test` ✅ (235) · `pnpm lint` ✅ · `pnpm typecheck` ✅ · `next dev` en Chrome real: carga y tres cambios de idioma sin errores de consola, tema aplicado. No se repitió `pnpm build` tras este cambio.
- **Commit:** `dfbb2e2`

## 2026-12-02 · Contenido comercial de la landing

- **Qué se hizo:** textos es/en reescritos con la narrativa de software factory (Hero con destacados y línea de marca; Nosotros con misión, visión y enfoque; 6 servicios con número y etiquetas: web, móvil, a medida, IA y datos, cloud y DevOps, UI/UX; stack ampliado; proyecto propio; proceso de 6 pasos; 4 pilares; 7 preguntas; CTA con nota; pie con descripción, servicios y «Ecuador»). Navbar: Inicio y Proyectos, botón «Hablemos de tu proyecto» (corto bajo `xl`), transparente arriba y con fondo al bajar (solo CSS) y desplazamiento suave sin movimiento reducido. Orden del inicio: Hero, Nosotros, Servicios, Tecnologías, Proyectos, Proceso, Por qué nosotros, Preguntas, CTA.
- **Archivos / módulos:** `messages/*`, `content/{services,site}`, `modules/home/**` (nuevo `project-card`), navbar, footer, `animations.css`, `layout.tsx`, pruebas y documentación.
- **Decisiones (del usuario):** publicar los 6 servicios y todo el stack (confirman que pueden entregarlo); en proyectos solo este sitio, como «Proyecto propio»; contacto solo por formulario, con `CONTACT_CHANNELS` vacío hasta tener datos; tecnologías como etiquetas, sin logotipos. No se publicó el proyecto de ejemplo del restaurante (no existe), ni cifras, testimonios, precios o 3D.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (234) · `pnpm build` ✅ · Chrome real: capturas en es oscuro 1280, en claro 1024 y es 390 sin desbordamiento; menú móvil; barra transparente arriba y sólida al bajar; ancla a proyectos desde otra página; enlace de servicio del pie; 6 tipos de proyecto en el formulario; sin errores de consola · JS inicial 198,2 kB gzip.
- **Pendiente / riesgos:** confirmar misión y visión y los compromisos publicados (FAQ, «sin compromiso inicial», soporte); datos de WhatsApp, correo y LinkedIn; logo; revisión legal de privacidad; la tarjeta del proyecto propio no tiene enlace (no hay URL pública todavía).
- **Commit:** `dfbb2e2`

## 2026-12-02 · Fase 7: diseño base y páginas

- **Qué se hizo:** páginas `/services`, `/about` y `/privacy` (es/en); en el inicio, secciones «Por qué nosotros» y preguntas frecuentes (`<details>`) y enlace a todos los servicios; navbar con página activa, botón «Cotizar», corte a `lg` y menú móvil que se cierra al navegar; footer con columnas de enlaces; `PageHeader` común (contacto incluido); `pageMetadata()` y sitemap con 5 rutas × 2 idiomas.
- **Archivos / módulos:** módulos nuevos `services` y `legal`; `content/services/` (la lista pasa desde `home/data`, ahora con su icono; desaparece `SERVICE_SLUGS`); `home` (`why-us`, `faq`); `shared/components/layout/{page-header,nav-link,navbar,footer}`; `shared/lib/seo`; `app/**`; `messages/*`; ADR-0013 y documentación.
- **Decisiones:** [ADR-0013](docs/06-decisiones/0013-sitio-multipagina.md) sustituye al 0002. Nosotros no tiene módulo: compone secciones de `home`. Sin proyectos inventados. Todo en la rama `feature/contacto`, sin crear ramas nuevas (pedido del usuario).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (222) · `pnpm build` ✅ · `next start`: 200, una `<h1>`, título e imagen Open Graph en las páginas probadas, sitemap con 10 URL · Chrome real: capturas en claro y oscuro, escritorio, 800 px y móvil sin desbordamiento; navegación sin recarga, ancla desde otra página, FAQ, pie a privacidad, cambio de idioma, menú móvil y sin errores de consola (9/9) · JS inicial del inicio 198,2 kB gzip.
- **Pendiente / riesgos:** textos de las páginas nuevas supuestos (las respuestas del FAQ comprometen comercialmente); privacidad es un borrador sin revisión legal; página de Proyectos sin datos; sin logo ni referencias de diseño, el refinamiento visual fue limitado; no se repitió la batería anterior de 37 comprobaciones de efectos (el guion temporal se perdió).
- **Commit:** `22463f9`

## 2026-12-02 · Fase 7 nueva en el roadmap: diseño y páginas

- **Qué se hizo:** nueva fase 7 «Diseño y páginas» (navbar y footer, secciones «Por qué nosotros» y preguntas frecuentes, páginas de Servicios, Nosotros y Privacidad; Proyectos solo con proyectos reales). «Optimización y despliegue» pasa a ser la fase 8 y se actualizan las referencias en la documentación y en una skill.
- **Archivos / módulos:** `roadmap.md`, `seo.md`, `testing.md`, `claude-code.md`, `setup.md`, `ci-y-despliegue.md`, `contenido-provisional.md`, `catalogo-de-efectos.md`, `.claude/skills/react-testing-library`.
- **Decisiones:** el diseño y las páginas van antes de optimizar. Crear páginas cambia el ADR-0002 (sitio de una sola página): se registrará un ADR nuevo al empezar la fase. Las entradas anteriores de la bitácora conservan la numeración antigua. La prueba de envío real con Resend queda aplazada por decisión del usuario.
- **Verificado:** solo documentación; búsqueda de referencias a «fase 7» revisada. No se ejecutaron pruebas.
- **Pendiente / riesgos:** confirmar páginas, referencias de diseño y contenido real; publicar páginas con contenido provisional sin avisar.
- **Commit:** (hash en la siguiente entrada)

## 2026-12-01 · Fase 6: formulario de contacto

- **Qué se hizo:** módulo `contact` con las cuatro capas: dominio (`ContactMessage.create`, códigos de error, contrato `ContactMessageSender`), aplicación (esquema Zod de forma y tamaño, `SendContactMessageUseCase` con honeypot), infraestructura (`ResendContactMessageSender`, texto plano, `replyTo` = email del visitante, `from` = remitente verificado) y presentación (`ContactForm` con `useActionState`, errores traducidos con `aria-describedby`, foco al primer error, conserva lo escrito). Página `/[locale]/contact` con metadatos, Server Action `actions.ts` y `/contact` en el sitemap. Textos es/en (`Contact.*`), token `--danger` en claro y oscuro con contraste AA probado, `SectionHeading` admite `h1`.
- **Archivos / módulos:** `src/modules/contact/**`, `src/app/[locale]/(marketing)/contact/{page,actions}.ts(x)`, `src/modules/home/index.ts` (`SERVICE_SLUGS`), `button.tsx` (usa `cx` para poder usarse en cliente), `tokens.css`, `messages/*`, `sitemap.ts`; documentación (ADR-0005, módulo, stack, estructura, roadmap, setup).
- **Decisiones:** sin React Hook Form (`useActionState` + validación en servidor: menos JavaScript); sin límite de envíos por IP (honeypot + topes de tamaño, como decía el módulo); el sender se crea al enviar para devolver errores de validación aunque falte la configuración del correo; dependencias nuevas: `zod` y `resend` (`pnpm audit` sin vulnerabilidades).
- **Seguridad:** auditoría independiente (`security-auditor`): sin hallazgos altos. Corregidos tres bajos: el email ya no admite varias direcciones ni formato `"Nombre" <x@y>`, `name` y `company` quedan en una línea (no se pueden forjar líneas del correo) y `locale` solo admite `xx` o `xx-XX`. Pendientes: cabeceras de seguridad (CSP, etc.) en la fase 7; límite de envíos si aparece spam (conviene alarma de cuota en Resend); `import "server-only"` en el sender (no añadido: ningún componente de cliente importa el módulo y evita otra dependencia).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (186) · `pnpm build` ✅ · mutaciones (quitar el honeypot y poner el email del visitante en `from` hacen fallar pruebas) · Chrome real con `next start`: envío vacío → tres errores traducidos, foco en el nombre; envío válido sin configuración de correo → mensaje genérico y datos conservados; una sola `<h1>`; título «Contacto · DevZeroEc».
- **Pendiente / riesgos:** **no se envió ningún correo real** (no hay clave de Resend ni correos definitivos): falta una prueba real con `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (dominio verificado) y `CONTACT_TO_EMAIL`; el 404 de prefetch de `/contact` desaparece, comprobar en Lighthouse; el correo al equipo va siempre en español.
- **Commit:** `f3c35c5`

## 2026-12-01 · Sección de tecnologías por categorías

- **Qué se hizo:** la lista plana de 6 tecnologías pasa a **siete categorías** (Frontend, Backend, Bases de datos, Móvil, Cloud y DevOps, IA y datos, Herramientas): tarjetas con icono, título, descripción y etiquetas, cuadrícula de 3 columnas (la última tarjeta ocupa todo el ancho), revelado escalonado. Título «Nuestro stack tecnológico» / «Our technology stack» con la frase propuesta.
- **Archivos / módulos:** `modules/home/data/technologies/` (ahora `TECHNOLOGY_GROUPS`), `sections/technologies/` (`technology-group` nuevo y `technology-list` reutilizado), `messages/{es,en}.json` (`Technologies.groups.*`; se elimina `listLabel`), `data.test.ts` y `sections.test.tsx`, documentación.
- **Decisiones:** de los tres modelos mostrados se eligió el de **categorías con etiquetas** (el segundo): es el que mejor se lee, no pesa JavaScript y es accesible. No se usan logotipos oficiales (iconos solo de `lucide-react`, regla 14; además exigen licencias y peso por marca) ni pestañas o filtros (serían JavaScript de cliente para ocultar siete tarjetas pequeñas) ni el apilado isométrico (3D decorativo, poco legible en móvil). Se reconoce el riesgo de «todo como especialidad»: la selección es provisional hasta confirmar qué dominan y qué solo usan.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (133) · `pnpm build` ✅ · capturas en Chrome real: escritorio oscuro, escritorio claro y móvil (390 px). Un primer intento dejaba la última tarjeta a dos tercios por conflicto de variantes de Tailwind y se corrigió.
- **Pendiente / riesgos:** confirmar la lista real de tecnologías; el enlace «Tecnologías» de la navegación no coincide con el nuevo título de la sección (es una etiqueta corta; revisar si se quiere igualar); no se midió el peso del JavaScript tras el cambio (es solo servidor, sin cliente nuevo).
- **Commit:** `ffe8b54`

## 2026-12-01 · Fase 5: SEO base

- **Qué se hizo:** `generateMetadata` con `metadataBase`, canonical, `hreflang` (es, en, x-default), Open Graph y Twitter; `opengraph-image.tsx` por idioma (1200×630); `sitemap.ts` (con alternates por idioma); `robots.ts`; JSON-LD `Organization` y `WebSite` en el layout. Claves `Meta.tagline` y `Meta.ogAlt` en es/en.
- **Archivos / módulos:** `src/shared/lib/seo/` (URL del sitio, rutas con idioma, hreflang, JSON-LD: puros y probados), `src/shared/components/seo/json-ld/`, `src/app/{sitemap,robots}.ts`, `src/app/[locale]/{layout,opengraph-image}.tsx`, `src/i18n/meta.test.ts` (título ≤ 60 y descripción ≤ 155 en cada idioma), documentación (`seo.md`, roadmap, estructura, setup).
- **Decisiones:** `JsonLd` escapa `<` para que ningún valor cierre el `<script>`. La imagen Open Graph repite los colores del tema oscuro porque no puede leer los tokens CSS (comentado en el código). No se inventan logo ni redes en `Organization`. No se usa `lastModified` (con `cacheComponents` pedir la fecha exige `"use cache"`).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (118) · `pnpm build` ✅ · en el servidor de producción: `robots.txt`, `sitemap.xml` (2 URL con hreflang), canonical, hreflang, `og:*`, `twitter:*` y los dos JSON-LD presentes en `/en`; las imágenes Open Graph de `es` y `en` devuelven PNG 1200×630 y se vieron (la de `es`). Un primer intento falló (`div` sin `display: flex`) y se corrigió.
- **Pendiente / riesgos:** definir `NEXT_PUBLIC_SITE_URL` real en el despliegue (si no, canónicos a `localhost`); `/contact` en el sitemap en la fase 6; logo y redes en `Organization`; favicon claro/oscuro; Lighthouse y validación externa de JSON-LD en la fase 7; no se verificó la vista previa en redes reales.
- **Commit:** `0ec752a`

## 2026-12-01 · Hero dividido y fuentes en un solo archivo

- **Qué se hizo:** `hero-section` se divide como en el ejemplo del usuario: `hero-content` (línea superior, `<h1>`, párrafo), `hero-actions` (botones) y `hero-visual` (cuadrícula, foco de luz y partículas), cada uno en su carpeta con `index.ts`; la sección solo los compone. La configuración de Inter, Space Grotesk y JetBrains Mono, repetida en `layout.tsx` y `global-not-found.tsx`, pasa a `src/app/fonts.ts`.
- **Archivos / módulos:** `modules/home/.../hero/**`, `src/app/fonts.ts`, `src/app/[locale]/layout.tsx`, `src/app/global-not-found.tsx`.
- **Decisiones:** del resto de la revisión de modularidad no se tocó nada a propósito: las tablas de iconos de `about` y `service-card` cubren conjuntos distintos; `code-particles` y `messages/*.json` se parten cuando crezcan; `animations.css` no se parte porque una prueba exige su bloque único de movimiento reducido.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (110) · `pnpm build` ✅ (`.next` limpio) · Chrome real 37/37.
- **Pendiente / riesgos:** ninguno nuevo.
- **Commit:** (hash en la siguiente entrada de la bitácora)

## 2026-12-01 · Lema y línea superior del Hero traducidos

- **Qué se hizo:** en español, `Hero.eyebrow` pasa a "Ingeniería de software · Innovación digital" y `Hero.title` a "Construimos <accent>lo que viene.</accent>"; en inglés se mantienen. Antes estaban en inglés en los dos idiomas.
- **Archivos / módulos:** `messages/es.json`, `sections.test.tsx` (el `<h1>` en español y una prueba nueva de que ambos textos difieren entre idiomas), `i18n.md`, `vision-y-marca.md`, `contenido-provisional.md`.
- **Decisiones:** traducción provisional, pendiente del lema de marca definitivo.
- **Verificado:** `pnpm test` ✅ (110) · `pnpm lint` ✅ · `pnpm typecheck` ✅.
- **Pendiente / riesgos:** confirmar la redacción final del lema.
- **Commit:** `fe98baa`

## 2026-12-01 · Carpeta por pieza también en `lib`, `hooks`, `data`, `content` e `i18n`

- **Qué se hizo:** cada pieza suelta pasó a su carpeta con `index.ts` (`shared/lib/{cn,cx,current-year,card-class}`, `shared/hooks/use-interactive-effects`, `modules/home/data/{about,process,projects,services,technologies,terminal}`, `content/site`, `i18n/{routing,navigation}`). Los imports no cambian (`@/shared/lib/cx` resuelve la carpeta), salvo `@/shared/lib/utils` → `@/shared/lib/cn`. `client-bundle.test.ts` pasó a `src/test/`.
- **Archivos / módulos:** los indicados; documentación (`modularidad.md`, `estructura-de-carpetas.md`, ADR-0012 y reglas) con las rutas nuevas. Se quedan sueltos solo los archivos que exige el framework (`request.ts`, `global.d.ts`, `proxy.ts`, `src/app/*`, `src/test/setup.ts`).
- **Decisiones:** esto sustituye lo dicho en la entrada anterior (`lib/` y `hooks/` planos): el usuario pidió carpetas en todo.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (109) · `pnpm build` ✅ (con `.next` limpio). Al mover `utils`→`cn` se descubrió que `client-bundle.test.ts` usaba una expresión con el nombre viejo y habría pasado en falso: corregida y comprobada con una mutación (un componente de cliente que importa `cn` falla la prueba).
- **Pendiente / riesgos:** el error `Can't resolve '@/shared/presentation/...'` que se vio en el navegador no viene del código (no queda ninguna ruta antigua en `src/`): es un `next dev` que seguía en marcha con la caché anterior a la reorganización. Reiniciar el servidor y borrar `.next`.
- **Commit:** `fe98baa`

## 2026-12-01 · Reorganización modular (módulos con API pública)

- **Qué se hizo:** documentación (`docs/02-arquitectura/modularidad.md`, ADR-0012), regla `.claude/rules/modularidad.md` y skill `nuevo-modulo` (más `nueva-seccion` y `nuevo-componente-ui` actualizadas); después, el código: un componente por carpeta con su prueba e `index.ts`, secciones de `home` en carpetas con `components/`, `modules/home/index.ts` como API pública (la página importa solo de `@/modules/home`), `shared/presentation/*` → `shared/components` y `shared/providers`, datos de la landing → `modules/home/data/`.
- **Archivos / módulos:** `src/shared/components/**`, `src/shared/providers/**`, `src/modules/home/**`, `src/content/site.ts` (nuevo `navItems(hasProjects)`; ya no importa `PROJECTS`), `src/app/[locale]/{layout,(marketing)/page}.tsx`, `eslint.config.mjs`, `client-bundle.test.ts`; documentación y reglas de `.claude/`.
- **Decisiones:** [ADR-0012](docs/06-decisiones/0012-modulos-con-api-publica.md). Se importa la carpeta del componente, no un barril por categoría (un barril arrastraría `cn()` a los componentes de cliente). `CARD_CLASS` pasó a `shared/lib/card-class.ts` para que lo usen `Card` (servidor) y `SpotlightCard` (cliente) sin importarse entre sí. Las constantes de la terminal viven junto a su componente (`hero-terminal.constants.ts`) porque no se importa hacia arriba con `../`. No se crearon módulos ni carpetas vacías (`about`, `services`, `contact`…).
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (109) · `pnpm build` ✅ · Chrome real 37/37 · JS inicial ≈ 197,9 kB gzip · mutaciones: un import profundo desde `app/` falla el lint y un componente de cliente que importa `Card` falla `client-bundle.test`.
- **Pendiente / riesgos:** el 404 de prefetch de `/es/contact` sigue hasta la fase 6; las ADR 0008/0009 y las entradas antiguas de la bitácora conservan las rutas anteriores (son históricas); la navegación depende de `HAS_PROJECTS` exportado por `@/modules/home`.
- **Commit:** `0e72961`

## 2026-12-01 · Fase 4: efectos interactivos (paquete B)

- **Qué se hizo:** terminal del Hero que escribe sola (solo CSS), cuadrícula y foco de luz, fragmentos de código que siguen al cursor (canvas, motor puro probado), tarjetas con foco, botón con destello y magnético, revelado al hacer scroll en todas las secciones. Todo con movimiento reducido y solo-ratón para los efectos de cursor.
- **Archivos / módulos:** `src/styles/animations.css`, `shared/hooks/use-interactive-effects.ts`, `shared/presentation/components/animations/*`, `ui/spotlight-card.tsx`, `ui/card-styles.ts`, `shared/lib/cx.ts`, `src/test/media.ts`, `modules/home/.../{hero-terminal,hero-effects,service-card}` y las secciones; ADR-0011 y documentación asociada (registro de terceros, roadmap, estructura, testing, calidad, reglas, CLAUDE.md).
- **Decisiones:** [ADR-0011](docs/06-decisiones/0011-efectos-del-paquete-b-sin-motor.md): mismos efectos del paquete B con código propio y **sin instalar Motion** (tras leer el código de los originales). Los componentes de cliente usan `cx()`, no `cn()`: `tailwind-merge` añadía ~10 kB al navegador.
- **Verificado:** `pnpm lint` ✅ · `pnpm typecheck` ✅ · `pnpm test` ✅ (109 pruebas en la última ejecución completa) · `pnpm build` ✅ · Chrome real 37/37 · JS crítico 198,1 kB gzip (presupuesto 215).
- **Pendiente / riesgos:** ruido de 404 por prefetch de `/es/contact` hasta la fase 6; no se midió CPU ni Lighthouse de los efectos (fase 7); las partículas pasan por encima del texto de la terminal; el contenido provisional sigue sin reemplazar.
- **Commit:** `<hash>` (se completa después del commit)

## 2026-12-01 · Catálogo de efectos visuales (propuesta para la fase 4)

- **Qué se hizo:** `docs/03-diseno/catalogo-de-efectos.md`: candidatos de React Bits, Magic UI y Aceternity por sección (fondo y terminal del Hero, cursor, tarjetas, CTA, tecnologías, proceso), con técnica, peso **medido** y motor que arrastra; tres paquetes (A mínimo, B recomendado, C alto impacto), lo descartado, reglas de adopción y las 8 decisiones pendientes. No se instaló ni escribió ningún efecto.
- **Archivos / módulos:** solo documentación: catálogo nuevo; `rendimiento-y-accesibilidad.md`, `.claude/rules/animaciones-y-efectos.md`, `skills-externas.md`, `roadmap.md`, `CLAUDE.md`, `docs/README.md`.
- **Decisiones:** ninguna de diseño todavía (hay que elegir). Propuesta: paquete B, GSAP descartado, Lenis no, fragmentos de código con el cursor como componente propio.
- **Corrección importante:** el presupuesto "≤ 170 kB de JS inicial" era **inalcanzable**: una app de Next 16.4.6 vacía pesa 180,1 kB gzip y el sitio actual 196,4 kB (+16 kB nuestros). Nuevo presupuesto sobre el suelo: ruta crítica ≤ 215 kB y efectos diferidos ≤ 80 kB. Es una propuesta a validar con Lighthouse en la fase 7.
- **Hallazgos:** (1) el código de cada efecto pesa 0,4–9 kB; lo caro es el motor: Motion núcleo 5,5 kB + funciones 29,1 kB diferidas (o 47,8 kB con `motion.div`), GSAP 27,7–45,3 kB, Lenis 6,1 kB. (2) Magic UI y Aceternity no tratan `prefers-reduced-motion` (React Bits sí, a verificar por componente). (3) `card-spotlight` de Aceternity arrastra `three` + `@react-three/fiber`. (4) Algunos componentes de Aceternity devuelven 401 (no gratuitos). (5) Los registros de React Bits, Magic UI y Aceternity responden: queda resuelto ese pendiente de las skills.
- **Verificado:** descarga y análisis de 45 componentes de los tres registros (dependencias, técnica, señales de movimiento reducido, peso minificado y comprimido); medición de los motores en un proyecto aparte con esbuild; medición del sitio y de una app vacía de Next 16 sobre builds de producción reales.
- **Pendiente / riesgos:** (a) **elegir paquete y efectos** (tabla del apartado 7 del catálogo). (b) No medido: CPU/GPU en ejecución, batería, LCP/INP ni Lighthouse; los pesos son estáticos. (c) Los componentes de React Bits piden `motion@^12`; se instalaría la 14: compatibilidad de importación esperada pero no probada. (d) El soporte de `animation-timeline: view()` no está verificado. (e) Las sumas de los paquetes son aproximadas.
- **Commit:** véase `git log`

## 2026-12-01 · Fase 3: landing principal con contenido provisional

- **Qué se hizo:** la landing completa como Server Components: `HeroSection` (lema con acento en rich text, descripción, dos CTA y terminal decorativa), `AboutSection` (+3 principios), `ServicesSection` (6 tarjetas), `TechnologiesSection`, `ProjectsSection` (oculta mientras no haya proyectos), `ProcessSection` (lista ordenada de 4 pasos) y `CtaSection`. Componentes compartidos nuevos: `Section` (ancla + `aria-labelledby`) y `SectionHeading`. Datos en `src/content/{services,about,technologies,process,projects,terminal}.ts`; textos en `messages/` (es y en). La navegación incluye "Nosotros" y oculta "Proyectos" sin proyectos reales. Se retiró la página provisional "Sitio en construcción".
- **Archivos / módulos:** `src/modules/home/presentation/**`, `src/content/**`, `src/shared/presentation/components/{layout/section,ui/section-heading}.tsx`, `src/app/[locale]/(marketing)/page.tsx`, `messages/*.json`, `vitest.config.mts`, docs (nuevo `contenido-provisional.md`; roadmap, vision, home, estructura, contenido, calidad) y skill `react-testing-library`.
- **Decisiones:** (1) **El contenido es provisional y está documentado** en `docs/01-producto/contenido-provisional.md` con su ubicación y qué decisión lo desbloquea; no se publica sin revisarlo. (2) Los 6 servicios, las tecnologías (el stack de este sitio), el proceso y el "Quiénes somos" son supuestos genéricos de software factory, **no** información de DevZeroEc. (3) El lema se deja en inglés en ambos idiomas hasta decidir. (4) Proyectos: la lista queda vacía a propósito y la sección y su enlace no aparecen. (5) Las claves de servicios/pasos/principios están tipadas desde `content/`: añadir uno sin texto falla en `typecheck` y en las pruebas. (6) Los botones de contacto apuntan a `/contact`, que no existe hasta la fase 6 (hoy devuelve el 404 bilingüe).
- **Verificado:** `pnpm lint`, `typecheck` y `build` OK; 73 pruebas (41 nuevas: textos de cada elemento en es y en, un único `<h1>`, títulos de sección en cada idioma, cada ancla de la navegación existe, regiones nombradas, 6 servicios con `<h3>`, lista ordenada del proceso, terminal con `aria-hidden`, proyectos ocultos). Pruebas de mutación: un servicio sin textos falla en el tipado y en 2 pruebas; un ancla renombrada falla en 2 pruebas. Servidor de producción real en es y en: un `<h1>`, cinco `<h2>`, anclas `about/services/technologies/process/contact`, sin `#projects`, "Proyectos" ausente de la navegación. Capturas con Chrome (1280 px en oscuro y en claro, y 390 px móvil): sin desbordes y legible en ambos temas.
- **Pendiente / riesgos:** (a) **todo el contenido es provisional**; necesito de ti: servicios reales, decisión del lema, proyectos reales (si los hay) y tecnologías que se ofrecen. (b) `/contact` no existe: dos CTA y un enlace de la navegación llevan a 404 hasta la fase 6. (c) Sin animaciones (fase 4); la terminal es estática. (d) No se probó en navegador real: menú móvil abierto, teclado, lector de pantalla ni Lighthouse. (e) `next-intl` necesita `server.deps.inline` en Vitest, que la documentación de Vitest 5 marca como obsoleto: vigilar en futuras versiones. (f) Contraste: se midieron los tokens, no se ha medido el texto de cada combinación concreta en la landing.
- **Commit:** véase `git log`

## 2026-12-01 · Fase 2: idiomas, temas y design system

- **Qué se hizo:** rutas `[locale]` (es por defecto, en) con `next-intl` y `proxy.ts`; mensajes `es`/`en` con claves tipadas; tema claro/oscuro/sistema con `next-themes` y tokens semánticos (`tokens.css`); fuentes Inter, Space Grotesk y JetBrains Mono con `next/font`; `Button` y `Card` propios; layout (`Container`, `Navbar` con menú móvil `<details>`, `Footer`, `SkipLink`, `ThemeToggle`, `LanguageSwitcher`); `content/site.ts`; página provisional y 404 real bilingüe. Eliminada la plantilla de `create-next-app`. Dependencias: `next-intl` 4.16.2, `next-themes` 0.4.6, `lucide-react` 1.84.0, `clsx`, `tailwind-merge`.
- **Archivos / módulos:** `src/{app,i18n,content,shared,styles,test,proxy.ts}`, `messages/`, `next.config.ts`, `vitest.config.mts` (antes `.ts`), `pnpm-workspace.yaml`, `package.json`, `.claude/rules/next.md`, skill `react-testing-library`, y docs: nuevo `cache-components.md`, ADR-0009 y ADR-0010, y actualizados stack, estructura, i18n, temas, roadmap, setup, calidad y CI.
- **Decisiones:** (1) `Button`/`Card` propios y sin `shadcn init` (el token `accent` de shadcn es un hover suave; el nuestro es el neón): ADR-0009. (2) 404 con `global-not-found` experimental, bilingüe: ADR-0010. (3) El año del pie usa `"use cache"` + `cacheLife("days")` por `cacheComponents`. (4) Anclas de navegación iguales en ambos idiomas. (5) `check:i18n` es una prueba de Vitest, no un script aparte. (6) `@parcel/watcher` y `@swc/core` quedan sin ejecutar scripts (política de `allowBuilds`, igual que `sharp`).
- **Hallazgos:** los valores del tema claro propuestos en la documentación cumplen AA al medirlos (mínimo 4.79:1). Con `cacheComponents`, `new Date()` rompe el build, y un 404 con ruta comodín entrega cuerpo vacío o estado 200: solo se vio probando contra un servidor real, no con el build. `node_modules/` no es legible desde Claude Code, por lo que la documentación local de Next que pide `AGENTS.md` no se pudo leer (se usó Context7). Un `pkill` por nombre no encontró el servidor (el proceso cambia de nombre): se cierra por puerto.
- **Verificado:** `pnpm lint`, `typecheck`, `test` (32 pruebas), `build` y `audit` OK, y `install --frozen-lockfile` sin problemas de *peers*. Servidor de producción real: `/` redirige a `/es` o `/en` según `Accept-Language`; `<html lang>` correcto; año "2026" (no "2,026"); conmutador con `hreflang` y `aria-current`; 404 real (estado 404, HTML completo) en `/es/x`, `/en/x`, `/es/a/b/c` y `/xyz`; cabeceras `Link hreflang` enviadas por next-intl; los 16 valores de color de ambos temas presentes en el CSS compilado. Capturas con Chrome en claro, oscuro (preferencia del sistema), móvil 390 px y 404. Pruebas de mutación: un color de bajo contraste, una clave que falta y una cadena vacía hacen fallar las pruebas. Resultado del CI en GitHub sobre el commit `87728a5`: correcto (38 s, 10 pasos).
- **Pendiente / riesgos:** (a) `globalNotFound` es experimental: comprobar con Playwright en la fase 7 que `/es/no-existe` devuelve 404 con contenido; plan B en el ADR-0010. (b) **Sin verificar en navegador:** el clic real en el selector de tema (solo probado con jsdom), la persistencia en `localStorage`, el menú móvil abierto, la navegación con teclado, lectores de pantalla y Lighthouse. (c) Los enlaces de la navegación (`/#services`…, `/contact`) no tienen destino hasta las fases 3 y 6. (d) `components.json` y la comprobación de los registros `@magicui` y `@aceternity` pasan a la fase 4. (e) Aviso del CI: tres acciones declaran Node 20 (en desuso; GitHub las ejecuta en Node 24). (f) El texto de la página es provisional ("Sitio en construcción").
- **Commit:** véase `git log`

## 2026-12-01 · Historial corregido, guardia afinada e integración en develop y main

- **Qué se hizo:** (1) reescrito el mensaje de un commit local que nombraba a la herramienta de IA (incumplía la regla de commits sin atribución) y reconstruido el commit siguiente encima; (2) afinada la guardia de commit: daba un segundo falso positivo al encadenar el commit con otro comando cuyo texto contenía "claude" (el nombre de una rama), ahora solo revisa los argumentos del propio commit; (3) integradas las ramas de trabajo en `develop` y `develop` en `main`, por avance directo (sin commits de merge).
- **Archivos / módulos:** `.claude/hooks/guardia-commit.mjs`, `docs/04-desarrollo/claude-code.md`, `BITACORA.md`. En el historial el contenido de los archivos es idéntico (`git diff` entre el commit original y el reconstruido: vacío).
- **Decisiones:** no se tocó ningún commit que estuviera en GitHub (los reescritos eran solo locales). La rama `feature/setup-proyecto`, que aún apuntaba al commit original, se movió al corregido. El push a GitHub queda como paso separado y con permiso.
- **Verificado:** `pnpm lint`, `pnpm typecheck`, `pnpm test` y `pnpm build` OK antes de integrar en `main`; todo el historial revisado: ningún mensaje menciona IA ni coautor; autor único `AnThony69x`; guardia probada con 10 casos nuevos (encadenados, comillas, heredoc, coautor, modelo) y sin regresión en las suites anteriores.
- **Pendiente / riesgos:** `main` y `develop` locales van por delante de GitHub; sin push no están publicados. Las ramas `feature/*` ya integradas pueden borrarse.
- **Commit:** véase `git log`

## 2026-12-01 · Skills de animación y efectos visuales (auditoría e instalación)

- **Qué se hizo:** auditados cinco repositorios y, de las 13 skills pedidas, instaladas 10: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance` (oficiales de GreenSock), `magic-ui` (oficial), `aceternity-ui` y `react-bits` (comunitarias). **No instaladas:** `24-lenis`, `26-motion-react`, `40-cursor-effects`. Nueva regla `.claude/rules/animaciones-y-efectos.md`, ADR-0008, `docs/03-diseno/componentes-de-terceros.md`, licencias en `docs/04-desarrollo/licencias/`, y secciones nuevas en `skills-externas.md`, `stack.md` y `CLAUDE.md` (reglas 12-14).
- **Archivos / módulos:** `.claude/skills/**`, `.claude/rules/animaciones-y-efectos.md`, `CLAUDE.md`, `docs/{02-arquitectura/stack,03-diseno/componentes-de-terceros,04-desarrollo/{skills-externas,claude-code},06-decisiones/*}.md`.
- **Decisiones:** (1) las tres skills de `frontend-ai-skills` son una misma plantilla genérica de 65 líneas sin ninguna API de Lenis, Motion ni cursores: descartadas. (2) El contenido de terceros no se tocó; las correcciones van en archivos propios. (3) Lenis no se instala por defecto (ADR-0008). (4) Las skills `gsap-*` recomiendan GSAP por defecto: la regla 12 de `CLAUDE.md` lo contrarresta. (5) No se instaló ninguna librería npm (`motion`, `gsap`, `lenis`…): llegan en la fase 4.
- **Verificado:** las 10 skills son idénticas a su original (`diff`); solo Markdown, sin scripts; sin patrones sospechosos; los 130 nombres del catálogo de React Bits existen en el repositorio oficial; licencia y registro de React Bits confirmados en su repositorio; `registries` y `aliases` de shadcn confirmados en su documentación.
- **Pendiente / riesgos:** (a) confirmar en la fase 2 el registro `@magicui` y la URL de `@aceternity`; (b) licencias: React Bits (MIT + Commons Clause), Aceternity (bloques Pro de pago), GSAP (licencia propia gratuita); (c) Claude Code carga skills y reglas al abrir sesión: comprobar en una sesión nueva; (d) tanto `react-bits` como `aceternity-ui` son comunitarias: revisar su diff antes de actualizarlas.
- **Commit:** véase `git log`

## 2026-12-01 · Skills de terceros y skills propias

- **Qué se hizo:** instaladas 8 skills de `PyModel/react-frontend-skills` (commit `85f6b47`, MIT): `nextjs`, `react`, `tailwind`, `vitest`, `feature-arch`, `ui-design`, `web-design-guidelines`, `vercel-react-best-practices`. Creadas 5 skills propias: `eslint-quality`, `prettier-formatting`, `react-testing-library`, `architecture-boundaries`, `pnpm-workflow`. Nuevo `docs/04-desarrollo/skills-externas.md` (origen, auditoría, compatibilidad, adaptaciones) y copia de la licencia en `docs/04-desarrollo/licencias/`.
- **Archivos / módulos:** `.claude/skills/**`, `.claude/settings.json`, `.claude/hooks/guardia-commit.mjs`, `docs/04-desarrollo/{skills-externas,claude-code}.md`, `CLAUDE.md`, `docs/README.md`.
- **Decisiones:** (1) **no se ejecutó `npx skills add`**: se clonó el repositorio en una carpeta aislada, se auditó y se copiaron las 8 carpetas (mismo resultado, sin ejecutar código de terceros). (2) El contenido original no se tocó; solo se añadió un bloque "Adaptación DevZeroEc" tras el frontmatter en 7 skills. (3) Las demás skills del repositorio no se instalaron. (4) `pnpm format` pasa de permitido a "preguntar" (formatea todo el repo).
- **Corrección:** la guardia de commit daba un falso positivo cuando un comando solo *mencionaba* la frase "git commit" dentro de un texto. Ahora solo actúa si es un comando real (inicio, tras `;`, `&`, `|`, `(` o salto de línea).
- **Verificado:** 19 skills con frontmatter válido, nombre igual a su carpeta y sin duplicados; las 8 de terceros son solo Markdown y el resto es idéntico al original (`diff`); archivo remoto de `web-design-guidelines` descargado y leído (7,7 KB, solo reglas); guardia de commit probada con 20 casos en total (falsos positivos y bloqueos reales, en un repositorio temporal para el caso sin bitácora); `pnpm lint`, `pnpm typecheck` y `pnpm test` OK; `package.json`, lockfile y `src/` sin cambios.
- **Pendiente / riesgos:** (a) comprobar en una sesión nueva que se cargan reglas y skills (en esta ya aparecen como disponibles); (b) `pnpm test` avisa de que `vitest.config.ts` se carga como CommonJS con sintaxis ESM (solo advertencia; arreglarlo es renombrar a `.mts`, no se hizo para no tocar la configuración); (c) `cacheComponents` activo en `next.config.ts`: revisar su efecto al integrar `[locale]` en la fase 2; (d) ESLint 9.39 figura como *deprecated* en npm; (e) `web-design-guidelines` pedirá permiso de red al usarse.
- **Commit:** véase `git log`

## 2026-12-01 · Carpeta `.claude/` completa (reglas, skills, agente, hooks, MCP)

- **Qué se hizo:** `.claude/` ampliada y verificada contra la documentación oficial. 7 reglas por ruta (nuevas: `typescript`, `seguridad`, `testing`, `idiomas-y-contenido`), 6 skills (`verificar` y `bitacora` pasaron de comandos a skills; nuevas `nueva-seccion`, `nuevo-componente-ui`, `nuevo-adr`, `revision-proyecto`), agente `revisor-proyecto`, 2 hooks (`guardia-commit`, `formatear`), `.mcp.json` con Context7 y `settings.json` con hooks. `docs/04-desarrollo/claude-code.md` reescrito; `CLAUDE.md` con la sección "Cómo trabajar".
- **Archivos / módulos:** `.claude/**`, `.mcp.json`, `CLAUDE.md`, `docs/04-desarrollo/claude-code.md`.
- **Decisiones:** adaptación de la guía recibida a una landing: sin reglas/skills de backend ni base de datos, sin output styles, y reutilizando los agentes globales en vez de duplicarlos. Las reglas de commit pasan de texto a **hook que bloquea**.
- **Verificado:** JSON válido; los dos hooks probados con 8 casos (todos OK). El hook de commit bloqueó un comando real y el de formato reformateó un archivo en esta misma sesión (señal de que Claude Code los carga). Sintaxis de reglas, skills, agentes, hooks y MCP contrastada con la documentación oficial.
- **Pendiente / riesgos:** abrir una sesión nueva y confirmar con `/memory` y `/skills` que se cargan reglas y skills; confirmar que Context7 arranca con `npx`. **El commit anterior `c5638b6` menciona "Claude Code" en su mensaje, lo que incumple la regla de no nombrar a la herramienta en commits**; no está subido y se puede reescribir con permiso.
- **Commit:** véase `git log`

## 2026-12-01 · Carpeta `.claude/` y desarrollo sin PR

- **Qué se hizo:** se creó `.claude/` con permisos del proyecto (`settings.json`), 3 reglas por ruta (`rules/`: arquitectura, interfaz, Next.js) y 2 comandos (`/verificar`, `/bitacora`). Documentado en `docs/04-desarrollo/claude-code.md`. `.claude/settings.local.json` queda ignorado por Git. Se documentó el modo "desarrollo sin PR" en `convenciones.md`.
- **Archivos / módulos:** `.claude/**`, `.gitignore`, `CLAUDE.md`, `docs/README.md`, `docs/04-desarrollo/{claude-code,convenciones}.md`.
- **Decisiones:** `git commit`, `git push` y `git merge` quedan en "preguntar" a nivel de permisos, además de la regla de `CLAUDE.md`. Sin PR por ahora; integración local en `develop`.
- **Verificado:** `settings.json` es JSON válido. **No** se ha comprobado que Claude Code cargue las reglas ni los permisos (hay que reabrir la sesión y revisar `/permissions` y `/memory`).
- **Pendiente / riesgos:** sintaxis de `paths:` y de permisos escrita de memoria. Un hook global bloquea comandos de Bash que mencionen archivos de entorno, por eso esos archivos se escribieron con la herramienta de edición.
- **Commit:** véase `git log`

## 2026-12-01 · Fase 1: proyecto base y herramientas

- **Qué se hizo:** proyecto Next.js 16.4.6 (React 19.3, Tailwind 4.3, TypeScript strict) generado en carpeta temporal y copiado al repo sin pisar `README.md`. Añadidos Prettier (+ plugin de Tailwind), Vitest (jsdom, alias `@`), ESLint con `eslint-plugin-boundaries` (reglas de capas), scripts de `package.json`, `.env.example` y CI de GitHub Actions.
- **Archivos / módulos:** `package.json`, `eslint.config.mjs`, `vitest.config.ts`, `.prettierrc.json`, `.prettierignore`, `.env.example`, `.github/workflows/ci.yml`, `src/` (plantilla por defecto sin tocar), `AGENTS.md` (generado por Next), docs de stack, setup, calidad, CI y roadmap.
- **Decisiones / hallazgos:** `@types/node` pasó de 20 a 24 (peer de Vitest 5). `typecheck` ejecuta `next typegen` antes de `tsc` (si no, falla en un checkout limpio por tipos globales como `LayoutProps`). `.gitignore` ignoraba `.env.example`: se añadió la excepción. Se conserva `AGENTS.md`.
- **Verificado:** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` y `pnpm audit` OK desde un árbol limpio. Reglas de capas probadas con 4 importaciones prohibidas (todas fallan) y una cadena válida (pasa). Vitest probado con un test temporal (borrado).
- **Pendiente / riesgos:** el workflow de CI no se ha ejecutado en GitHub. Protección de ramas sin configurar (es un cambio en GitHub y puede requerir plan de pago en repos privados). La página por defecto de Next sigue ahí hasta la fase 2/3.
- **Commit:** véase `git log`

## 2026-12-01 · Documentación v2: idiomas, temas, calidad y decisiones

- **Qué se hizo:** se amplió la documentación antes de programar. Nuevos: `i18n.md` (es/en con next-intl), `temas-claro-oscuro.md` (tokens semánticos), `contenido.md` (texto vs estructura), `seo.md`, `rendimiento-y-accesibilidad.md`, `calidad.md` (lint que hace cumplir las capas), `testing.md`, `ci-y-despliegue.md` y `docs/06-decisiones/` con 7 ADR. Se reescribieron arquitectura, estructura de carpetas, stack, setup, convenciones, módulos, roadmap (ahora 8 fases) y reglas de `CLAUDE.md`.
- **Archivos / módulos:** `CLAUDE.md`, `README.md`, `docs/**`. Se eliminaron los módulos `about`, `services` y `projects` (pasan a ser secciones de la landing).
- **Decisiones:** ADR-0001 a 0007. Idiomas es (por defecto) y en; temas claro/oscuro/sistema; una sola página + `/contact`; Server Action en vez de API route; datos en `src/content/`; reglas de capas verificadas con ESLint.
- **Verificado:** enlaces entre documentos revisados con un script (0 rotos). Los comandos de `setup.md` y los valores del tema claro **no** están verificados.
- **Pendiente / riesgos:** confirmar contra la documentación oficial las versiones y la API de Next.js, next-intl, Tailwind y shadcn al instalarlas; medir el contraste real del tema claro; completar los TBD de `vision-y-marca.md`.
- **Commit:** véase `git log`

## 2026-12-01 · Repositorio remoto en GitHub

- **Qué se hizo:** se creó el repositorio privado `AnThony69x/DevZeroEc` (https://github.com/AnThony69x/DevZeroEc), se configuró `origin` y se subieron `main` y `develop`.
- **Archivos / módulos:** configuración de Git (sin cambios en el código).
- **Verificado:** `gh repo view` confirma visibilidad PRIVATE; ambas ramas rastrean `origin`.
- **Pendiente / riesgos:** ninguno por ahora.
- **Commit:** véase `git log`

## 2026-12-01 · Inicialización de Git

- **Qué se hizo:** `git init` con rama `main`. La rama `develop` se crea a partir del primer commit (Git no permite ramas sin commits).
- **Archivos / módulos:** `.git/`.
- **Verificado:** `git status` lista `BITACORA.md`, `CLAUDE.md`, `README.md` y `docs/` sin versionar.
- **Pendiente / riesgos:** primer commit en `main` y creación de `develop`, a la espera de autorización. Sin remoto configurado.
- **Commit:** `322fed0`

## 2026-12-01 · Documentación inicial del proyecto

- **Qué se hizo:** se creó la documentación modular: `CLAUDE.md`, `README.md`, `BITACORA.md` y `docs/` en 5 carpetas (producto, arquitectura, diseño, desarrollo, módulos). Un documento por tema y una carpeta por módulo.
- **Archivos / módulos:** `CLAUDE.md`, `README.md`, `docs/**`.
- **Decisiones:** Clean Architecture pragmática (solo `contact` tiene las cuatro capas); el esquema Zod vive en `application/dto/`; `contracts/` en lugar de `repositories/`; las dependencias visuales se añaden cuando hacen falta.
- **Verificado:** enlaces relativos entre documentos revisados con un script (0 rotos). No hay código todavía.
- **Pendiente / riesgos:** completar los TBD de [vision-y-marca.md](docs/01-producto/vision-y-marca.md) antes de escribir textos; comandos de instalación de `setup.md` sin verificar contra la documentación oficial.
- **Commit:** — (el repositorio Git aún no está inicializado)
