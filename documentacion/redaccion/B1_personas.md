# Anexo B1: modelado de usuarios (tres proto-personas)

> **Declaración metodológica.** Las tres personas de este anexo son **proto-personas ficticias**, basadas en documentación consultada y en el contenido del propio portal, **no en entrevistas** ni en datos de personas reales. Sus nombres, edades, frases y situaciones son inventados. Ninguna representa a un participante de las pruebas con usuarios (C6), que se identifican solo como P1, P2 y P3.
>
> En este anexo no se usan estadísticas ni datos médicos. La condición de cada persona se describe solo por **cómo afecta el uso de la web**. Si más adelante se cita un dato de la literatura, debe agregarse con la fuente y la fecha de consulta: `[referencia por verificar, con fecha de consulta]`.

**Ítem del examen:** B1, mínimo 3 personas (una con discapacidad sensorial, una motora y una cognitiva) con objetivos, contexto de uso y tecnologías de apoyo.

| # | Persona | Tipo de discapacidad | Tarea principal en el portal |
|---|---|---|---|
| 1 | Rosalba Méndez, 67 años | **Sensorial** (baja visión) | Radicar una queja por una lámpara dañada (PQRS) |
| 2 | Hernán Quintero, 52 años | **Motora** (temblor y poca fuerza en las manos) | Pedir el permiso de uso del espacio público para un puesto en una feria |
| 3 | Valentina Ríos, 23 años | **Cognitiva** (dislexia y dificultad para mantener la atención) | Pedir el certificado de residencia que le exigen para un empleo |

Los códigos E01–E22 remiten al catálogo de errores de [`documentacion/cambios-antes-despues.md`](../cambios-antes-despues.md) y a la tabla del [README](../../README.md#los-22-errores).

---

## Persona 1 (sensorial): Rosalba Méndez

Se mantiene la persona ya documentada en [`documentacion/usuarios/persona.md`](../usuarios/persona.md). Aquí se resume en el formato común de las tres fichas.

| Campo | Contenido |
|---|---|
| **Nombre** | Rosalba Méndez (ficticia) |
| **Edad** | 67 años |
| **Ocupación** | Docente de primaria pensionada |
| **Contexto en Valleclaro** | Vive sola en un barrio residencial; su hija se mudó a otra ciudad. Antes hacía sus diligencias en la ventanilla del Palacio Municipal, pero el bus y las filas la cansan. La lámpara del alumbrado frente a su casa está dañada y la calle queda oscura de noche. |
| **Condición y cómo afecta el uso de la web** | **Baja visión** asociada a la edad. Lee con gafas y aun así necesita ampliar la página (zoom del navegador cerca del 200 %) y buen contraste. No alcanza a leer texto gris claro ni letra pequeña. Cuando la página no se reacomoda al ampliar, tiene que moverse de lado a lado y pierde la línea. Lee despacio y relee antes de hacer clic. |
| **Objetivos con el portal** | 1) Radicar una queja por la lámpara dañada sin ir al Palacio Municipal. 2) Saber que la queja llegó y en cuánto tiempo le responderán. 3) Hacerlo sola, sin llamar a su hija. |
| **Contexto de uso** | Portátil con Chrome que le dejó su hija, en la mesa del comedor de su casa, de día. Celular Android con la letra del sistema en el máximo, sobre todo para WhatsApp. Usa el portal pocas veces, cuando tiene un trámite. |
| **Tecnologías de apoyo** | **Ampliación del navegador** (Ctrl y +); tamaño de letra del sistema al máximo en el celular; gafas. Usa el mouse y, a veces, Tab para pasar de un campo a otro. **No** usa lector de pantalla. En `despues/` puede usar los botones «Aumentar texto» y «Alto contraste». |
| **Frustraciones** | Letras grises y pequeñas; páginas que se salen de la pantalla al ampliarlas; imágenes que cambian solas antes de terminar de leerlas; campos cuyo nombre desaparece al escribir; perder lo que escribió; no saber si lo que envió llegó. |
| **Frase (hipotética)** | «Déjame ponerme las gafas.» |

**Barreras previstas en `antes/`**

| Código | Barrera para Rosalba |
|---|---|
| E04 | Texto gris `#AAAAAA` sobre blanco (2.3:1) y enlaces celestes: no los alcanza a leer. |
| E08 | Ancho fijo de 1200 px: al ampliar al 200 % aparece desplazamiento horizontal. |
| E10, E11 | El mensaje del banner está dentro de la imagen y el carrusel cambia cada 3 s sin pausa: no termina de leerlo. |
| E09 | Enlace «Clic aquí» en celeste sin subrayar: no sabe que es un enlace ni a dónde lleva. |
| E15, E16 | Campos con solo placeholder y obligatorios marcados solo en rojo: no sabe qué va en cada cuadro ni qué es obligatorio. |
| E18 | La sesión del formulario expira a los 2 minutos sin aviso: escribe despacio y pierde todo. |
| E17 | «Formulario inválido» sin decir qué campo falla, y se borran los datos. |
| E19 | Sin confirmación ni número de radicado: no sabe si la queja llegó. |

---

## Persona 2 (motora): Hernán Quintero

| Campo | Contenido |
|---|---|
| **Nombre** | Hernán Quintero (ficticio) |
| **Edad** | 52 años |
| **Ocupación** | Dueño de una tienda de barrio; vende arepas y productos de la región |
| **Contexto en Valleclaro** | Quiere poner un puesto en una feria del parque y necesita el **permiso de uso del espacio público** (en el portal: costo «Según evento», respuesta en 15 días hábiles). Debe descargar el formato, saber qué pide la alcaldía y, si algo no le queda claro, radicar una PQRS para pedir orientación. |
| **Condición y cómo afecta el uso de la web** | **Temblor y poca fuerza en ambas manos**, que empeoran con el cansancio. Le cuesta mucho apuntar con el mouse a elementos pequeños, mantener el puntero quieto sobre un menú que se abre al pasar el mouse y hacer doble clic. Escribe con un dedo a la vez y se equivoca de tecla con frecuencia, así que **escribir le toma más tiempo y le cansa**. Volver a escribir un formulario completo es lo que más le cuesta. |
| **Objetivos con el portal** | 1) Encontrar y descargar el formato del permiso de espacio público y saber cuánto pesa antes de bajarlo con sus datos móviles. 2) Consultar trámites del predio (paz y salvo predial) sin tener que ir a la Tesorería. 3) Radicar una PQRS si tiene dudas, sin tener que escribir todo dos veces. |
| **Contexto de uso** | Computador de escritorio en la trastienda, en ratos libres entre clientes (lo interrumpen con frecuencia). Teclado normal de escritorio. Celular Android para llamadas. Entra al portal de forma ocasional. |
| **Tecnologías de apoyo** | **Navegación solo con teclado** (Tab, Mayús+Tab, Enter, Espacio y flechas) en lugar del mouse. En el sistema tiene activadas las **teclas lentas** para que una pulsación accidental no cuente. En el celular usa el **dictado por voz** para escribir mensajes. |
| **Frustraciones** | Menús que solo se abren al pasar el mouse; no ver en qué parte de la página está el foco del teclado; tener que pulsar Tab muchas veces para llegar al contenido; botones y enlaces pequeños o muy juntos; formularios que se borran por tiempo o por un error; lo interrumpen y, al volver, la página ya expiró. |
| **Frase (hipotética)** | «Con el mouse no le atino; déjeme hacerlo con las flechitas.» |

**Barreras previstas en `antes/`**

| Código | Barrera para Hernán |
|---|---|
| E06 | El submenú de Trámites solo abre con `:hover`: con teclado no llega a «Certificado de residencia» ni a «Paz y salvo predial». |
| E05 | `outline: none`: al navegar con Tab no ve dónde está el foco. |
| E03 | Sin enlace «Saltar al contenido principal»: debe pulsar Tab por toda la barra superior y el menú en cada página. |
| E20 | Preguntas frecuentes hechas con `div onclick`: no se pueden abrir con teclado. |
| E18 | La sesión del PQRS expira a los 2 minutos sin aviso: él escribe despacio y lo interrumpen. |
| E17 | Si se equivoca, el formulario se borra y debe escribir todo otra vez. |
| E21 | Enlaces «Descargar» sin formato ni tamaño: no sabe cuánto pesa el archivo antes de bajarlo. |

---

## Persona 3 (cognitiva): Valentina Ríos

| Campo | Contenido |
|---|---|
| **Nombre** | Valentina Ríos (ficticia) |
| **Edad** | 23 años |
| **Ocupación** | Auxiliar en una panadería; busca un empleo con contrato |
| **Contexto en Valleclaro** | Le ofrecieron un empleo y le piden un **certificado de residencia** (el portal dice que se pide «para estudio, empleo, subsidios y otros trámites»). Necesita saber qué cuesta, cuánto tarda y qué documentos llevar, y si le surge una duda, preguntarle a la alcaldía por PQRS. |
| **Condición y cómo afecta el uso de la web** | **Dislexia** y **dificultad para mantener la atención** en textos largos. Los párrafos largos y justificados la hacen perder la línea; confunde palabras parecidas; las siglas y el lenguaje administrativo la frenan. Si una página tiene mucho texto seguido, se salta partes y no encuentra el dato que busca. Necesita que los pasos estén separados y que los mensajes de error digan exactamente qué hacer. Se distrae con elementos que se mueven. |
| **Objetivos con el portal** | 1) Saber el costo, el tiempo y los requisitos del certificado de residencia para llegar con todo a la primera. 2) Saber en cuánto tiempo le responden si radica una petición. 3) Completar un formulario sin quedarse sin saber qué falló. |
| **Contexto de uso** | Celular Android, en el bus o en el descanso del trabajo, con ruido y en ratos cortos. A veces usa el computador de una sala de internet del barrio. Usa el portal pocas veces. |
| **Tecnologías de apoyo** | **Lectura en voz alta** (función de texto a voz del celular) para los textos largos; **zoom y tamaño de letra** un poco más grandes; en el computador, el **corrector ortográfico** del navegador. No usa lector de pantalla completo. |
| **Frustraciones** | Párrafos largos sin títulos; no saber en qué página está ni cómo volver; enlaces que dicen «Clic aquí» o «Ver más» sin decir a dónde llevan; mensajes como «Formulario inválido»; tener que recordar lo que leyó en otra página; que el formulario se borre. |
| **Frase (hipotética)** | «Yo solo quiero saber qué tengo que llevar.» |

**Barreras previstas en `antes/`**

| Código | Barrera para Valentina |
|---|---|
| E13 | Todo el trámite del certificado en un solo párrafo justificado de unas 200 palabras: el costo y el plazo quedan escondidos a mitad del texto. |
| E14 | Sin migas de pan ni página actual marcada: no sabe dónde está ni cómo volver al catálogo. |
| E09 | Enlaces «Clic aquí» y «Ver más»: no sabe a dónde la llevan. |
| E07 | Todas las pestañas se titulan «Inicio»: con varias abiertas no distingue cuál es cuál. |
| E11 | Carrusel automático: el movimiento la distrae mientras lee. |
| E17 | «Formulario inválido» sin decir qué corregir, y se borran los datos. |
| E18 | La sesión expira sin aviso mientras lee y relee las instrucciones. |

---

## Cómo responde `despues/` a cada persona (resumen)

Este cuadro solo señala qué corrección ya implementada atiende cada barrera. La trazabilidad completa persona → necesidad → decisión → vista del prototipo se hace en **B3**.

| Persona | Corrección en `despues/` que la atiende | Códigos |
|---|---|---|
| Rosalba | Contraste mínimo 4.5:1, diseño adaptable sin desplazamiento horizontal, banner estático, etiquetas visibles, «(obligatorio)» en texto, aviso de sesión, confirmación con radicado; botones «Aumentar texto» y «Alto contraste» | E04, E08, E10, E11, E15–E19 |
| Hernán | Submenú con botón operable con teclado, foco visible amarillo de 3 px, enlace para saltar al contenido, acordeón nativo, sesión de 20 minutos que se renueva sin borrar, datos conservados al corregir, enlaces con formato y tamaño; objetivos de clic de 44 × 44 px | E03, E05, E06, E17, E18, E20, E21 |
| Valentina | Trámite en secciones con costo y tiempo destacados, migas de pan, enlaces descriptivos, títulos de pestaña únicos, banner estático, mensajes de error que dicen cómo corregir, resumen de errores con enlaces | E07, E09, E11, E13, E14, E17 |

## Fuentes usadas para construir las proto-personas

- Contenido del portal: [`despues/tramites.html`](../../despues/tramites.html), [`despues/tramite-certificado-residencia.html`](../../despues/tramite-certificado-residencia.html), [`despues/faq.html`](../../despues/faq.html) y [`despues/accesibilidad.html`](../../despues/accesibilidad.html) (público que nombra: «lectores de pantalla, solo el teclado, ampliación de pantalla o celular»).
- Catálogo de errores: [`documentacion/cambios-antes-despues.md`](../cambios-antes-despues.md).
- Persona previa: [`documentacion/usuarios/persona.md`](../usuarios/persona.md).
- Documentación externa sobre perfiles de discapacidad y tecnologías de apoyo: `[completar: fuente consultada, con URL y fecha de consulta, si se usó alguna]`.

Ver también: [B2: mapas de empatía y escenarios](B2_empatia_escenarios.md).
