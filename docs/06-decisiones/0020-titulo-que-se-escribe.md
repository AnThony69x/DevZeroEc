# ADR-0020: la segunda línea del título se escribe y se borra

- **Estado:** aceptada (excepción a «el `<h1>` no se anima»)
- **Fecha:** 2026-12-02

## Decisión

A petición del usuario, `TypedTitle` rota cuatro frases en el Hero. Condiciones: el servidor pinta el título completo (LCP); el nombre accesible no cambia; se puede pausar (WCAG 2.2.2) con un botón que, a petición del usuario, no se ve y solo aparece al enfocarlo con el teclado (con ratón o dedo no hay pausa); con movimiento reducido queda fijo; el alto se reserva para no mover nada; temporizadores propios, sin librería.
