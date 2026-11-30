# Anexo B2: mapas de empatía y escenarios de uso

> Parte de las tres proto-personas de [B1_personas.md](B1_personas.md). Son **personajes ficticios** (proto-personas basadas en documentación consultada, no en entrevistas). Las frases entre comillas son **hipotéticas**, escritas para cada persona; **no son citas de participantes**. Los mapas no agregan hechos nuevos: reorganizan lo escrito en B1.
>
> Los escenarios describen cómo debería funcionar `despues/` según su código. **No son resultados de pruebas.** Los tiempos máximos y los errores tolerados son **criterios de diseño propuestos por el equipo** para la prueba C6, no mediciones.

**Ítem del examen:** B2, un mapa de empatía por persona y mínimo 2 escenarios de uso por persona, con tareas medibles que se ejecuten luego en las pruebas (C6).

**Versión de referencia:** `despues/` en https://aryeisor.github.io/portal_valleclaro/despues/ · commit congelado: `[completar con el hash que avise Miguel]`.

**Comprobación de que las tareas existen.** El 30 de noviembre de 2026 se recorrieron en local (archivos de `despues/` del commit `e464605`, Chromium automatizado) los caminos de los escenarios H1 y V2: el botón «Trámites» abre el submenú con Enter y lleva a «Paz y salvo predial» (Gratuito, 1 día hábil); el PQRS con el correo `ana.prueba@correo` muestra «Revisa 1 campo antes de enviar» y «Escribe un correo válido, por ejemplo nombre@correo.com.», conserva los demás datos y, al corregirlo, muestra «Tu solicitud fue radicada» con número de radicado. Los demás datos (costos, tamaños, plazos) se tomaron del HTML de `despues/`. Esta comprobación técnica **no** reemplaza la prueba con usuarios.

---

## 1. Mapas de empatía

### 1.1 Rosalba Méndez (sensorial: baja visión)

Resumen del mapa completo, que está en [`documentacion/usuarios/mapa-empatia.md`](../usuarios/mapa-empatia.md).

| Cuadrante | Contenido |
|---|---|
| **Ve** | Pantallas con letra pequeña y colores claros. Al ampliar con Ctrl y +, partes de la página quedan por fuera. Banners que cambian solos. Cuadros de formulario cuyo texto de ayuda desaparece al escribir. Siglas como «PQRS» que no entiende a la primera. |
| **Oye** | A su hija: «Mamá, eso se hace por internet». A los vecinos, que se quejan de la calle oscura. En la ventanilla: «Ese trámite ya está en la página web». |
| **Piensa y siente** | Miedo a equivocarse y empezar de nuevo. Siente que los portales «están hechos para jóvenes». Desconfía de enviar algo sin comprobante. Le da pena llamar a su hija cada vez. Se siente independiente cuando termina sola. |
| **Dice y hace** | «Déjame ponerme las gafas.» Amplía la página. Lee con calma y relee lo que escribe. Escribe con dos dedos. Si algo falla, cierra y llama a su hija o va en persona. Anota los números importantes en un papel. |
| **Dolores** | No lee texto gris ni pequeño. Se mueve de lado a lado al ampliar. Olvida qué va en cada campo. Pierde lo escrito por tiempo o por error. No sabe si la queja llegó. |
| **Beneficios** | Radicar desde la casa. Leer cómodo con texto ampliado y buen contraste. Saber qué le piden y qué falta. Un número de radicado y un plazo claro. Hacerlo sola. |

### 1.2 Hernán Quintero (motora: temblor y poca fuerza en las manos)

| Cuadrante | Contenido |
|---|---|
| **Ve** | Menús que se abren solo al pasar el mouse y se cierran cuando el puntero tiembla. Enlaces y botones pequeños o muy juntos. Al pulsar Tab, no ve dónde quedó el foco. Enlaces que dicen «Descargar» sin decir cuánto pesa el archivo. |
| **Oye** | A los organizadores de la feria, que le piden el permiso de uso del espacio público. A otros comerciantes, que le dicen que el formato está en la página de la alcaldía. A los clientes que lo interrumpen mientras está en el computador. |
| **Piensa y siente** | Teme tener que escribir todo otra vez si algo falla, porque escribir le cansa. Se frustra cuando no puede «atinarle» a un enlace. Le preocupa que, si lo interrumpen, la página expire. Prefiere resolver solo antes que cerrar la tienda para ir al Palacio Municipal. |
| **Dice y hace** | «Con el mouse no le atino; déjeme hacerlo con las flechitas.» Navega con Tab, Enter y Espacio. Tiene activadas las teclas lentas. Escribe con un dedo y revisa cada campo. En el celular dicta por voz. |
| **Dolores** | Menús que no abren con teclado. No saber dónde está el foco. Pulsar Tab muchas veces para llegar al contenido. Formularios que se borran por tiempo o por un error. Objetivos pequeños. |
| **Beneficios** | Llegar a cualquier enlace solo con el teclado. Ver siempre dónde está el foco. Saltar directo al contenido. Saber el formato y el tamaño del archivo antes de descargarlo. Corregir un error sin volver a escribir lo demás. |

### 1.3 Valentina Ríos (cognitiva: dislexia y dificultad de atención)

| Cuadrante | Contenido |
|---|---|
| **Ve** | Párrafos largos y justificados sin títulos. Enlaces «Clic aquí» y «Ver más». Pestañas que se llaman igual. Elementos que se mueven mientras lee. Mensajes como «Formulario inválido». |
| **Oye** | En la empresa: «Tráigame el certificado de residencia». A conocidos: «Eso lo sacas en la página de la alcaldía». La lectura en voz alta del celular cuando el texto es largo. |
| **Piensa y siente** | Le angustia no encontrar el dato y llegar sin un documento. Se cansa con el lenguaje administrativo. Se siente insegura cuando un mensaje de error no dice qué hacer. Quiere resolverlo rápido, en un rato libre. |
| **Dice y hace** | «Yo solo quiero saber qué tengo que llevar.» Usa la lectura en voz alta para textos largos. Amplía un poco la letra. Lee en ratos cortos, en el bus o en el descanso. Usa el corrector ortográfico del navegador. |
| **Dolores** | Perder la línea en párrafos largos. No saber en qué página está ni cómo volver. Recordar lo que leyó en otra página. Errores que no dicen qué corregir. Que el formulario se borre. |
| **Beneficios** | Datos clave (costo, tiempo, requisitos) separados y destacados. Migas de pan para ubicarse. Enlaces que dicen a dónde llevan. Pasos numerados. Mensajes de error con la instrucción exacta. |

---

## 2. Escenarios de uso (6)

Todos los escenarios empiezan en la página de inicio de `despues/` (`index.html`). Cada uno tiene una **tarea medible**: una instrucción que se puede leer en voz alta al participante, con un resultado que el moderador puede comprobar.

**Cómo se cuenta un error** (igual que en [`plan-prueba.md`](../usuarios/plan-prueba.md)): entrar a una página que no lleva a la respuesta y volver atrás; dar un dato equivocado; cada envío rechazado del formulario; descargar otro documento.

### R1. Rosalba radica una queja por la lámpara dañada

| Campo | Contenido |
|---|---|
| **Persona** | Rosalba Méndez (sensorial) |
| **Contexto** | En su casa, de día, en el portátil. La lámpara frente a su casa lleva una semana apagada. |
| **Objetivo** | Radicar la queja y saber cuándo le responderán. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Zoom del navegador al 200 % (o «Aumentar texto»); mouse y a veces Tab. |
| **Pasos esperados** | 1) En «Accesos rápidos», elegir «Radicar una PQRS» (o «PQRS» en el menú). 2) Leer la nota de sesión («Tienes 20 minutos…») y «Los campos con * son obligatorios». 3) Llenar el formulario con la tarjeta de datos ficticios (tipo de solicitud: Queja). 4) Marcar la autorización y pulsar «Enviar solicitud». 5) Leer «Tu solicitud fue radicada» y anotar el número de radicado y el plazo. |
| **Tarea medible** | «Radica una queja por una lámpara de alumbrado dañada en tu calle. Usa los datos de la tarjeta. Cuando termines, dime el número de radicado y en cuántos días te responden.» |
| **Criterio de éxito** | Aparece «Tu solicitud fue radicada» y la persona dice el número de radicado (formato `VC-2026-NNNNNN`) y el plazo de **15 días hábiles**, sin ayuda. |
| **Tiempo máximo esperado** | 5 minutos |
| **Errores tolerados** | Máximo 1 envío rechazado |
| **Barreras de `antes/` que evita** | E04, E08, E15, E16, E17, E18, E19 |

### R2. Rosalba averigua en cuánto tiempo le responden una petición

| Campo | Contenido |
|---|---|
| **Persona** | Rosalba Méndez (sensorial) |
| **Contexto** | Antes de radicar, quiere saber cuánto tendrá que esperar. Tiene la página ampliada. |
| **Objetivo** | Encontrar el plazo de respuesta de una petición. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Botón «Aumentar texto» (hasta 150 %) o zoom al 200 %; mouse. |
| **Pasos esperados** | 1) Pulsar «Aumentar texto» si lo necesita. 2) Entrar a «Preguntas frecuentes» desde el menú. 3) En la sección PQRS, abrir «¿Cuánto tarda la respuesta?». 4) Leer la respuesta. |
| **Tarea medible** | «Encuentra en cuántos días deben responderte una petición.» |
| **Criterio de éxito** | Dice «15 días hábiles» sin ayuda. |
| **Tiempo máximo esperado** | 90 segundos |
| **Errores tolerados** | Máximo 1 |
| **Barreras de `antes/` que evita** | E04, E08, E20 |

### H1. Hernán consulta el paz y salvo predial solo con el teclado

| Campo | Contenido |
|---|---|
| **Persona** | Hernán Quintero (motora) |
| **Contexto** | En la trastienda, entre clientes. Quiere saber qué cuesta el paz y salvo del predio antes de ir a la Tesorería. |
| **Objetivo** | Encontrar el costo y el tiempo de respuesta del paz y salvo predial sin usar el mouse. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Solo teclado (Tab, Mayús+Tab, Enter, Espacio, Escape). |
| **Pasos esperados** | 1) Pulsar Tab hasta el botón «Trámites» del menú (o usar «Saltar al contenido principal» si lo necesita). 2) Pulsar Enter o Espacio: se abre el submenú. 3) Tab hasta «Paz y salvo predial» y Enter. 4) Leer el recuadro «Paz y salvo de impuesto predial». |
| **Tarea medible** | «Sin usar el mouse, busca cuánto cuesta y cuánto tarda el paz y salvo del impuesto predial.» |
| **Criterio de éxito** | Dice «Gratuito» y «1 día hábil», sin tocar el mouse y sin ayuda. |
| **Tiempo máximo esperado** | 90 segundos |
| **Errores tolerados** | Máximo 1 |
| **Barreras de `antes/` que evita** | E03, E05, E06 |

### H2. Hernán descarga el formato del permiso de espacio público

| Campo | Contenido |
|---|---|
| **Persona** | Hernán Quintero (motora) |
| **Contexto** | Los organizadores de la feria le pidieron el permiso. Quiere saber cuánto pesa el formato antes de bajarlo. |
| **Objetivo** | Descargar el formato correcto y conocer su tamaño. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Solo teclado. |
| **Pasos esperados** | 1) Ir a «Descargas» desde el menú (o «Descargar formatos y documentos» en Accesos rápidos). 2) En la tabla «Documentos disponibles para descargar», ubicar «Formato de permiso de espacio público». 3) Leer «PDF, 61 KB, 2 páginas». 4) Activar el enlace con Enter. |
| **Tarea medible** | «Descarga el formato de permiso de espacio público y di qué tamaño tiene.» |
| **Criterio de éxito** | Se descarga `formato-permiso-espacio-publico.pdf` y dice «61 KB», sin ayuda. |
| **Tiempo máximo esperado** | 90 segundos |
| **Errores tolerados** | Máximo 1 (por ejemplo, descargar otro documento) |
| **Barreras de `antes/` que evita** | E05, E21, E22 |

### V1. Valentina averigua qué necesita para el certificado de residencia

| Campo | Contenido |
|---|---|
| **Persona** | Valentina Ríos (cognitiva) |
| **Contexto** | En el descanso del trabajo. Le pidieron el certificado para un empleo y quiere llegar con todo a la primera. |
| **Objetivo** | Saber el costo, el tiempo de respuesta y cuántos requisitos hay. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Letra un poco ampliada; lectura en voz alta si el texto es largo (opcional). |
| **Pasos esperados** | 1) En «Accesos rápidos», elegir «Solicitar certificado de residencia» (o Trámites → Certificado de residencia). 2) Leer el recuadro «Costo y tiempo». 3) Contar los elementos de la lista «Requisitos». |
| **Tarea medible** | «Encuentra cuánto cuesta y cuánto tarda el certificado de residencia, y cuántos documentos tienes que llevar.» |
| **Criterio de éxito** | Dice «Gratuito», «hasta 10 días hábiles» y «3 requisitos» (cédula, recibo de servicio público y certificado de la Junta de Acción Comunal), sin ayuda. |
| **Tiempo máximo esperado** | 90 segundos |
| **Errores tolerados** | Máximo 1 |
| **Barreras de `antes/` que evita** | E09, E13, E14 |

### V2. Valentina corrige un error en el formulario PQRS

| Campo | Contenido |
|---|---|
| **Persona** | Valentina Ríos (cognitiva) |
| **Contexto** | Quiere preguntarle a la alcaldía si puede pedir el certificado en línea. Escribe rápido y se equivoca en el correo. |
| **Objetivo** | Radicar una petición y entender qué corregir cuando el formulario la rechaza. |
| **Página de inicio** | `index.html` |
| **Tecnología de apoyo** | Corrector del navegador; letra un poco ampliada. |
| **Pasos esperados** | 1) Ir a PQRS. 2) Llenar el formulario con la tarjeta de datos de esta tarea, que trae el correo **mal escrito a propósito** (`ana.prueba@correo`). 3) Pulsar «Enviar solicitud». 4) Leer el resumen «Revisa 1 campo antes de enviar» y el mensaje «Escribe un correo válido, por ejemplo nombre@correo.com.». 5) Seguir el enlace del resumen al campo, corregir a `ana.prueba@correo.com` y enviar. 6) Leer «Tu solicitud fue radicada». |
| **Tarea medible** | «Radica una petición con los datos de esta tarjeta. Si el formulario te pide corregir algo, corrígelo y termina el envío.» |
| **Criterio de éxito** | Corrige **solo** el correo (sin volver a escribir los demás campos) y llega a «Tu solicitud fue radicada», sin ayuda. |
| **Tiempo máximo esperado** | 5 minutos |
| **Errores tolerados** | El envío rechazado por el correo es parte de la tarea y no cuenta como error. Máximo 1 error adicional. |
| **Barreras de `antes/` que evita** | E15, E16, E17, E19 |

**Tarjeta de datos ficticios** (R1 y V2; se entrega impresa para que nadie escriba datos reales):

| Campo | R1 (queja) | V2 (petición con error) |
|---|---|---|
| Tipo de persona | Natural | Natural |
| Tipo de documento | Cédula de ciudadanía | Cédula de ciudadanía |
| Número de documento | 1000000001 | 1000000002 |
| Nombres / Apellidos | Ana / Prueba | Ana / Prueba |
| Correo | ana.prueba@correo.com | **ana.prueba@correo** (a propósito) |
| Tipo de solicitud | Queja | Petición |
| Asunto | Lámpara de alumbrado dañada | Certificado de residencia en línea |
| Descripción | La lámpara frente a la casa 12 de la Calle 7 no enciende desde hace una semana. | Quiero saber si puedo pedir el certificado de residencia en línea. |
| Medio de respuesta | Correo electrónico | Correo electrónico |
| Autorización de datos | Marcar | Marcar |

---

## 3. Tareas candidatas para la prueba con usuarios (C6)

| Escenario | Tarea | Página clave | Respuesta correcta | Tiempo máx. | Errores corregidos que pone a prueba | Recomendada para C6 | Por qué |
|---|---|---|---|---|---|---|---|
| V1 | Costo, tiempo y requisitos del certificado | `tramite-certificado-residencia.html` | Gratuito · hasta 10 días hábiles · 3 requisitos | 90 s | E09, E13, E14 | **Sí (T1)** | Página clave de usabilidad; coincide con T1 del plan de evaluación del README. |
| R1 | Radicar queja por la lámpara | `pqrs.html` | Confirmación con radicado y 15 días hábiles | 5 min | E15–E19 | **Sí (T2)** | Página clave de accesibilidad; es la tarea de la persona principal (T2 del README). |
| H2 | Descargar formato y decir su tamaño | `descargas.html` | `formato-permiso-espacio-publico.pdf`, 61 KB | 90 s | E21, E22 | **Sí (T3)** | Mide si el formato y el tamaño son visibles (T3 del README). |
| V2 | Corregir el correo en el PQRS | `pqrs.html` | Corrige solo el correo y llega a la confirmación | 5 min | E17 | **Sí (T4)** | Prueba la recuperación de errores y el flujo «PQRS con error → corrección → confirmación» del prototipo (E3). |
| H1 | Paz y salvo solo con teclado | `tramites.html#paz-y-salvo` | Gratuito · 1 día hábil | 90 s | E03, E05, E06 | Opcional | Aporta la dimensión motora, pero exige pedir al participante que no use el mouse. Usarla si sobra tiempo o reemplazar T3. |
| R2 | Plazo de respuesta de una petición | `faq.html` | 15 días hábiles | 90 s | E20 | No | El dato también aparece en la confirmación de R1 y en T4; repetirlo daría aprendizaje entre tareas. |

**Recomendación:** usar **T1 (V1), T2 (R1), T3 (H2) y T4 (V2)** en ese orden. Así la prueba cubre las tres personas, las dos páginas clave del README (trámite y PQRS) y los tres flujos del prototipo. Si la sesión pasa de 25 minutos, quitar T4 y conservar T1–T3.

**Limitación que se debe declarar en C6:** es probable que los participantes no tengan las condiciones de las proto-personas (baja visión, temblor, dislexia). Las tecnologías de apoyo del escenario solo se simulan si el participante acepta (por ejemplo, zoom al 200 % o «solo teclado»), y eso no equivale a probar con personas con discapacidad.
