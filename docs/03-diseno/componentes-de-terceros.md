# Componentes de terceros copiados al proyecto

React Bits, Magic UI, Aceternity UI y similares entregan **código fuente** que pasa a ser nuestro. Este registro permite saber de dónde vino cada pieza, bajo qué licencia y si hay que revisarla al actualizar. Reglas: [`.claude/rules/animaciones-y-efectos.md`](../../.claude/rules/animaciones-y-efectos.md) y [ADR-0008](../06-decisiones/0008-fuentes-visuales-y-motores.md).

Antes de añadir una fila: leer el código instalado, adaptarlo (tokens, i18n, `motion/react`, tema claro, movimiento reducido) y anotar las dependencias nuevas en [stack.md](../02-arquitectura/stack.md).

| Fecha | Componente | Origen y comando | Licencia | Dónde está | Adaptaciones | Dependencias nuevas |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

## Licencias a tener presentes

| Fuente | Licencia | Nota |
| --- | --- | --- |
| React Bits | MIT + Commons Clause | Uso permitido dentro de una aplicación, sitio o producto; no se revenden los componentes sueltos |
| Magic UI | MIT | — |
| Aceternity UI | Componentes gratuitos; bloques **Pro** de pago | No copiar bloques Pro sin licencia |
| GSAP | Licencia propia gratuita | Revisar términos en gsap.com antes de producción |
