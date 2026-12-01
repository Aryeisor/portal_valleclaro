# Evidencias por código de ítem (E4)

Esta carpeta reúne las evidencias del examen «Lista de Chequeo de Aplicabilidad y Documentación», organizadas por el código de cada ítem de la lista (A1 … E5). Cada ítem tiene su propia subcarpeta: `evidencias/<CÓDIGO>/`.

> **Regla del examen:** una afirmación sin evidencia verificable vale 0. Si un ítem no tiene archivos en su carpeta, se considera sin evidencia.

## 1. Convención de nombres

```
<CÓDIGO>_<descripción>_<antes|despues>.<ext>
```

- `<CÓDIGO>`: el código del ítem, igual al nombre de la carpeta (`C1`, `C5`, `B7`…).
- `<descripción>`: corta, en minúsculas, sin tildes ni espacios (se separan las palabras con `_`).
- `<antes|despues>`: la versión del portal que se probó. Si la evidencia no corresponde a una versión (por ejemplo, una plantilla), se omite.
- `<ext>`: `.png`, `.jpg`, `.mp4`, `.json`, `.html`, `.md` o `.csv`.

Ejemplos: `C1_lighthouse_antes_index.json`, `C1_wave_despues_pqrs.png`, `C3_teclado_antes.mp4`, `C5_cca_par1.png`, `C4_nvda_pqrs_despues.mp4`.

## 2. Cada evidencia debe mostrar URL y fecha

1. **URL probada.** Las auditorías se hacen sobre la URL pública de GitHub Pages, no sobre `localhost`, para que cualquiera pueda repetirlas:
   - `https://aryeisor.github.io/portal_valleclaro/antes/<vista>.html`
   - `https://aryeisor.github.io/portal_valleclaro/despues/<vista>.html`
2. **Fecha** en formato ISO (`2026-12-01`), visible en la captura, dentro del reporte o anotada en la tabla del documento que la cita.
3. **Capturas con la barra de direcciones visible**, para que se vea la URL.
4. **Versión probada:** el hash del commit congelado de `despues/` se anota en el documento del ítem.

Si alguna evidencia se tomó sin red hacia la URL pública (servidor local), se marca en el documento como «no reproducible por terceros».

## 3. Qué va en cada carpeta

| Código | Ítem | Tipo de evidencia esperada |
|---|---|---|
| A1 | Usable vs. accesible | Capturas del submenú con mouse y con teclado |
| A2 | Barreras de la app inicial | La tabla está en `documentacion/redaccion/A2_barreras.md`; aquí, capturas de apoyo si se toman |
| A3 | Usabilidad (Dani) | Capturas de la evaluación heurística |
| A4 | Principios POUR | La tabla está en `documentacion/redaccion/A4_pour.md`; aquí, capturas de apoyo si se toman |
| A5 | Declaración de accesibilidad | Captura de `despues/accesibilidad.html` |
| B1, B2 | Personas, empatía y escenarios (Dani) | Imágenes de las fichas o mapas si se exportan |
| B3, B4 | Decisiones de diseño (Dani) | Capturas de las vistas del prototipo |
| B5 | Baja visión | Capturas con zoom del navegador al 200 % y con 320 px de ancho |
| B6 | Auditiva | Captura del video con subtítulos y de la transcripción |
| B7 | Motora y cognitiva | Grabación corta solo con teclado y captura de los mensajes de error |
| B8 | Personalización | Capturas del texto ampliado y del alto contraste |
| C1 | Herramientas automáticas | Reportes exportados `.json` / `.html` de Lighthouse y axe, y capturas de WAVE, antes y después |
| C2 | Automatizado vs. manual | Capturas o grabaciones de los problemas que solo se hallaron a mano |
| C3 | Teclado y foco | Grabaciones `.mp4` solo con teclado (antes y después) y el registro del script (`.json` o `.csv`) |
| C4 | Lector de pantalla | Grabaciones `.mp4` con NVDA y transcripción del Visor de voz en `.md` |
| C5 | Contraste | Capturas de Colour Contrast Analyser `C5_cca_par1.png` … `C5_cca_par4.png` |
| C6 | Pruebas con usuarios (Dani) | Plantillas en blanco y resultados anónimos (P1–P3). **Nunca** consentimientos firmados, nombres reales ni grabaciones de personas |
| C7 | Trazabilidad | La matriz está en `documentacion/redaccion/C7_matriz_trazabilidad.md` |
| C8 | Rediseño antes/después | Capturas comparativas de PQRS y del trámite |
| C9 | Conclusiones (Dani) | Material de apoyo si lo hay |
| E3 | Prototipo | Captura PNG de la presentación del prototipo de Figma |
| E5 | Declaración | Captura de la declaración publicada |

Las capturas que ya existen en `capturas/` (A1, B5, B6, C8) se moverán aquí en la parte 2 de E4, junto con el índice `evidencias/INDEX.md`.

## 4. Lo que nunca va en esta carpeta

- Archivos temporales de Word u Office (`~$...`).
- Consentimientos firmados, nombres reales o grabaciones de participantes (el repositorio es público; Ley 1581 de 2012).
- Resultados, mediciones o transcripciones inventadas. Lo que falte se deja como `[completar]`.

## 5. Nota sobre las carpetas vacías

Git no guarda carpetas vacías. Por eso cada carpeta tiene un archivo vacío llamado `.gitkeep` (sin extensión). Se puede borrar cuando la carpeta ya tenga evidencias.
