# E3: especificación del prototipo navegable (Figma)

> Especificación para construir el prototipo en Figma. **No es el prototipo:** el enlace verificado va en `documentacion/redaccion/E3_enlace_prototipo.md` y la captura de la vista de presentación en `evidencias/E3/`.
>
> Todo el contenido (textos, colores, tamaños) se tomó del código de `despues/` del commit `e464605` (último commit en `main` al 30 de noviembre de 2026). Si Miguel publica el commit «despues/ congelado» con cambios, revisar esta especificación contra ese commit: `[completar con el hash congelado]`.

**Ítem del examen:** E3, prototipo navegable (Figma, Adobe XD o similar) con enlace de acceso. También es la evidencia visual de B3 (persona → decisión → vista) y B4 (principios de usabilidad).

---

## 1. Base visual (tomada del CSS de `despues/`)

### 1.1 Colores

| Nombre en Figma | Hex | Uso | Contraste declarado en el CSS | Archivo |
|---|---|---|---|---|
| Primario | `#1F4E79` | Encabezado, enlaces, títulos h1–h3, botón principal | 8.7:1 sobre blanco | `css/base.css` |
| Primario oscuro | `#173B5C` | Barra del menú, hover de enlaces y botones | — | `css/base.css` |
| Primario claro | `#E3EDF6` | Hover del submenú, fondo del aviso «sesión renovada» | — | `css/base.css` |
| Secundario (verde) | `#2E7D32` | Confirmación de envío, subrayado de títulos de sección | 5.1:1 | `css/base.css` |
| Texto | `#1A1A1A` | Texto principal | 17:1 | `css/base.css` |
| Texto suave | `#4A4A4A` | Barra superior, fechas, migas | 8.9:1 | `css/base.css` |
| Error | `#B00020` | Mensajes de error, borde de campos inválidos | 7.3:1 | `css/base.css` |
| Fondo error | `#FDF2F4` | Fondo del resumen de errores | — | `css/formularios.css` |
| Fondo confirmación | `#F1F8F1` | Fondo del recuadro «Tu solicitud fue radicada» | — | `css/formularios.css` |
| Foco | `#F9A825` | Contorno de foco de 3 px | — | `css/base.css` |
| Sombra del foco | `#1A1A1A` | Sombra de 6 px alrededor del foco | — | `css/base.css` |
| Fondo | `#FFFFFF` | Fondo de página | — | `css/base.css` |
| Fondo suave | `#F4F7FA` | Barra superior | — | `css/base.css` |
| Borde | `#6B7785` | Bordes de campos y botones | 4.6:1 | `css/base.css` |
| Borde suave | `#D5DDE5` | Separadores decorativos, borde de tarjetas | — | `css/base.css` |
| Lema del encabezado | `#E8F0F8` | Texto «Valleclaro, un municipio que te escucha» | — | `css/componentes.css` |

**Etiquetas de categoría de noticias** (texto blanco sobre el color; contrastes según el comentario del CSS, `css/componentes.css`): Impuestos `#B71C1C` (6.6:1) · Salud `#2E7D32` (5.1:1) · Obras `#A84300` (6.1:1) · Empleo `#1565C0` (5.8:1) · Cultura `#6A1B9A` (9.4:1) · Servicios `#5D4037` (9.3:1).

**Modo alto contraste** (`html.alto-contraste` en `css/base.css`): fondo `#000000`, texto `#FFFFFF`, enlaces, títulos y botones `#FFEB3B`, bordes de campos `#FFFFFF` de 2 px, errores `#FF9E9E`, botón «Alto contraste» activo con fondo `#FFEB3B` y texto `#000000`.

> Los contrastes de esta tabla son los que declara el CSS y `documentacion/calculo-contraste.md`. Antes de anotarlos en Figma como evidencia, comprobarlos con un plugin de contraste: `[completar: comprobado con ___ el ___]`.

### 1.2 Tipografía

| Elemento | Tamaño (móvil) | Tamaño (desde 48rem / 768 px) | Peso | Interlineado |
|---|---|---|---|---|
| Cuerpo | 16 px (1rem) | 16 px | Regular | 1.5 |
| h1 | 28 px (1.75rem) | 32 px (2rem) | Bold | 1.25 |
| h2 | 22 px (1.375rem) | 24 px (1.5rem) | Bold | 1.25 |
| h3 | 18 px (1.125rem) | 18 px | Bold | 1.25 |
| Barra superior | 14 px (0.875rem) | 14 px | Regular | — |
| Nombre de la marca «Valleclaro» | 28 px (1.75rem) | 36 px (2.25rem) | Bold | — |
| Botón | 16 px | 16 px | Bold | — |

**Familia:** el CSS usa la pila del sistema `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. En Figma usar **Roboto** (está en la pila y viene en Figma) y anotarlo así.

### 1.3 Medidas

- Ancho máximo del contenido: 1200 px (`max-width: 75rem`) con 16 px de margen lateral (20 px desde 768 px).
- **Objetivo táctil mínimo: 44 × 44 px** (`--area-clic: 2.75rem`) en botones, enlaces del menú, migas y preferencias.
- Radio de esquinas: 4 px (`--radio: 0.25rem`).
- Foco: contorno de 3 px `#F9A825` + sombra de 6 px `#1A1A1A`.
- Frames sugeridos: **escritorio 1440 px** de ancho. Opcional: una versión **móvil de 360 px** de V01 y V05 para mostrar el reflow (B5).

### 1.4 Componentes comunes (crear como componentes de Figma)

| Componente | Contenido real |
|---|---|
| Enlace «Saltar al contenido principal» | Oculto hasta recibir foco; primer elemento con Tab |
| Barra superior | «Línea de atención: (000) 123 4567 · Lunes a viernes, 7:30 a. m. a 12:00 m. y 2:00 p. m. a 5:30 p. m.» + botones «Aumentar texto», «Restablecer texto», «Alto contraste» |
| Encabezado | Logo + «Alcaldía de» / «Valleclaro» + lema «Valleclaro, un municipio que te escucha» |
| Menú principal | Inicio · Noticias · Trámites (botón con submenú) · PQRS · Preguntas frecuentes · Descargas. Página actual marcada con línea inferior amarilla de 4 px |
| Submenú de Trámites | Certificado de residencia · Paz y salvo predial · Ver todos los trámites |
| Migas de pan | Por ejemplo «Inicio › Trámites › Certificado de residencia» (en todas las páginas internas) |
| Pie de página | «Alcaldía Municipal de Valleclaro» (Palacio Municipal, Calle 10 # 5-20, Parque Principal; horario) · «Contacto» (Teléfono (000) 123 4567; contactenos@valleclaro.ejemplo) · «Enlaces de interés» (Transparencia y acceso a la información; Radicar una petición, queja o reclamo (PQRS); Preguntas frecuentes; Declaración de accesibilidad) · «Sitio académico ficticio. Proyecto de Accesibilidad y Usabilidad.» |
| Botón principal / secundario | Fondo `#1F4E79` texto blanco / fondo blanco texto `#1F4E79`, borde 2 px, mínimo 44 px de alto |

---

## 2. Frames

Nombrar los frames **exactamente** así, para que B3 y B4 puedan enlazarlos.

| Frame | Página de `despues/` | Contenido real que debe aparecer |
|---|---|---|
| **V01_Inicio** | `index.html` | h1 «Portal de la Alcaldía Municipal de Valleclaro». Banner **estático**: «Paga tu impuesto predial con 10 % de descuento hasta el 30 de noviembre» (texto, no imagen) + enlace «Ver cómo pagar el impuesto predial». «Accesos rápidos» (4 tarjetas): «Solicitar certificado de residencia», «Radicar una PQRS», «Consultar el paz y salvo predial», «Descargar formatos y documentos», cada una con su frase. «Últimas noticias» (3): Descuento del 10 % por pronto pago del predial (28 sep 2026), Jornada de vacunación en el barrio El Prado (24 sep 2026), Inicia la pavimentación de la Carrera 8 (20 sep 2026) + «Ver todas las noticias». «Horarios y canales de atención»: Presencial, Telefónico, En línea. |
| **V02_Noticias** | `noticias.html` | h1 «Noticias», «Entérate de lo que pasa en Valleclaro.» 6 noticias con etiqueta de texto «Categoría: …» (Impuestos, Salud, Obras, Empleo, Cultura, Servicios), fecha y resumen. |
| **V03_Tramites** | `tramites.html` | h1 «Trámites y servicios». Campo «Buscar trámite» con ayuda «Escribe una palabra del nombre o de para qué sirve, por ejemplo: certificado, predial o construcción.» 6 tarjetas con Costo y Tiempo de respuesta: Certificado de residencia (Gratuito, Hasta 10 días hábiles), Paz y salvo de impuesto predial (Gratuito, 1 día hábil), Permiso de uso del espacio público (Según evento, 15 días hábiles), Certificado de estratificación (Gratuito, 5 días hábiles), Licencia de construcción (Según área, 45 días hábiles), Inscripción a programas sociales (Gratuito, 15 días hábiles). Enlace «Ver requisitos y pasos del certificado de residencia». |
| **V04_Certificado** | `tramite-certificado-residencia.html` | Migas «Inicio › Trámites › Certificado de residencia». h1 «Certificado de residencia». Secciones: Qué es · Quién lo puede pedir · Requisitos (3 en lista) · **Costo y tiempo** en recuadro (Gratuito · Hasta 10 días hábiles) · Paso a paso (5 pasos numerados) · Descargas («Descargar formato de solicitud de certificado de residencia (PDF, 60 KB, 2 páginas)») · ¿Tienes dudas? · botón «Volver al catálogo de trámites». |
| **V05_PQRS** | `pqrs.html` | h1 «Peticiones, quejas, reclamos, sugerencias y denuncias (PQRS)». Guía en video (poster + «Ver transcripción»). Nota «Tienes 20 minutos para diligenciar el formulario. Un minuto antes de que termine el tiempo te avisaremos y podrás pedir más tiempo sin perder lo que escribiste.» «Los campos con * son obligatorios.» Grupos: Datos del solicitante (Enviar de forma anónima; Tipo de persona; Tipo de documento; Número de documento «Sin puntos, espacios ni guiones. Ej.: 1098765432»; Nombres; Apellidos; Correo electrónico «Ej.: nombre@correo.com»; Teléfono (opcional)) · Solicitud (Tipo de solicitud; Asunto «Ej.: Lámpara de alumbrado dañada en la Calle 7»; Descripción con contador «0 de 1.000 caracteres»; Archivo adjunto «Solo PDF o JPG, máximo 5 MB») · Respuesta y autorización (Medio de respuesta; casilla Ley 1581 de 2012). Botón «Enviar solicitud». Cada etiqueta obligatoria: «* (obligatorio)». |
| **V06_PQRS_Error** | `pqrs.html` tras enviar con el correo `ana.prueba@correo` | Arriba del formulario, recuadro con borde `#B00020` y fondo `#FDF2F4`: h2 «Revisa 1 campo antes de enviar» + enlace «Escribe un correo válido, por ejemplo nombre@correo.com.» Campo Correo con borde rojo de 3 px y el mismo mensaje debajo con «⚠». **Los demás campos conservan lo escrito** (mostrar Ana / Prueba, etc.). El foco está en el resumen. |
| **V07_PQRS_Confirmacion** | `pqrs.html` tras un envío válido | Recuadro verde (borde `#2E7D32`, fondo `#F1F8F1`): h2 «Tu solicitud fue radicada» · «Número de radicado: VC-2026-NNNNNN» (en el prototipo usar un número de ejemplo y anotarlo como ficticio) · «Recibirás respuesta en un plazo máximo de 15 días hábiles, según la Ley 1755 de 2015. Guarda el número de radicado para consultar el estado de tu solicitud.» · h3 «Resumen de lo enviado» (Fecha de radicación, Tipo de solicitud, Asunto, Solicitante, Documento, Correo electrónico, Medio de respuesta, Archivo adjunto) · botones «Radicar otra solicitud» y «Volver al inicio». |
| **V08_FAQ** | `faq.html` | h1 «Preguntas frecuentes», «Elige una pregunta para ver la respuesta. Se abre con clic, con Enter o con la barra espaciadora.» Índice: PQRS · Trámites · Impuestos · Atención al ciudadano. 10 preguntas en acordeón; mostrar **abierta** «¿Cuánto tarda la respuesta?» con «Las peticiones se responden en máximo 15 días hábiles, según la Ley 1755 de 2015…». |
| **V09_Descargas** | `descargas.html` | h1 «Descargas». «Todos los documentos están en PDF con texto real…». Tabla con caption «Documentos disponibles para descargar» y columnas Documento · Categoría · Formato y tamaño · Descarga. 6 filas, entre ellas «Formato de permiso de espacio público · Trámites · PDF, 61 KB, 2 páginas». |
| **V10_Declaracion** | `accesibilidad.html` | h1 «Declaración de accesibilidad». Secciones: Compromiso y alcance · Estado de conformidad (busca WCAG 2.1 AA; «cumple en las páginas y los criterios que se revisaron»; no afirma conformidad total) · Cómo se evaluó · Limitaciones conocidas · Fecha de la última revisión (26 de noviembre de 2026) · Cómo reportar un problema · Marco normativo. **Copiar el texto tal como está en el HTML;** no agregar pruebas que no se hayan hecho. |

### 2.1 Estados clave (frames adicionales)

| Frame | Qué muestra | Comportamiento real en `despues/` |
|---|---|---|
| **S01_Menu_Abierto** | V01 con el submenú de Trámites desplegado y el foco en «Paz y salvo predial» | El botón «Trámites» abre con Enter o Espacio (`aria-expanded="true"`); Escape lo cierra y devuelve el foco al botón (`js/menu.js`). |
| **S02_Foco_Visible** | V05 con el foco en el campo «Correo electrónico» | Contorno amarillo `#F9A825` de 3 px con sombra oscura de 6 px. |
| **S03_Aviso_Sesion** | V05 con el diálogo modal encima (fondo oscurecido) | h2 «Tu sesión está por terminar» · «Por seguridad, la sesión se renovará en 1 minuto. Lo que escribiste no se pierde. Si necesitas más tiempo para terminar, pulsa el botón.» · «Tiempo restante: 60 segundos» · botón «Necesito más tiempo» con el foco. Aparece 1 minuto antes de los 20 minutos (o a 1 minuto con `?demo=1`). |
| **S04_Alto_Contraste** | V01 con «Alto contraste» activado | Fondo negro, texto blanco, enlaces y títulos amarillo `#FFEB3B`; botón «Alto contraste» marcado. |
| **S05_Texto_Ampliado** (opcional) | V04 con «Aumentar texto» al 150 % | El texto crece por pasos hasta 150 % sin desplazamiento horizontal. |
| **S06_Movil_360** (opcional) | V01 o V05 a 360 px | Una sola columna, sin desplazamiento horizontal (B5). |

---

## 3. Flujos navegables (hotspots)

Configurar en el modo **Prototype** de Figma. Interacción «On click» → «Navigate to». Frame de inicio del flujo: **V01_Inicio**.

### Flujo 1: Inicio → PQRS → Confirmación (escenario R1, tarea T2)

| De | Hotspot | A |
|---|---|---|
| V01_Inicio | Tarjeta «Radicar una PQRS» y enlace «PQRS» del menú | V05_PQRS |
| V05_PQRS | Botón «Enviar solicitud» | V07_PQRS_Confirmacion |
| V07_PQRS_Confirmacion | «Volver al inicio» | V01_Inicio |
| V07_PQRS_Confirmacion | «Radicar otra solicitud» | V05_PQRS |

### Flujo 2: Inicio → Trámites → Certificado (escenario V1, tarea T1)

| De | Hotspot | A |
|---|---|---|
| V01_Inicio | Botón «Trámites» del menú | S01_Menu_Abierto |
| S01_Menu_Abierto | «Ver todos los trámites» | V03_Tramites |
| S01_Menu_Abierto | «Certificado de residencia» | V04_Certificado |
| V01_Inicio | Tarjeta «Solicitar certificado de residencia» | V04_Certificado |
| V03_Tramites | «Ver requisitos y pasos del certificado de residencia» | V04_Certificado |
| V04_Certificado | Miga «Trámites» y botón «Volver al catálogo de trámites» | V03_Tramites |
| V04_Certificado | Miga «Inicio» | V01_Inicio |

### Flujo 3: PQRS con error → corrección → confirmación (escenario V2, tarea T4)

| De | Hotspot | A |
|---|---|---|
| V01_Inicio | «PQRS» del menú | V05_PQRS (variante con el correo `ana.prueba@correo` ya escrito) |
| V05_PQRS (variante) | «Enviar solicitud» | V06_PQRS_Error |
| V06_PQRS_Error | Enlace del resumen «Escribe un correo válido…» | S02_Foco_Visible (campo correo con foco y corregido a `ana.prueba@correo.com`) |
| S02_Foco_Visible | «Enviar solicitud» | V07_PQRS_Confirmacion |

### Navegación general

- En **todos** los frames de página, conectar el menú principal: Inicio → V01, Noticias → V02, Trámites → S01, PQRS → V05, Preguntas frecuentes → V08, Descargas → V09; y en el pie, «Declaración de accesibilidad» → V10.
- «Alto contraste» en V01 → S04_Alto_Contraste, y en S04 el mismo botón → V01.
- Opcional: en V05, un hotspot con la etiqueta «Simular 19 minutos» (anotado como simulación) → S03_Aviso_Sesion; «Necesito más tiempo» → V05_PQRS.

---

## 4. Anotaciones de accesibilidad por frame

Agregar en cada frame una capa de anotaciones (fuera del área visible o en una página «Anotaciones»). Mínimo:

| Frame | Contraste | Orden de foco | Texto alternativo | Etiquetas | Tamaño de objetivo |
|---|---|---|---|---|---|
| Todos | Texto `#1A1A1A` sobre blanco 17:1; enlaces `#1F4E79` subrayados 8.7:1 | 1 Saltar al contenido → 2–4 preferencias → 5 logo → 6 Inicio → 7 Noticias → 8 Trámites → PQRS → Preguntas frecuentes → Descargas → contenido | Logo decorativo (`alt=""`): el nombre de la alcaldía está como texto en el enlace | Menú con `nav`; página actual con `aria-current` | 44 × 44 px en menú, migas y preferencias |
| V01_Inicio | Banner: texto real sobre fondo, no dentro de la imagen | Banner → Accesos rápidos → Noticias → Canales | Imagen del banner decorativa (`alt=""`); imágenes de noticias con `alt` descriptivo, por ejemplo «Ilustración de un recibo del impuesto predial con el símbolo de porcentaje» (E10) | Títulos h2 por sección | Tarjetas: el título es el enlace |
| V02_Noticias | Etiquetas de categoría con texto blanco (5.1:1 a 9.4:1) | Noticia por noticia | Imágenes con `alt` | «Categoría: …» en texto, no solo color (E12) | — |
| V03_Tramites | — | Campo de búsqueda → tarjetas | — | `label` «Buscar trámite» + ayuda; resultados anunciados con `role="status"` | Campo y enlaces ≥ 44 px |
| V04_Certificado | Recuadro de costo y tiempo | Migas → secciones h2 en orden | — | 7 secciones con h2 (E13); migas (E14) | «Volver al catálogo» ≥ 44 px |
| V05_PQRS | Bordes de campo `#6B7785` (4.6:1) | Orden visual = orden del código; Tab de arriba abajo | Video con descripción (`aria-describedby`), sin reproducción automática, y transcripción completa en «Ver transcripción» | `label` visible en cada campo; `fieldset`/`legend` en grupos; «* (obligatorio)» en texto (E15, E16) | Casillas y opciones ≥ 44 px |
| V06_PQRS_Error | Rojo `#B00020` 7.3:1 + ícono ⚠ (no solo color) | El foco va al resumen; cada enlace lleva al campo | — | `aria-invalid` y `aria-describedby` al mensaje (E17) | Enlaces del resumen ≥ 44 px |
| V07_PQRS_Confirmacion | Verde `#2E7D32` 5.1:1 | El foco va al título «Tu solicitud fue radicada» | — | Anunciado con `role="status"` (E19) | Botones ≥ 44 px |
| V08_FAQ | — | Pregunta por pregunta | — | Acordeón nativo `details`/`summary`, abre con Enter y Espacio (E20) | Preguntas ≥ 44 px |
| V09_Descargas | — | Fila por fila | — | `table` con `caption` y `th scope` (E22); enlace dice formato y tamaño (E21) | Enlaces ≥ 44 px |
| V10_Declaracion | — | Secciones h2 en orden | — | — | — |
| S01 | Página actual con línea amarilla | Enter abre, Tab recorre, Escape cierra y vuelve al botón | — | `aria-expanded` (E06) | 44 px |
| S02 | Foco `#F9A825` 3 px + sombra `#1A1A1A` 6 px | — | — | — | — |
| S03 | — | El foco entra al botón «Necesito más tiempo»; al cerrarse vuelve al campo anterior | — | `role="alertdialog"` con título y descripción (E18) | Botón ≥ 44 px |
| S04 | Fondo negro, texto blanco, enlaces amarillo | — | — | Botón con `aria-pressed="true"` | — |

**Componente de anotación sugerido:** una etiqueta numerada (círculo con número) para el orden de foco y una nota con el código E## o el criterio WCAG que justifica el elemento.

---

## 5. Checklist de entrega

- [ ] Los 10 frames V01–V10 y al menos S01–S04 existen y tienen los nombres exactos de esta especificación.
- [ ] Los tres flujos de la sección 3 funcionan en **modo de presentación** (Present), empezando en V01_Inicio.
- [ ] El menú principal funciona desde todos los frames de página.
- [ ] Cada frame tiene su capa de anotaciones de accesibilidad.
- [ ] Permiso de compartir: **«Cualquiera con el enlace» → «Puede ver»** (solo lectura).
- [ ] El enlace se probó en una **ventana de incógnito** sin iniciar sesión, y abre el prototipo en modo de presentación.
- [ ] Enlace pegado en `documentacion/redaccion/E3_enlace_prototipo.md` con la fecha de la prueba en incógnito.
- [ ] Captura de la vista de presentación guardada como `evidencias/E3/E3_prototipo_presentacion_despues.png`.
- [ ] Ningún dato real de personas en el prototipo (solo los datos ficticios de la tarjeta: Ana Prueba, 1000000001, ana.prueba@correo.com).

### Frames que sirven como evidencia para B3 y B4

**B3 (persona → necesidad → decisión → vista):**

| Persona | Frames |
|---|---|
| Rosalba (baja visión) | V01 (banner estático), V05 (etiquetas visibles, «obligatorio»), S03 (aviso de sesión), V07 (radicado y plazo), S04 (alto contraste), S05 (texto ampliado) |
| Hernán (motora) | S01 (submenú con teclado), S02 (foco visible), V09 (formato y tamaño antes de descargar), V06 (errores sin borrar datos), anotaciones de 44 px |
| Valentina (cognitiva) | V04 (secciones, costo y tiempo destacados, migas), V06 (mensaje que dice cómo corregir), V07 (confirmación clara), V03 (búsqueda de trámites) |

**B4 (principios de usabilidad):**

| Principio | Frame de evidencia |
|---|---|
| Simplicidad | V04_Certificado (trámite en secciones en lugar de un solo párrafo) |
| Consistencia | Componentes comunes (encabezado, menú, migas y pie iguales en todos los frames) |
| Retroalimentación | V07_PQRS_Confirmacion (radicado y plazo) y S03_Aviso_Sesion |
| Control del usuario | S03 («Necesito más tiempo»), S04 (alto contraste), V04 («Volver al catálogo de trámites») |
| Prevención de errores | V05_PQRS (ejemplos de formato, límites del adjunto, contador) y V06_PQRS_Error (recuperación sin perder datos) |
