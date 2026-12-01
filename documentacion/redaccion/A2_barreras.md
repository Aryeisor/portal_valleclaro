# A2: barreras de accesibilidad de la app inicial (`antes/`)

**Ítem A2:** mínimo 6 barreras de la app inicial, clasificadas por tipo (sensorial, motora, cognitiva), con el elemento afectado y el impacto en el usuario.
**Fuente:** los 22 errores reales de `antes/` documentados en [`documentacion/cambios-antes-despues.md`](../cambios-antes-despues.md) (E01–E22). Cada barrera de esta tabla está marcada en el código con su comentario `E##:`, y se citan el archivo y la línea donde aparece. No se agregan barreras que no estén en el código.
**Personas de referencia:** [`B1_personas.md`](B1_personas.md): Rosalba Méndez (sensorial, baja visión), Hernán Quintero (motora, temblor en las manos, solo teclado) y Valentina Ríos (cognitiva, dislexia y atención).
**Versión revisada:** repositorio en el commit `41e0e74` (`antes/` no cambia desde su creación).

## 1. Tipos de barrera

| Tipo | A quién afecta |
|---|---|
| Sensorial-visual | Personas ciegas que usan lector de pantalla, personas con baja visión o con daltonismo |
| Sensorial-auditiva | Personas sordas o con hipoacusia |
| Motora | Personas que no pueden usar el mouse con precisión y navegan con teclado, switch o voz |
| Cognitiva | Personas con dislexia, dificultades de atención o memoria, o poca experiencia digital |

Algunas barreras afectan a más de un tipo; la tabla indica el tipo principal y, entre paréntesis, el secundario.

## 2. Tabla de barreras

| # | Código | Tipo | Elemento y página | Impacto en el usuario | Criterio WCAG y nivel |
|---|---|---|---|---|---|
| 1 | E04 | Sensorial-visual | Texto general `#AAAAAA` sobre blanco (2.32:1) y enlaces celestes `#4FC3F7` sin subrayar (2.00:1), en las 7 páginas. `antes/css/estilos.css`, líneas 20 y 29 | Una persona con baja visión, como Rosalba, no alcanza a leer el texto ni a ver los enlaces, aunque use gafas y amplíe la página. | 1.4.3 Contraste mínimo (AA) |
| 2 | E08 | Sensorial-visual | Ancho fijo de 1200 px en el `body` y el contenedor, en las 7 páginas. `antes/css/estilos.css`, líneas 22 y 26 | Quien amplía al 200 % o abre el portal en el celular debe desplazarse a lo ancho para leer cada línea y pierde el hilo del texto. | 1.4.10 Reajuste del contenido (AA) |
| 3 | E10 | Sensorial-visual | Logo, banners del carrusel y fotos de noticias sin `alt`; el nombre de la alcaldía y los mensajes del banner están dibujados dentro de la imagen. `antes/index.html`, líneas 23, 58–62, 111 | Una persona ciega no oye qué dicen el logo ni el banner; quien amplía ve el texto pixelado y no puede usar un traductor ni la lectura en voz alta. | 1.1.1 Contenido no textual (A); 1.4.5 Imágenes de texto (AA) |
| 4 | E12 | Sensorial-visual | Categoría de cada noticia indicada solo con el color de una franja y una leyenda de colores. `antes/noticias.html`, líneas 62 y 75 | Una persona con daltonismo, o que usa lector de pantalla, no puede saber si una noticia es de Impuestos, Salud u Obras. | 1.4.1 Uso del color (A) |
| 5 | E15 | Sensorial-visual (y cognitiva) | Campos del formulario PQRS sin `label`, solo con placeholder; casillas y botones de opción sin etiqueta asociada. `antes/pqrs.html`, líneas 71, 78, 95–112, 138 | El lector de pantalla puede no anunciar el nombre del campo; quien escribe despacio pierde la pista de qué iba en el cuadro porque el placeholder desaparece al escribir. | 1.3.1 (A); 3.3.2 Etiquetas o instrucciones (A); 4.1.2 Nombre, función, valor (A) |
| 6 | E16 | Sensorial-visual | Campos obligatorios del PQRS marcados solo con borde o texto rojo `#E53935`. `antes/css/estilos.css`, líneas 121 y 123; `antes/pqrs.html`, línea 85 | Quien no distingue el rojo, o no ve la pantalla, no sabe qué campos debe llenar y el envío falla sin entender por qué. | 1.4.1 Uso del color (A); 3.3.2 (A) |
| 7 | E22 | Sensorial-visual | Tabla de documentos armada con `div`, sin `table`, `caption` ni `th`. `antes/descargas.html`, línea 62 | Con lector de pantalla no se anuncia como tabla ni se puede recorrer por filas y columnas; cada celda se oye suelta, sin su encabezado. | 1.3.1 Información y relaciones (A) |
| 8 | E06 | Motora | Submenú de «Trámites» que solo se abre con `:hover` del mouse, en las 7 páginas. `antes/index.html`, línea 36; `antes/css/estilos.css`, línea 54 | Una persona que navega solo con teclado, como Hernán, no puede llegar a «Certificado de residencia» ni a «Paz y salvo predial» desde el menú; solo le queda entrar a la página de Trámites y buscarlos allí con muchas más pulsaciones. | 2.1.1 Teclado (A) |
| 9 | E05 | Motora (y visual) | `outline: none` para todos los elementos enfocados, en las 7 páginas. `antes/css/estilos.css`, líneas 9 y 12 | Al pulsar Tab no se ve dónde está el foco: quien usa teclado no sabe qué enlace o campo va a activar. | 2.4.7 Foco visible (AA) |
| 10 | E03 | Motora | No hay enlace «Saltar al contenido principal», en las 7 páginas. `antes/index.html`, línea 13 | En cada página hay que pulsar Tab por la barra superior, el logo y el menú antes de llegar al contenido; para alguien con temblor, cada pulsación cansa y aumenta el riesgo de error. | 2.4.1 Evitar bloques (A) |
| 11 | E20 | Motora (y visual) | Preguntas frecuentes hechas con `div onclick`. `antes/faq.html`, línea 66; `antes/js/main.js`, línea 28 | Con teclado las preguntas no reciben el foco ni se abren: la respuesta no se puede leer. El lector de pantalla no anuncia que se pueden desplegar. | 2.1.1 Teclado (A); 4.1.2 Nombre, función, valor (A) |
| 12 | E18 | Motora (y cognitiva) | La sesión del formulario PQRS se borra a los 2 minutos sin aviso ni opción de pedir más tiempo. `antes/js/main.js`, líneas 6 y 100 | Quien escribe con un dedo o lo interrumpen, como Hernán, o quien lee y relee, como Valentina, pierde todo lo escrito sin saber por qué. | 2.2.1 Tiempo ajustable (A) |
| 13 | E13 | Cognitiva | Todo el detalle del certificado de residencia en un solo párrafo justificado de unas 200 palabras, con el costo y el plazo escondidos en medio. `antes/tramite-certificado-residencia.html`, líneas 61–62 | Una persona con dislexia, como Valentina, pierde la línea en el párrafo justificado y no encuentra qué cuesta, cuánto tarda ni qué debe llevar. | 1.3.1 (A); Nielsen 6 y 8 |
| 14 | E17 | Cognitiva (y motora) | Al enviar con errores aparece solo «Formulario inválido» arriba y se borran todos los datos. `antes/pqrs.html`, línea 63; `antes/js/main.js`, línea 89 | La persona no sabe qué campo falló ni cómo corregirlo, y debe volver a escribir todo; quien escribe con dificultad puede abandonar el trámite. | 3.3.1 Identificación de errores (A); 3.3.3 Sugerencias ante errores (AA) |
| 15 | E09 | Cognitiva (y visual) | Enlaces «Clic aquí» y «Ver más» en el inicio y en el pie de las 7 páginas. `antes/index.html`, líneas 78–79, 118–119 y 190 | Fuera de contexto no dicen a dónde llevan: en la lista de enlaces del lector de pantalla se repiten, y quien lee con dificultad no sabe cuál elegir. | 2.4.4 Propósito de los enlaces (A) |
| 16 | E11 | Cognitiva (y visual) | Carrusel del inicio que cambia cada 3 segundos, sin botón de pausa. `antes/index.html`, línea 56; `antes/js/main.js`, líneas 9 y 18 | El movimiento distrae a quien tiene dificultades de atención, y quien lee despacio no alcanza a terminar el mensaje antes de que cambie. | 2.2.2 Pausar, detener, ocultar (A) |
| 17 | E14 | Cognitiva | Sin migas de pan y sin marcar la página actual en el menú, en las páginas internas. `antes/tramite-certificado-residencia.html`, líneas 33 y 53 | La persona no sabe en qué parte del portal está ni cómo volver al catálogo de trámites. | Nielsen 1; 2.4.8 Ubicación (AAA, buena práctica) |
| 18 | E19 | Cognitiva | Al enviar un PQRS válido el formulario se vacía sin confirmación, número de radicado ni plazo. `antes/pqrs.html`, línea 198; `antes/js/main.js`, línea 94 | La persona no sabe si su solicitud llegó ni cuándo le responderán; puede enviarla varias veces o ir en persona a la alcaldía. | 4.1.3 Mensajes de estado (AA); Nielsen 1 |

**Total:** 18 barreras (el examen pide mínimo 6).

## 3. Resumen por tipo

| Tipo principal | Cantidad | Códigos |
|---|---|---|
| Sensorial-visual | 7 | E04, E08, E10, E12, E15, E16, E22 |
| Sensorial-auditiva | 0 | No aplica (ver la nota) |
| Motora | 5 | E06, E05, E03, E20, E18 |
| Cognitiva | 6 | E13, E17, E09, E11, E14, E19 |

**Nota sobre la barrera auditiva:** la versión `antes/` no tiene audio ni video, así que ninguno de los 22 errores sembrados es una barrera auditiva. El video tutorial de PQRS con subtítulos y transcripción se agregó en `despues/` (ítem B6, commit `83b3617`). No se inventa una barrera auditiva que no existe en el código.

**Barreras del catálogo que no se incluyeron en la tabla:** E01 (página sin `lang`), E02 (estructura hecha con `div`, sin regiones ni encabezados), E07 (todas las pestañas se titulan «Inicio») y E21 (enlaces «Descargar» sin formato ni tamaño y PDF escaneados). También son barreras reales y se pueden sumar si se necesitan más ejemplos.

## 4. Dos barreras vistas desde las personas de B1

**Hernán Quintero** (motora) quiere consultar el paz y salvo predial sin ir a la Tesorería. En `antes/` el submenú de «Trámites» solo se abre al pasar el mouse (barrera 8, E06), y Hernán navega con teclado porque el temblor no le deja mantener el puntero quieto: el enlace a «Paz y salvo predial» del submenú nunca le aparece, y tiene que dar la vuelta por la página de Trámites. Si decide radicar una PQRS para pedir orientación, la sesión se borra a los 2 minutos sin aviso (barrera 12, E18), justo el tiempo que tarda en escribir con un dedo mientras atiende la tienda.

**Valentina Ríos** (cognitiva) necesita saber cuánto cuesta y cuánto tarda el certificado de residencia. En `antes/` esos datos están escondidos en un párrafo justificado de unas 200 palabras (barrera 13, E13), donde la dislexia le hace perder la línea. Y si intenta preguntar por PQRS y se equivoca en un campo, solo ve «Formulario inválido» y todo lo escrito desaparece (barrera 14, E17), sin saber qué debe corregir.

---

*Se usó Claude como apoyo para ordenar esta tabla a partir del catálogo E01–E22 y de B1; cada barrera y cada línea citada se verificaron contra el código de `antes/`.*
