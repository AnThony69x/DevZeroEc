---
name: revision-proyecto
description: Revisa los cambios actuales contra las reglas del proyecto (capas, idiomas, temas, accesibilidad, seguridad, rendimiento). Úsala antes de proponer un commit o al terminar una tarea.
allowed-tools: Bash(git status *) Bash(git diff *) Bash(git log *)
---

Revisa el trabajo pendiente (`git status` y `git diff`, incluyendo lo staged) con esta lista. Solo informa; no modifiques archivos.

1. **Capas:** ¿`domain` sin librerías externas? ¿`presentation` sin importar `infrastructure`? ¿módulos sin importarse entre sí? ¿carpetas de capa vacías?
2. **Idiomas:** ¿texto visible fijo en el código? ¿`es.json` y `en.json` con las mismas claves? ¿errores como códigos?
3. **Temas:** ¿colores sueltos (hex, `bg-black`, `text-white`…) en vez de tokens? ¿probado en claro y oscuro?
4. **Accesibilidad:** semántica, teclado, foco visible, `alt`, un solo `<h1>`, `prefers-reduced-motion`.
5. **Seguridad:** secretos fuera del cliente, validación en servidor, nada de `dangerouslySetInnerHTML` sin control.
6. **Rendimiento:** `'use client'` innecesario, efectos pesados sin carga diferida, imágenes sin `next/image`.
7. **Documentación:** ¿cambió una decisión sin ADR? ¿falta la entrada de la bitácora? ¿dependencia nueva sin anotar en `stack.md`?
8. **Pruebas:** ¿lógica nueva sin prueba? ¿ejecutaste `/verificar`?

Entrega los hallazgos ordenados por gravedad (bloqueante, importante, menor), con archivo y línea, y di explícitamente qué **no** pudiste comprobar.
