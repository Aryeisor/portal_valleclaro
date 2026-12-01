# Anexo C5: cálculo de contraste con la fórmula de WCAG 2.1

**Ítem C5:** 4 pares de color (2 de texto normal, 1 de texto grande y 1 de componente de interfaz), con la fórmula, la sustitución paso a paso y la comparación con el umbral AA.
**Criterios:** WCAG 2.1 · 1.4.3 Contraste mínimo (AA) · 1.4.11 Contraste de componentes no textuales (AA).
**Versión revisada:** repositorio en el commit `41e0e74` (`despues/` sin cambios desde `d6e7de0`). Hash congelado confirmado por Miguel: `[completar]`.
**Verificación del cálculo:** [`auditoria/calculo_contraste.mjs`](../../auditoria/calculo_contraste.mjs) (`node auditoria/calculo_contraste.mjs`). Los valores de este anexo son los que imprime el script.
**Ampliación:** la tabla con los 44 pares del sitio está en [`documentacion/calculo-contraste.md`](../calculo-contraste.md).

Todos los colores salen del CSS real. Además, el 2026-12-01 se comprobó con Playwright, leyendo el estilo calculado (`getComputedStyle`) en una copia local del repositorio, que el navegador pinta esos colores en esos elementos. Esa comprobación local solo confirma qué colores se usan; la evidencia del ítem son las capturas de Colour Contrast Analyser de la sección 6.

---

## 1. Fórmula

**Paso 1. Normalizar** cada canal (R, G, B) de 0–255 a 0–1:

  s = valor / 255

**Paso 2. Linealizar** cada canal:

  si s ≤ 0.03928 → c = s / 12.92
  si s > 0.03928 → c = ((s + 0.055) / 1.055)^2.4

**Paso 3. Luminancia relativa** (con los canales ya linealizados):

  L = 0.2126 · R + 0.7152 · G + 0.0722 · B

**Paso 4. Razón de contraste** (L1 = luminancia del color más claro, L2 = la del más oscuro):

  razón = (L1 + 0.05) / (L2 + 0.05)

**Umbrales AA:**

| Elemento | Mínimo AA | Criterio |
|---|---|---|
| Texto normal | 4.5:1 | 1.4.3 |
| Texto grande (≥ 24 px, o ≥ 18.66 px en negrita) | 3:1 | 1.4.3 |
| Componentes de interfaz (bordes de campos, foco, estados) | 3:1 | 1.4.11 |

**Redondeo:** cada valor se muestra con 6 decimales, pero el script calcula con todos. Por eso, al sumar a mano los productos ya redondeados, la sexta cifra puede variar en 1 (por ejemplo, 0.474078 en lugar de 0.474079). La razón final no cambia.

**Dato que se repite:** el blanco `#FFFFFF` tiene R = G = B = 255, s = 1 y c = ((1 + 0.055) / 1.055)^2.4 = 1, así que **L(blanco) = 1.000000**.

**Atajo para grises:** cuando R = G = B, los tres canales linealizados son iguales y 0.2126 + 0.7152 + 0.0722 = 1, así que L es igual al canal linealizado.

---

## 2. Par 1 · Texto normal: texto general de la página

| | Antes | Después |
|---|---|---|
| Colores | `#AAAAAA` sobre `#FFFFFF` | `#1A1A1A` sobre `#FFFFFF` |
| Dónde | `antes/css/estilos.css`, línea 20 (`body { color: #AAAAAA; }`), fondo en la línea 18 | `despues/css/base.css`, línea 15 (`--color-texto: #1A1A1A`) aplicada en la línea 61 (`body`) |
| Tamaño | 14 px, normal | 16 px (1rem), normal |
| Error del catálogo | E04 | E04 corregido |

### Antes: `#AAAAAA` sobre `#FFFFFF`

| Paso | `#AAAAAA` (R = G = B = 170) |
|---|---|
| 1. s | 170 / 255 = 0.666667 |
| 2. c (s > 0.03928) | ((0.666667 + 0.055) / 1.055)^2.4 = 0.684044^2.4 = 0.401978 |
| 3. L (gris) | 0.401978 |

Razón = (1.000000 + 0.05) / (0.401978 + 0.05) = 1.050000 / 0.451978 = **2.3231:1**
Umbral: 4.5:1 → **No cumple.**

### Después: `#1A1A1A` sobre `#FFFFFF`

| Paso | `#1A1A1A` (R = G = B = 26) |
|---|---|
| 1. s | 26 / 255 = 0.101961 |
| 2. c (s > 0.03928) | ((0.101961 + 0.055) / 1.055)^2.4 = 0.148778^2.4 = 0.010330 |
| 3. L (gris) | 0.010330 |

Razón = (1.000000 + 0.05) / (0.010330 + 0.05) = 1.050000 / 0.060330 = **17.4043:1**
Umbral: 4.5:1 → **Cumple** (también AAA, 7:1).

---

## 3. Par 2 · Texto normal: enlaces

| | Antes | Después |
|---|---|---|
| Colores | `#4FC3F7` sobre `#FFFFFF` | `#1F4E79` sobre `#FFFFFF` |
| Dónde | `antes/css/estilos.css`, línea 29 (`a { color: #4FC3F7; text-decoration: none; }`) | `despues/css/base.css`, línea 11 (`--color-primario: #1F4E79`) aplicada en la línea 73 (`a`) |
| Ejemplo en pantalla | «Clic aquí» de los accesos rápidos de `antes/index.html` (línea 79), 14 px | Enlaces del contenido de `despues/index.html`, 16 px, subrayados |
| Error del catálogo | E04 | E04 corregido |

### Antes: `#4FC3F7` sobre `#FFFFFF`

| Paso | R = 79 | G = 195 | B = 247 |
|---|---|---|---|
| 1. s | 79 / 255 = 0.309804 | 195 / 255 = 0.764706 | 247 / 255 = 0.968627 |
| 2. c | ((0.309804 + 0.055) / 1.055)^2.4 = 0.078187 | ((0.764706 + 0.055) / 1.055)^2.4 = 0.545724 | ((0.968627 + 0.055) / 1.055)^2.4 = 0.930111 |

3. L = 0.2126 · 0.078187 + 0.7152 · 0.545724 + 0.0722 · 0.930111 = 0.016623 + 0.390302 + 0.067154 = **0.474079**

Razón = (1.000000 + 0.05) / (0.474079 + 0.05) = 1.050000 / 0.524079 = **2.0035:1**
Umbral: 4.5:1 → **No cumple.**

### Después: `#1F4E79` sobre `#FFFFFF`

| Paso | R = 31 | G = 78 | B = 121 |
|---|---|---|---|
| 1. s | 31 / 255 = 0.121569 | 78 / 255 = 0.305882 | 121 / 255 = 0.474510 |
| 2. c | ((0.121569 + 0.055) / 1.055)^2.4 = 0.013702 | ((0.305882 + 0.055) / 1.055)^2.4 = 0.076185 | ((0.474510 + 0.055) / 1.055)^2.4 = 0.191202 |

3. L = 0.2126 · 0.013702 + 0.7152 · 0.076185 + 0.0722 · 0.191202 = 0.002913 + 0.054488 + 0.013805 = **0.071206**

Razón = (1.000000 + 0.05) / (0.071206 + 0.05) = 1.050000 / 0.121206 = **8.6630:1**
Umbral: 4.5:1 → **Cumple.**

---

## 4. Par 3 · Texto grande: «10 % de descuento» en el banner de inicio

| | Después |
|---|---|
| Colores | `#F9A825` sobre `#1F4E79` |
| Dónde | `despues/css/componentes.css`, línea 327 (`.banner-texto .resaltado { color: var(--color-foco); }`, con `--color-foco: #F9A825` en `base.css`, línea 18), sobre el fondo del banner en la línea 312 (`background: var(--color-primario)`) |
| Elemento | `<span class="resaltado">` dentro del `h2` del banner, `despues/index.html`, línea 83 |
| Tamaño | `h2` en negrita (700). Medido el 2026-12-01: **22.4 px** con 320 px de ancho de ventana y **35.2 px** con 1280 px (`clamp()` de `componentes.css`, líneas 323 y 347). Como es negrita y supera 18.66 px, cuenta como **texto grande** |
| En `antes/` | No hay par equivalente: el mensaje del banner estaba dibujado dentro de la imagen (E10), así que no tiene color de CSS que medir |

| Color | Paso | R | G | B |
|---|---|---|---|---|
| `#F9A825` | valores | 249 | 168 | 37 |
| | 1. s | 0.976471 | 0.658824 | 0.145098 |
| | 2. c | ((0.976471 + 0.055) / 1.055)^2.4 = 0.947307 | ((0.658824 + 0.055) / 1.055)^2.4 = 0.391572 | ((0.145098 + 0.055) / 1.055)^2.4 = 0.018500 |
| `#1F4E79` | 2. c | 0.013702 | 0.076185 | 0.191202 (calculado en el par 2) |

3. L(`#F9A825`) = 0.2126 · 0.947307 + 0.7152 · 0.391572 + 0.0722 · 0.018500 = 0.201397 + 0.280052 + 0.001336 = **0.482786**
 L(`#1F4E79`) = **0.071206** (par 2)

Razón = (0.482786 + 0.05) / (0.071206 + 0.05) = 0.532786 / 0.121206 = **4.3957:1**
Umbral texto grande: 3:1 → **Cumple.**

**Por qué se eligió este par:** es el más justo del sitio. Con 4.40:1 **no cumpliría como texto normal** (4.5:1); cumple solo porque es texto grande en negrita. Si ese amarillo se usara alguna vez en texto de tamaño normal, fallaría.

---

## 5. Par 4 · Componente de interfaz: borde de los campos del formulario PQRS

| | Antes | Después |
|---|---|---|
| Colores | `#DDDDDD` sobre `#FFFFFF` | `#6B7785` sobre `#FFFFFF` |
| Dónde | `antes/css/estilos.css`, línea 114 (`border: 1px solid #DDDDDD`); se ve en los campos que no son obligatorios, por ejemplo «Teléfono» (`antes/pqrs.html`, línea 113) | `despues/css/base.css`, línea 22 (`--color-borde: #6B7785`) aplicada en `despues/css/formularios.css`, línea 63 (`border: 2px solid var(--color-borde)`) |
| Grosor medido | 1 px | 2 px |
| Criterio | 1.4.11 (borde que identifica el campo) | 1.4.11 |

### Antes: `#DDDDDD` sobre `#FFFFFF`

| Paso | `#DDDDDD` (R = G = B = 221) |
|---|---|
| 1. s | 221 / 255 = 0.866667 |
| 2. c | ((0.866667 + 0.055) / 1.055)^2.4 = 0.723055 |
| 3. L (gris) | 0.723055 |

Razón = (1.000000 + 0.05) / (0.723055 + 0.05) = 1.050000 / 0.773055 = **1.3582:1**
Umbral componentes: 3:1 → **No cumple.** El campo casi no se distingue del fondo.

> Nota: en `antes/` los campos obligatorios tienen el borde rojo `#E53935` (línea 121, error E16), que es otro problema (el obligatorio se marca solo con color). Este par mide el borde normal de un campo.

### Después: `#6B7785` sobre `#FFFFFF`

| Paso | R = 107 | G = 119 | B = 133 |
|---|---|---|---|
| 1. s | 0.419608 | 0.466667 | 0.521569 |
| 2. c | ((0.419608 + 0.055) / 1.055)^2.4 = 0.147027 | ((0.466667 + 0.055) / 1.055)^2.4 = 0.184475 | ((0.521569 + 0.055) / 1.055)^2.4 = 0.234551 |

3. L = 0.2126 · 0.147027 + 0.7152 · 0.184475 + 0.0722 · 0.234551 = 0.031258 + 0.131937 + 0.016935 = **0.180129**

Razón = (1.000000 + 0.05) / (0.180129 + 0.05) = 1.050000 / 0.230129 = **4.5627:1**
Umbral componentes: 3:1 → **Cumple.**

---

## 6. Tabla resumen

| Par | Tipo | Texto o borde / fondo | Versión | Razón | Umbral AA | Resultado |
|---|---|---|---|---|---|---|
| 1 | Texto normal | `#AAAAAA` / `#FFFFFF` | antes | 2.32:1 | 4.5:1 | No cumple |
| 1 | Texto normal | `#1A1A1A` / `#FFFFFF` | después | 17.40:1 | 4.5:1 | Cumple |
| 2 | Texto normal | `#4FC3F7` / `#FFFFFF` | antes | 2.00:1 | 4.5:1 | No cumple |
| 2 | Texto normal | `#1F4E79` / `#FFFFFF` | después | 8.66:1 | 4.5:1 | Cumple |
| 3 | Texto grande | `#F9A825` / `#1F4E79` | después | 4.40:1 | 3:1 | Cumple |
| 4 | Componente | `#DDDDDD` / `#FFFFFF` | antes | 1.36:1 | 3:1 | No cumple |
| 4 | Componente | `#6B7785` / `#FFFFFF` | después | 4.56:1 | 3:1 | Cumple |

Tres pares fallan en `antes/` y pasan en `despues/` (1, 2 y 4). Los resultados coinciden con los de [`documentacion/calculo-contraste.md`](../calculo-contraste.md).

## 7. Capturas de Colour Contrast Analyser que debo tomar

Guardarlas en `evidencias/C5/`. En cada una debe verse: el color de primer plano y el de fondo en hexadecimal, la razón que da la herramienta y las casillas de resultado AA (texto normal, texto grande y componentes). Usar el cuentagotas sobre la página pública para que la medición salga del sitio real, no solo de escribir el código del color.

| Archivo | Qué medir | Dónde abrirlo | Razón esperada |
|---|---|---|---|
| `C5_cca_par1_antes.png` | Texto general `#AAAAAA` sobre blanco | `https://aryeisor.github.io/portal_valleclaro/antes/index.html` | 2.3:1 |
| `C5_cca_par1_despues.png` | Texto general `#1A1A1A` sobre blanco | `.../despues/index.html` | 17.4:1 |
| `C5_cca_par2_antes.png` | Enlace «Clic aquí» `#4FC3F7` sobre blanco | `.../antes/index.html` (Accesos rápidos) | 2.0:1 |
| `C5_cca_par2_despues.png` | Enlace `#1F4E79` sobre blanco | `.../despues/index.html` | 8.7:1 |
| `C5_cca_par3_despues.png` | «10 % de descuento» `#F9A825` sobre `#1F4E79` | `.../despues/index.html` (banner) | 4.4:1 |
| `C5_cca_par4_antes.png` | Borde del campo «Teléfono» `#DDDDDD` sobre blanco | `.../antes/pqrs.html` | 1.4:1 |
| `C5_cca_par4_despues.png` | Borde de un campo `#6B7785` sobre blanco | `.../despues/pqrs.html` | 4.6:1 |

El plan pedía `C5_cca_par1.png` … `C5_cca_par4.png`. Como tres pares tienen versión antes y después, se propone un archivo por versión con el sufijo `_antes` o `_despues`, según la convención de `evidencias/README.md`. Si solo se toma una captura por par, usar la del «después» y la del «antes» del par 1.

Fecha de las capturas: `[completar]` · Versión de Colour Contrast Analyser: `[completar]`.

## 8. Cómo reproducirlo en vivo (sustentación)

1. Abrir `documentacion/redaccion/C5_anexo_contraste.md` y escoger un par (el 1 es el más fácil porque es gris: un solo canal).
2. Hacer la cuenta a mano o en la calculadora: s = valor/255 → linealizar → L → razón.
3. Correr `node auditoria/calculo_contraste.mjs` y mostrar que da lo mismo.
4. Abrir la página pública con Colour Contrast Analyser y medir el mismo par.

---

*Se usó Claude como apoyo para preparar este anexo y el script; los colores, las líneas de código y las razones se verificaron contra el repositorio. Las capturas de Colour Contrast Analyser las toma el equipo.*
