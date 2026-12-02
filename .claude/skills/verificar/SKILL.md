---
name: verificar
disable-model-invocation: true
description: Ejecuta las comprobaciones del proyecto y resume el resultado
---

Ejecuta, en este orden y sin saltarte ninguna: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

Si una falla, lee el error, diagnostica la causa y corrígela antes de continuar; no desactives reglas de lint para pasar. Al final resume qué pasó en cada comprobación y qué cambiaste. No declares éxito sin haberlas ejecutado.
