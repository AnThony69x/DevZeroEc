# ADR-0003 · Idiomas es/en con next-intl

- **Estado:** Aceptada
- **Fecha:** 2026-12-01

## Contexto
La marca usa un lema en inglés y el público puede ser hispanohablante o internacional. Añadir idiomas después obliga a reestructurar rutas y a extraer todos los textos.

## Decisión
Soporte `es` (por defecto) y `en` desde el inicio, con `next-intl`, rutas `/[locale]/…` con prefijo siempre visible, mensajes en `messages/{es,en}.json`. Cero texto fijo en el código.

## Alternativas descartadas
- **Solo español ahora:** más barato hoy, mucho más caro después.
- **Traducción en cliente / sin prefijo en la URL:** peor SEO.

## Consecuencias
- Cada texto nuevo se escribe dos veces.
- CI verifica que ambos idiomas tengan las mismas claves.
- Errores de dominio como códigos, no mensajes.
- Verificar la API vigente de `next-intl` al instalar.
