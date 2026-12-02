# Documentación de DevZeroEc

Cada carpeta agrupa un área. Lee primero [`../CLAUDE.md`](../CLAUDE.md) (reglas obligatorias). El registro de avances está en [`../BITACORA.md`](../BITACORA.md).

```
docs/
├── 01-producto/        qué construimos y para quién
│   ├── vision-y-marca.md
│   ├── contenido-provisional.md
│   └── roadmap.md
├── 02-arquitectura/    cómo está organizado el código
│   ├── capas.md
│   ├── modularidad.md
│   ├── estructura-de-carpetas.md
│   ├── stack.md
│   ├── i18n.md
│   ├── contenido.md
│   ├── seo.md
│   └── cache-components.md
├── 03-diseno/          cómo se ve
│   ├── design-system.md
│   ├── componentes-de-terceros.md
│   ├── catalogo-de-efectos.md
│   ├── temas-claro-oscuro.md
│   ├── componentes-y-efectos.md
│   └── rendimiento-y-accesibilidad.md
├── 04-desarrollo/      cómo trabajamos
│   ├── convenciones.md
│   ├── calidad.md
│   ├── testing.md
│   ├── ci-y-despliegue.md
│   ├── claude-code.md
│   ├── skills-externas.md
│   ├── licencias/
│   └── setup.md
├── 05-modulos/         un documento por módulo de src/modules/
│   ├── README.md
│   ├── home/README.md
│   └── contact/README.md
└── 06-decisiones/      ADR: por qué se decidió cada cosa
    ├── README.md
    └── 0001 … 0015
```

Regla: un documento por tema. Si un tema nuevo no encaja en ninguna carpeta, se crea una carpeta nueva numerada y se añade aquí y en `CLAUDE.md`.
