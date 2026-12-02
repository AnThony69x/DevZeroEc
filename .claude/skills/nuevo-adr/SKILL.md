---
name: nuevo-adr
description: Registra una decisión de arquitectura, stack o proceso como ADR en docs/06-decisiones. Úsala cuando se tome o se cambie una decisión importante.
argument-hint: título de la decisión
---

Registrar la decisión: $ARGUMENTS

1. Lee `docs/06-decisiones/README.md` (plantilla e índice) y mira el último número usado.
2. Crea `docs/06-decisiones/NNNN-titulo-en-kebab-case.md` con el siguiente número, siguiendo la plantilla: estado, fecha (hoy), contexto, decisión, alternativas descartadas y consecuencias. Breve: 5–15 líneas.
3. Añade la fila al índice del README de esa carpeta.
4. Si **reemplaza** una decisión anterior, no borres la antigua: marca su estado como `Reemplazada por ADR-NNNN`.
5. Actualiza los documentos afectados (`capas.md`, `stack.md`, etc.) en el mismo cambio, y anótalo en `/bitacora`.

No edites el contenido de un ADR ya aceptado salvo para marcarlo como reemplazado.
