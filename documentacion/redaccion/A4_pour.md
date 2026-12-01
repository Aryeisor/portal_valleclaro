# A4: el portal y los cuatro principios POUR

**Ítem A4:** relacionar la app con los 4 principios POUR (Perceptible, Operable, Comprensible, Robusto), con un ejemplo concreto por principio, y declarar el nivel de conformidad objetivo.
**Fuentes:** el código de `despues/` y de `antes/`, y [`documentacion/cambios-antes-despues.md`](../cambios-antes-despues.md). Cada línea citada se verificó en el repositorio en el commit `41e0e74` (`despues/` sin cambios desde `d6e7de0`). Hash congelado confirmado por Miguel: `[completar]`.

## 1. Nivel de conformidad objetivo

El Portal de la Alcaldía de Valleclaro tiene como objetivo **WCAG 2.1 nivel AA**.

**Justificación:** la Resolución 1519 de 2020 del Ministerio TIC fija los lineamientos de accesibilidad web para los sujetos obligados de la Ley 1712 de 2014 (Transparencia y acceso a la información pública), entre ellos las entidades territoriales como una alcaldía, y toma como referencia las WCAG 2.1 en nivel AA. La propia declaración del portal lo dice así en [`despues/accesibilidad.html`](../../despues/accesibilidad.html), línea 96.

**No se declara AAA.** Algunos elementos superan AAA (por ejemplo, el texto general tiene 17.40:1, por encima de 7:1), pero no se revisaron todos los criterios AAA, y algunos, como 1.4.6 en el amarillo del banner (4.40:1), no se cumplen. Las migas de pan (2.4.8, AAA) se agregaron como buena práctica, no para declarar ese nivel.

## 2. Tabla POUR

| Principio | Ejemplo concreto en la app (página, archivo y línea) | Criterio WCAG y nivel | Antes vs. después |
|---|---|---|---|
| **Perceptible** | **Texto alternativo en las imágenes de noticias.** En Inicio, la imagen de la noticia del predial: `despues/index.html`, línea 140: `<img src="img/noticia-1.svg" alt="Ilustración de un recibo del impuesto predial con el símbolo de porcentaje" …>` | 1.1.1 Contenido no textual (A) | **Antes** (`antes/index.html`, línea 112): `<img src="img/noticia-1.svg" width="600" height="400">`, sin `alt` (E10). **Después:** `alt` descriptivo; las imágenes decorativas, como el escudo y el banner, llevan `alt=""`. |
| **Perceptible** (segundo ejemplo) | **Contraste del texto general.** En todas las páginas: `despues/css/base.css`, línea 15 (`--color-texto: #1A1A1A;`) aplicada al `body` en la línea 61 | 1.4.3 Contraste mínimo (AA) | **Antes** (`antes/css/estilos.css`, línea 20): `color: #AAAAAA;` = 2.32:1 (E04). **Después:** 17.40:1. Cálculo en [`C5_anexo_contraste.md`](C5_anexo_contraste.md), par 1. |
| **Operable** | **Submenú de Trámites que se abre con teclado.** En el menú de todas las páginas: `despues/index.html`, línea 57: `<button type="button" class="menu-boton" aria-expanded="false" aria-controls="submenu-tramites">Trámites</button>`; y `despues/js/menu.js`, líneas 53–57: Escape cierra el submenú y devuelve el foco al botón | 2.1.1 Teclado (A) | **Antes** (`antes/index.html`, líneas 37–38, y `antes/css/estilos.css`, línea 54): un `<li class="menu-desplegable">` que solo se abre con `:hover` (E06). **Después:** botón que se abre con Enter, Espacio o clic, y se cierra con Escape. |
| **Operable** (segundo ejemplo) | **Foco visible.** En todas las páginas: `despues/css/base.css`, líneas 87–91: `:focus-visible { outline: 3px solid var(--color-foco); … box-shadow: 0 0 0 6px var(--color-foco-sombra); }` | 2.4.7 Foco visible (AA) | **Antes** (`antes/css/estilos.css`, línea 9): `*:focus { outline: none; }` (E05). **Después:** contorno amarillo de 3 px con sombra oscura de 6 px, visible sobre fondos claros y oscuros. |
| **Comprensible** | **Mensajes de error que dicen qué corregir.** En el formulario PQRS: `despues/js/pqrs.js`, línea 113: `return 'Escribe un correo válido, por ejemplo nombre@correo.com.';` y líneas 194–201: el mensaje se muestra junto al campo, que recibe `aria-invalid="true"` y `aria-describedby` hacia el error | 3.3.1 Identificación de errores (A); 3.3.3 Sugerencias ante errores (AA) | **Antes** (`antes/pqrs.html`, línea 63: `<div class="mensaje-error" id="mensaje-error">Formulario inválido</div>`; `antes/js/main.js`, líneas 89–91): un solo mensaje genérico y se borran los datos (E17). **Después:** un mensaje por campo con un ejemplo, y los datos se conservan. |
| **Comprensible** (segundo ejemplo) | **Idioma de la página declarado.** En todas las páginas: `despues/index.html`, línea 3: `<html lang="es">` | 3.1.1 Idioma de la página (A) | **Antes** (`antes/index.html`, línea 3): `<html>`, sin `lang` (E01). **Después:** `lang="es"`, así el lector de pantalla y la lectura en voz alta usan la pronunciación del español. |
| **Robusto** | **Acordeón de preguntas frecuentes con elementos nativos.** En Preguntas frecuentes: `despues/faq.html`, líneas 103–104: `<details class="acordeon-item">` `<summary>¿Cuánto tarda la respuesta?</summary>` | 4.1.2 Nombre, función, valor (A) | **Antes** (`antes/faq.html`, línea 67): `<div class="faq-pregunta" onclick="abrirPregunta(this)">` (E20), sin rol ni estado. **Después:** `details`/`summary` del navegador, que expone su función y su estado (contraído o expandido) a las tecnologías de apoyo sin ARIA adicional. |
| **Robusto** (segundo ejemplo) | **Confirmación del PQRS como mensaje de estado.** `despues/pqrs.html`, línea 303: `<div class="confirmacion" id="confirmacion" role="status"></div>` | 4.1.3 Mensajes de estado (AA) | **Antes** (`antes/js/main.js`, líneas 94–96): el formulario se vacía sin confirmación (E19). **Después:** «Tu solicitud fue radicada», con número de radicado y plazo, en una región `role="status"` que el lector de pantalla anuncia. |

## 3. Cómo cada ejemplo evita una barrera

- **Perceptible:** el `alt` convierte la imagen en texto que el lector de pantalla puede leer, y el contraste de 17.40:1 deja leer el texto a quien tiene baja visión. Así, la información no depende de un solo sentido ni de una visión perfecta.
- **Operable:** el submenú hecho con `<button>` y el foco visible permiten que quien no usa mouse llegue a todos los trámites y sepa en todo momento dónde está. El portal se puede manejar completo con teclado.
- **Comprensible:** el mensaje «Escribe un correo válido, por ejemplo nombre@correo.com.» dice exactamente qué falló y cómo corregirlo, y `lang="es"` hace que el contenido se pronuncie bien. La persona entiende qué pasa y qué debe hacer.
- **Robusto:** al usar `details`/`summary` y `role="status"`, el navegador comunica la función y el estado de cada elemento a cualquier tecnología de apoyo actual o futura, sin depender de scripts propios que solo funcionan con el mouse.

## 4. Relación con las barreras de A2

| Principio | Barreras de [`A2_barreras.md`](A2_barreras.md) que atiende |
|---|---|
| Perceptible | E10, E04 (y también E08, E12, E15, E16, E22) |
| Operable | E06, E05 (y también E03, E20, E18) |
| Comprensible | E17, E01 (y también E13, E09, E14) |
| Robusto | E20, E19 (y también E15, con `label` y nombre accesible) |

---

*Se usó Claude como apoyo para armar esta tabla; cada fragmento de código y cada número de línea se verificaron contra el repositorio. La responsabilidad del contenido es del equipo.*
