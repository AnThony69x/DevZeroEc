# ADR-0018: logos de tecnologías con Devicon

- **Estado:** aceptada
- **Fecha:** 2026-12-02

## Contexto

La sección Tecnologías pasa de una lista de nombres a una cuadrícula bento con el logo a color de cada una. Sustituye la decisión anterior de usar solo etiquetas de texto.

## Decisión

- SVG de [Devicon](https://github.com/devicons/devicon) 2.18.0 (MIT, licencia en `public/tech/LICENSE`) copiados a `public/tech/`; solo los usados. Sin dependencia, CDN ni fuente de iconos.
- Los logos no se redibujan ni se recolorean. En tema oscuro llevan detrás una placa clara.
- **Excepción a «iconos solo lucide-react»:** los logos de marcas de terceros. La interfaz sigue usando lucide.
- **AWS y OpenAI sin logo**, con icono genérico y el nombre en texto: sus normas exigen permiso escrito ([AWS](https://aws.amazon.com/trademark-guidelines/), trademarks@amazon.com; [OpenAI](https://openai.com/brand/), partnercomms@openai.com). Revisadas el 2026-12-02.

## Consecuencias

La licencia MIT cubre los archivos, no las marcas: cada logo sigue siendo de su dueño y solo se usa para nombrar la tecnología, sin sugerir patrocinio ni alianza. Con permiso escrito se puede añadir el logo de AWS u OpenAI en `TECHNOLOGY_LOGOS`.
