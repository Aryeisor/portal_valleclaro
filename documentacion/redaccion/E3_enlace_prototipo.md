# E3: enlace al prototipo navegable



**Ítem del examen:** E3, prototipo navegable con enlace de acceso. También es evidencia visual de B3 y B4 (ver `E3_especificacion_prototipo.md`, sección 5).

## Enlace

- **Prototipo (archivo de Figma):** https://www.figma.com/design/bsQSaTSPXJAideoj6f6lCG/E3-Prototipo-navegable-%E2%80%93-Portal-Valleclaro--despu%C3%A9s-?node-id=6-449&t=72nasL2GSx2FV8rf-1
- **Página del archivo:** «Prototipo E3». La página «Recursos (imágenes del repo)» guarda las imágenes SVG de `despues/img/` como componentes.
- **Enlace de presentación (modo Present):** `[completar: en Figma, botón Present → Share prototype → copiar enlace]`
- **Permiso de compartir:** `[completar: «Cualquiera con el enlace» → «Puede ver»]`
- **Probado en ventana de incógnito el:** `[completar fecha]` por `[completar]`
- **Captura de la vista de presentación:** `evidencias/E3/E3_prototipo_presentacion_despues.png` `[completar: tomarla]`

## Frames

Los nombres son exactamente los de la especificación, para que B3 y B4 los puedan citar.

| Frame | Página de `despues/` | Qué muestra |
|---|---|---|
| V01_Inicio | `index.html` | Página de inicio |
| V02_Noticias | `noticias.html` | 6 noticias con categoría en texto |
| V03_Tramites | `tramites.html` | Catálogo de trámites con buscador |
| V04_Certificado | `tramite-certificado-residencia.html` | Trámite por secciones, costo y tiempo |
| V05_PQRS | `pqrs.html` | Formulario vacío |
| V05b_PQRS_Diligenciado | `pqrs.html` | Variante del formulario con los datos ficticios de prueba y el correo mal escrito `ana.prueba@correo` (para el flujo 3) |
| V06_PQRS_Error | `pqrs.html` | Resumen «Revisa 1 campo antes de enviar», campo correo en error, datos conservados |
| V07_PQRS_Confirmacion | `pqrs.html` | «Tu solicitud fue radicada», radicado de ejemplo `VC-2026-000001` (ficticio) |
| V08_FAQ | `faq.html` | Acordeón con «¿Cuánto tarda la respuesta?» abierta |
| V09_Descargas | `descargas.html` | Tabla de documentos |
| V10_Declaracion | `accesibilidad.html` | Declaración de accesibilidad |
| S01_Menu_Abierto | `index.html` | Submenú de Trámites abierto con el foco en «Paz y salvo predial» |
| S02_Foco_Visible | `pqrs.html` | Foco en «Correo electrónico», ya corregido a `ana.prueba@correo.com` |
| S03_Aviso_Sesion | `pqrs.html?demo=1` | Diálogo «Tu sesión está por terminar» |
| S04_Alto_Contraste | `index.html` | Modo alto contraste activado |
| S05_Texto_Ampliado | `tramite-certificado-residencia.html` | Texto al 150 % (de 16 a 24 px) |
| S06_Movil_360 | `index.html` | Vista a 360 px de ancho, una columna |

Debajo de cada frame hay una tarjeta «Anotaciones · <frame>» con contraste, orden de foco, texto alternativo, etiquetas, tamaño de objetivo y los códigos E## de la especificación (sección 4). A la izquierda de V01 hay una nota «Léeme · Prototipo E3».

## Flujos (modo Present)

| Flujo | Empieza en | Recorrido |
|---|---|---|
| Flujo 1 · Inicio → PQRS → Confirmación | V01_Inicio | V01 (tarjeta «Radicar una PQRS» o menú «PQRS») → V05 → «Enviar solicitud» → V07 → «Volver al inicio» / «Radicar otra solicitud» |
| Flujo 2 · Inicio → Trámites → Certificado | S01_Menu_Abierto | V01 «Trámites» → S01 → «Certificado de residencia» → V04, o «Ver todos los trámites» → V03 → «Ver requisitos…» → V04 → migas «Trámites» / «Volver al catálogo» → V03; miga «Inicio» → V01 |
| Flujo 3 · PQRS con error → corrección → confirmación | V05b_PQRS_Diligenciado | V05b «Enviar solicitud» → V06 → enlace del resumen → S02 → «Enviar solicitud» → V07 |

- El flujo 2 empieza en S01 y no en V01 porque Figma no permite dos puntos de inicio en el mismo frame. Desde V01 también se llega con el botón «Trámites».
- **Navegación general:** el menú principal, el logo, las migas y los enlaces del pie llevan a su frame en todos los frames de página.
- **Otros estados:** «Alto contraste» va de V01 a S04 y de vuelta. «Aumentar texto» va de V04 a S05, y «Restablecer texto» vuelve a V04.
- **Aviso de sesión:** en V05, el aviso «Tienes 20 minutos…» lleva a S03. Es una simulación anotada como tal. «Necesito más tiempo» vuelve a V05.
- Son 249 hotspots en total: rectángulos transparentes con el nombre «hotspot → destino».

## Cómo se hizo

- **Fuente:** el HTML y el CSS de `despues/` del commit `e464605` (último de `main` al 30 de noviembre de 2026). Hash del commit «despues/ congelado»: `[completar]`. Si cambia algo después de ese commit, hay que revisar los frames.
- **Captura:** cada página y estado se abrió en Chromium a 1440 px (360 px en S06). Los estados se produjeron con las interacciones reales: teclado para el menú y el formulario, el botón de alto contraste, «Aumentar texto» y `?demo=1`. De la página se tomaron posiciones, textos, colores y tamaños, y con eso se dibujaron capas editables en Figma (texto y rectángulos). No son imágenes de pantalla pegadas.
- **Fuente tipográfica:** Roboto, que está en la pila `system-ui` del CSS. Por eso algunos textos ocupan un poco menos ancho que en el navegador.
- **Imágenes:** los SVG de `despues/img/` (logo, banner, noticias, póster del video) se convirtieron en componentes y se usan como instancias.

## Limitaciones conocidas del prototipo

- El video muestra solo el póster, sin los controles del reproductor.
- El campo «Archivo adjunto» es una aproximación («Elegir archivo / No se eligió ningún archivo»).
- En S02 solo se dibujó el contorno amarillo de 3 px del foco. La sombra oscura de 6 px no se reprodujo.
- Las capas son planas (rectángulos y texto). Solo las imágenes son componentes; el encabezado, el menú y el pie no se convirtieron en componentes de Figma.
- **Hallazgo en S04 (alto contraste), para que Miguel lo revise:** en el sitio real, los enlaces y los títulos quedan en blanco y no en amarillo `#FFEB3B` como dice el comentario de `css/base.css`. La causa es que la regla `html.alto-contraste *:not(img):not(svg):not(svg *)` tiene más especificidad que `html.alto-contraste a, … h1 …`. El contraste sigue siendo 21:1, así que no es una falla de contraste, pero no coincide con lo que dice el CSS ni la especificación. El prototipo muestra lo que de verdad se ve.
- Los contrastes de las anotaciones son los que declaran el CSS y `documentacion/calculo-contraste.md`. Comprobación con plugin de contraste en Figma: `[completar: plugin y fecha]`.

## Datos

- Todos los datos personales son **ficticios**: Ana Prueba, documento 1000000001, `ana.prueba@correo.com` y el radicado `VC-2026-000001`. No hay nombres reales de participantes.

## Uso de inteligencia artificial

Los frames, los hotspots, las anotaciones y este borrador se generaron con Claude (Anthropic), a partir del código de `despues/` y de `E3_especificacion_prototipo.md`. La revisión del equipo está pendiente: `[completar: quién revisó y fecha]`.

## Pasos manuales pendientes (Dani)

1. **Dar acceso:** el archivo está en los borradores de Figma de la cuenta de Miguel. Desde ahí, mover el archivo a un proyecto del equipo si hace falta.
2. **Compartir:** botón **Share** → «Cualquiera con el enlace» → **«Puede ver»**. Esto no se pudo configurar desde la herramienta.
3. **Probar los flujos:** abrir **Present**, elegir cada flujo en el panel de flujos y recorrerlo con clics.
4. **Probar el enlace en incógnito:** abrir el enlace de presentación en una ventana de incógnito, sin iniciar sesión. Anotar la fecha arriba.
5. **Guardar la captura:** tomar la captura de la vista de presentación y guardarla como `evidencias/E3/E3_prototipo_presentacion_despues.png`.
6. **Contraste:** revisar los contrastes con un plugin y completar el campo de arriba.
7. **Commit:** hacer el commit a mano desde tu propia cuenta, con este archivo y la captura.
