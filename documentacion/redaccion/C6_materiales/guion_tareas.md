# C6: guion del moderador y tareas

> Leer en voz alta tal como está escrito, para que todos los participantes reciban las mismas instrucciones. Lo que va en *cursiva* son indicaciones para el moderador y no se lee.

## 1. Bienvenida (leer)

«Hola, gracias por venir. Me llamo ___ y hoy te voy a pedir que hagas unas tareas cortas en el portal web de una alcaldía. La alcaldía es inventada: se llama Valleclaro y es un proyecto de la universidad.

Lo más importante: **estamos probando el sitio, no a ti.** Si algo te cuesta trabajo, es un problema del sitio y eso es justo lo que queremos encontrar. No hay respuestas buenas ni malas.

Te voy a pedir que **pienses en voz alta**: que me digas lo que vas mirando, lo que buscas, lo que te sorprende o lo que no entiendes. Por ejemplo: "estoy buscando el menú… creo que es aquí… no sé qué significa esto".

Durante las tareas **no te voy a poder ayudar**, porque queremos ver cómo funciona el sitio sin ayuda. Si en algún momento quieres dejar una tarea, dime "paso" y seguimos con la siguiente. Puedes parar la prueba cuando quieras.

Toda la sesión dura unos 20 a 25 minutos. Antes de empezar, lee esta hoja de consentimiento y, si estás de acuerdo, fírmala. ¿Tienes alguna pregunta?»

*Entregar el consentimiento. Esperar la firma. Asignar el código (P1, P2, P3) y escribirlo en la hoja de observación. No escribir el nombre en ninguna hoja de resultados.*

## 2. Preguntas de perfil (leer)

«Antes de empezar, tres preguntas rápidas. Puedes no responder alguna si prefieres.»

1. «¿En qué rango de edad estás: 18 a 29, 30 a 44, 45 a 59, o 60 o más?»
2. «¿Con qué frecuencia usas internet: todos los días, algunas veces por semana o casi nunca?»
3. «¿Usas gafas o alguna herramienta para leer o usar el computador, como ampliar la pantalla o que el celular te lea en voz alta?»

## 3. Tareas

*Para cada tarea: leer la instrucción, entregar la tarjeta impresa con la misma instrucción, iniciar el cronómetro cuando el participante termina de oírla y detenerlo cuando da la respuesta o ve el resultado. Al terminar cada tarea, aplicar la pregunta SEQ ([cuestionarios.md](cuestionarios.md)). Antes de cada tarea, volver a `index.html` de `despues/`.*

*Qué cuenta como **error**: entrar a una página que no lleva a la respuesta y volver atrás; dar un dato equivocado; cada envío rechazado del formulario (salvo el de T4 que es parte de la tarea); descargar otro documento.*

### T1. Certificado de residencia (escenario V1)

**Leer:** «Necesitas un certificado de residencia para un trabajo. Encuentra cuánto cuesta, cuánto tarda y cuántos documentos tienes que llevar.»

| Criterio | Valor |
|---|---|
| Respuesta correcta | Gratuito · hasta 10 días hábiles · 3 requisitos |
| Tiempo máximo | 90 segundos |
| Éxito (Sí) | Dice las tres respuestas sin ayuda y dentro del tiempo |
| Página donde está | `tramite-certificado-residencia.html` |

### T2. Queja por la lámpara (escenario R1)

**Leer:** «La lámpara del alumbrado público frente a tu casa está dañada. Radica una queja usando los datos de esta tarjeta. Cuando termines, dime el número de radicado y en cuántos días te van a responder.»

*Entregar la tarjeta de datos de T2.*

| Criterio | Valor |
|---|---|
| Respuesta correcta | Aparece «Tu solicitud fue radicada»; dice el número `VC-2026-NNNNNN` y «15 días hábiles» |
| Tiempo máximo | 5 minutos |
| Éxito (Sí) | Llega a la confirmación y dice el radicado y el plazo, sin ayuda y dentro del tiempo |
| Página donde está | `pqrs.html` |

### T3. Formato de permiso de espacio público (escenario H2)

**Leer:** «Vas a poner un puesto en una feria. Descarga el formato de permiso de espacio público y dime qué tamaño tiene el archivo.»

| Criterio | Valor |
|---|---|
| Respuesta correcta | Descarga `formato-permiso-espacio-publico.pdf` y dice «61 KB» |
| Tiempo máximo | 90 segundos |
| Éxito (Sí) | Descarga el archivo correcto y dice el tamaño, sin ayuda y dentro del tiempo |
| Página donde está | `descargas.html` |

### T4. Petición con corrección (escenario V2)

**Leer:** «Ahora quieres preguntarle a la alcaldía si puedes pedir el certificado de residencia en línea. Radica una petición con los datos de esta otra tarjeta. Copia los datos tal como están. Si el formulario te pide corregir algo, corrígelo y termina el envío.»

*Entregar la tarjeta de datos de T4 (el correo está mal escrito a propósito). No avisar del error.*

| Criterio | Valor |
|---|---|
| Respuesta correcta | Corrige el correo a `ana.prueba@correo.com` sin volver a escribir los demás campos y llega a «Tu solicitud fue radicada» |
| Tiempo máximo | 5 minutos |
| Éxito (Sí) | Llega a la confirmación sin ayuda y dentro del tiempo |
| Error esperado (no cuenta) | El primer envío rechazado por el correo |
| Qué observar | ¿Lee el resumen «Revisa 1 campo antes de enviar»? ¿Usa el enlace del resumen? ¿Entiende el mensaje junto al campo? ¿Vuelve a escribir datos que ya estaban? |

## 4. Tarjetas de datos ficticios (imprimir)

| Campo | Tarjeta T2 (queja) | Tarjeta T4 (petición) |
|---|---|---|
| Tipo de persona | Natural | Natural |
| Tipo de documento | Cédula de ciudadanía | Cédula de ciudadanía |
| Número de documento | 1000000001 | 1000000002 |
| Nombres | Ana | Ana |
| Apellidos | Prueba | Prueba |
| Correo | ana.prueba@correo.com | ana.prueba@correo |
| Tipo de solicitud | Queja | Petición |
| Asunto | Lámpara de alumbrado dañada | Certificado de residencia en línea |
| Descripción | La lámpara frente a la casa 12 de la Calle 7 no enciende desde hace una semana. | Quiero saber si puedo pedir el certificado de residencia en línea. |
| Medio de respuesta | Correo electrónico | Correo electrónico |
| Autorización de datos | Marcar | Marcar |

## 5. Si el participante se traba

- Durante la tarea **no** se ayuda. Si pregunta, responder: «¿Qué harías si estuvieras solo en tu casa?»
- Si pasa el tiempo máximo o pide ayuda, anotar «Parcial» y la razón, y orientarlo lo mínimo para seguir.
- Si dice «paso», anotar «No» y pasar a la siguiente tarea.

## 6. Cierre (leer)

*Después del SUS:*

«Una última pregunta: **¿qué fue lo que más trabajo te costó, y qué cambiarías?**»

*Anotar la respuesta textual en la hoja de observación, sin nombre.*

«Eso es todo. Muchas gracias por tu tiempo. Tus respuestas nos ayudan a mejorar el portal. Recuerda que en los resultados apareces solo como [P1/P2/P3] y que, si quieres retirar tus datos, puedes decírnoslo en [completar: medio de contacto del equipo, no personal].»
