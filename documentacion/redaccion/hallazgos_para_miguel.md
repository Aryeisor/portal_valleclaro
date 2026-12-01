# Hallazgos para Miguel

Fallos encontrados en el código o en la documentación del portal durante las auditorías de Cristhian y Dani. **Dani y Cristhian no modifican `antes/` ni `despues/`:** aquí se anota qué falla, dónde y con qué criterio, y Miguel decide la corrección.

- **Ventana de arreglos:** hasta el martes 2026-12-01 a las 18:00.
- Después de cada arreglo, Miguel avisa el nuevo hash y se repiten las auditorías afectadas (C1, C3).
- **Severidad:** Crítica (impide completar una tarea), Alta (la dificulta gravemente), Media, Baja.
- **Estado:** Pendiente / En corrección / Corregido (hash) / Descartado (motivo).

| Fecha | Hallazgo | Archivo / elemento | Criterio WCAG | Severidad | Estado |
|---|---|---|---|---|---|
| 2026-11-30 | En el modo «Alto contraste», los enlaces y los títulos se ven blancos en lugar del amarillo `#FFEB3B` que documenta el diseño. La regla `html.alto-contraste *:not(img):not(svg):not(svg *)` (más específica) le gana a `html.alto-contraste a, … h2 …`, aunque las dos usan `!important`. El texto sigue en 21:1 y los enlaces siguen subrayados, así que no incumple un criterio; es una diferencia entre lo documentado y lo que se ve. Comprobado de nuevo el 2026-12-01 leyendo el estilo calculado en una copia local del repositorio (commit `41e0e74`). | `despues/css/base.css`, líneas 144–162 | Ninguno incumplido (relacionado: 1.4.1 y 1.4.3, que se cumplen) | Baja | Corregido el 2026-12-01 en documentación (`calculo-contraste.md`, `B8_demo_personalizacion.md`) y en el comentario del CSS (línea 143); el comportamiento no cambió. Pendiente de commit |
| 2026-12-01 | La ficha E18 de `cambios-antes-despues.md` dice que en `despues/` la sesión dura 2 minutos con aviso 1 minuto antes, pero el código actual (cambio de B7) dura 20 minutos y solo dura 2 minutos con `?demo=1`. La documentación quedó desactualizada; el código está bien. | `documentacion/cambios-antes-despues.md` (ficha E18) frente a `despues/js/pqrs.js`, línea 10 | 2.2.1 (se cumple) | Baja | Corregido el 2026-12-01 en la ficha E18 de `cambios-antes-despues.md` y en `E5_declaracion_accesibilidad.md` (que también decía 2 minutos). Pendiente de commit |
|  |  |  |  |  |  |

<!-- Agregar una fila por hallazgo. No borrar filas: si se descarta, poner el motivo en Estado. -->
