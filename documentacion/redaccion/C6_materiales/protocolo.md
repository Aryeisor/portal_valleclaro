# C6: protocolo de la prueba con usuarios

> Documento de preparación. **No contiene resultados.** Los resultados reales, anónimos, irán en `documentacion/redaccion/C6_anexo_resultados.md` (hilo H7) después de las sesiones.

## 1. Objetivo

Comprobar si personas reales pueden completar, **sin ayuda**, cuatro tareas clave en la versión corregida del portal (`despues/`), y medir para cada tarea la **tasa de éxito**, el **tiempo**, el **número de errores** y la **satisfacción** (SEQ por tarea y SUS al final). Las observaciones sirven para detectar barreras que la auditoría técnica no encontró.

## 2. Versión probada

| Dato | Valor |
|---|---|
| URL | https://aryeisor.github.io/portal_valleclaro/despues/ |
| Commit congelado (`despues/ congelado`) | `[completar con el hash que avise Miguel]` |
| Fecha en que se confirmó que GitHub Pages sirve ese commit | `[completar]` |
| Navegador y versión | `[completar, por ejemplo Chrome NNN]` |
| Sistema operativo y tamaño de ventana | `[completar]` |

**Regla:** las tres sesiones se hacen sobre el **mismo commit**. Si Miguel publica un cambio en `despues/` en medio de las sesiones, se anota aquí y en los resultados.

## 3. Participantes

| Aspecto | Definición |
|---|---|
| Número | **Mínimo 3**, identificados solo como **P1, P2 y P3** (P4, P5 si hay más) |
| Perfil buscado | Personas mayores de edad, reales, que **no** participaron en el desarrollo del portal. Ideal: perfiles distintos (por ejemplo, un adulto mayor, alguien con gafas o baja visión, alguien con poca práctica con el computador). |
| Exclusiones | Integrantes del equipo (Miguel, Dani, Cristhian) **no** cuentan como participantes. |
| Datos que se registran | Código (P1–P3), rango de edad (por ejemplo «18–29», «60 o más»), frecuencia de uso de internet, si usa gafas o alguna tecnología de apoyo (solo si la persona lo quiere decir), resultados por tarea, citas textuales sin nombre. |
| Datos que **no** se registran | Nombre, documento, correo, teléfono, edad exacta, rostro, voz. |
| Si no se consiguen 3 | Se declara tal cual en los resultados (ítem parcial). **No** se completa con datos inventados. |

**Limitación conocida:** las tareas se basan en las proto-personas de B1 (baja visión, discapacidad motora y cognitiva). Si los participantes no tienen esas condiciones, la prueba mide usabilidad general y **no** reemplaza una prueba con personas con discapacidad.

## 4. Duración y entorno

- **Duración:** 20 a 25 minutos por participante.
- **Lugar:** sitio tranquilo, sin interrupciones. `[completar: lugar]`
- **Equipo:** el mismo computador, navegador y tamaño de ventana para todos; zoom al 100 % al empezar.
- **Entre participantes:** cerrar pestañas, vaciar la carpeta de descargas, borrar el historial de la sesión anterior y, en `despues/`, pulsar «Restablecer texto» y desactivar «Alto contraste».
- **Materiales:** cronómetro, [guion de tareas](guion_tareas.md), tarjetas de datos ficticios impresas, [consentimiento](consentimiento_en_blanco.md) (dos copias: una para el participante), [hoja de observación](hoja_observacion.md) y [cuestionarios](cuestionarios.md).
- **Grabación:** opcional, **solo de la pantalla del navegador** y solo si el participante lo autoriza en el consentimiento. Las grabaciones **no** se suben al repositorio.

## 5. Roles

| Rol | Quién | Qué hace |
|---|---|---|
| Moderador | `[completar, por ejemplo Dani]` | Lee el guion y las tareas, entrega las tarjetas, no ayuda durante la tarea. |
| Observador | `[completar]` | Cronometra, cuenta errores, anota citas textuales y dónde se traba la persona. |

Si solo hay una persona del equipo, cumple los dos roles y lo declara en los resultados.

## 6. Tareas

Tomadas de los escenarios de [B2](../B2_empatia_escenarios.md#3-tareas-candidatas-para-la-prueba-con-usuarios-c6). Todas empiezan en `index.html` de `despues/`.

| Tarea | Escenario | Lo que se mide |
|---|---|---|
| T1 | V1: costo, tiempo y requisitos del certificado de residencia | Encontrar información en la página de trámite |
| T2 | R1: radicar una queja por una lámpara dañada | Completar el formulario PQRS y entender la confirmación |
| T3 | H2: descargar el formato de permiso de espacio público y decir su tamaño | Encontrar un documento y su tamaño |
| T4 | V2: radicar una petición y corregir el correo mal escrito | Recuperarse de un error en el formulario |

El texto exacto, el criterio de éxito y el tiempo máximo de cada tarea están en [guion_tareas.md](guion_tareas.md). Si la sesión pasa de 25 minutos, se omite T4 y se anota.

## 7. Qué se mide

| Métrica | Cómo se registra | Cómo se calcula después (H7) |
|---|---|---|
| **Éxito** | Sí / Parcial / No por tarea | Tasa de éxito por tarea y global = tareas exitosas ÷ tareas intentadas. «Parcial» se informa aparte (no cuenta como éxito). |
| **Tiempo** | Segundos, desde que el participante termina de oír la tarea hasta que da la respuesta o ve el resultado | Media y rango (mínimo–máximo) por tarea |
| **Errores** | Número por tarea, según la definición del guion | Total y media por tarea |
| **Satisfacción por tarea** | SEQ (1 a 7) justo después de cada tarea | Media por tarea |
| **Satisfacción global** | SUS (10 ítems, 1 a 5) al final | Puntuación SUS por participante (0–100) y media |
| **Observaciones** | Citas textuales y obstáculos, en la hoja de observación | Se citan tal cual, sin nombre |

**Escala de éxito:**
- **Sí:** completa la tarea sin ayuda, dentro del tiempo máximo y con el resultado correcto.
- **Parcial:** llega al resultado, pero con ayuda del moderador o pasado el tiempo máximo.
- **No:** abandona o da un resultado equivocado.

## 8. Procedimiento

1. Bienvenida, explicación y consentimiento firmado (4 min).
2. Preguntas de perfil anónimas (1 min).
3. T1 + SEQ (2 min).
4. T2 + SEQ (6 min).
5. T3 + SEQ (2 min).
6. T4 + SEQ (6 min).
7. Cuestionario SUS (3 min).
8. Pregunta abierta y cierre (2 min).

## 9. Ética y manejo de datos

- El consentimiento se firma **antes** de empezar. Sin consentimiento firmado, no hay sesión.
- Los consentimientos firmados y las grabaciones se guardan **fuera del repositorio** (`[completar: dónde, por ejemplo carpeta en papel del equipo]`) y se muestran a la docente si los pide.
- En el repositorio solo van las plantillas en blanco y los resultados anónimos (P1–P3).
- Base: Ley 1581 de 2012 (protección de datos personales). Ver [consentimiento_en_blanco.md](consentimiento_en_blanco.md).

## 10. Relación con documentos anteriores

[`documentacion/usuarios/plan-prueba.md`](../../usuarios/plan-prueba.md) es un diseño previo que comparaba `antes/` y `despues/` con tres tareas. Este protocolo es el que se aplica para el ítem C6 y prueba **solo la versión congelada de `despues/`**. `[decidir con el equipo: si también se quiere comparar con antes/, agregar una segunda ronda y ajustar la duración]`
