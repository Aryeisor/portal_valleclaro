// C5 · Cálculo de la relación de contraste con la fórmula de WCAG 2.1
// Uso:  node auditoria/calculo_contraste.mjs
// No necesita dependencias. Imprime cada paso con 6 decimales para comparar
// con documentacion/redaccion/C5_anexo_contraste.md.

const UMBRAL = { normal: 4.5, grande: 3, componente: 3 };

// Paso 1 y 2: normalizar el canal (valor/255) y linealizarlo
function linealizar(valor) {
  const s = valor / 255;
  const c = s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  return { s, c };
}

// Paso 3: luminancia relativa
function luminancia(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  const R = linealizar(r), G = linealizar(g), B = linealizar(b);
  const L = 0.2126 * R.c + 0.7152 * G.c + 0.0722 * B.c;
  return { hex, r, g, b, R, G, B, L };
}

// Paso 4: relación de contraste (claro + 0.05) / (oscuro + 0.05)
function relacion(a, b) {
  const la = luminancia(a), lb = luminancia(b);
  const [claro, oscuro] = la.L >= lb.L ? [la, lb] : [lb, la];
  return { claro, oscuro, razon: (claro.L + 0.05) / (oscuro.L + 0.05) };
}

// Comprobaciones de la fórmula: negro/blanco = 21 y un color contra sí mismo = 1
console.assert(Math.abs(relacion('#000000', '#FFFFFF').razon - 21) < 1e-9, 'negro/blanco debe dar 21');
console.assert(relacion('#FFFFFF', '#FFFFFF').razon === 1, 'blanco/blanco debe dar 1');

// Los 4 pares del anexo C5 (colores tomados del CSS real)
const PARES = [
  { par: '1 antes',   tipo: 'normal',     primero: '#AAAAAA', fondo: '#FFFFFF', donde: 'antes/css/estilos.css:20 (body, texto general)' },
  { par: '1 después', tipo: 'normal',     primero: '#1A1A1A', fondo: '#FFFFFF', donde: 'despues/css/base.css:15 y :61 (body, texto general)' },
  { par: '2 antes',   tipo: 'normal',     primero: '#4FC3F7', fondo: '#FFFFFF', donde: 'antes/css/estilos.css:29 (enlaces)' },
  { par: '2 después', tipo: 'normal',     primero: '#1F4E79', fondo: '#FFFFFF', donde: 'despues/css/base.css:11 y :73 (enlaces)' },
  { par: '3 después', tipo: 'grande',     primero: '#F9A825', fondo: '#1F4E79', donde: 'despues/css/componentes.css:327 sobre :312 (banner, «10 % de descuento»)' },
  { par: '4 antes',   tipo: 'componente', primero: '#DDDDDD', fondo: '#FFFFFF', donde: 'antes/css/estilos.css:114 (borde de campos del PQRS)' },
  { par: '4 después', tipo: 'componente', primero: '#6B7785', fondo: '#FFFFFF', donde: 'despues/css/base.css:22 y formularios.css:63 (borde de campos)' },
];

const f = (n) => n.toFixed(6);
const filas = [];
for (const p of PARES) {
  const { claro, oscuro, razon } = relacion(p.primero, p.fondo);
  console.log(`\n=== Par ${p.par}: ${p.primero} sobre ${p.fondo} (${p.tipo}) — ${p.donde}`);
  for (const col of [claro, oscuro]) {
    console.log(`  ${col.hex}  RGB(${col.r}, ${col.g}, ${col.b})`);
    console.log(`    s:  R=${f(col.R.s)}  G=${f(col.G.s)}  B=${f(col.B.s)}`);
    console.log(`    c:  R=${f(col.R.c)}  G=${f(col.G.c)}  B=${f(col.B.c)}`);
    console.log(`    L = 0.2126·${f(col.R.c)} + 0.7152·${f(col.G.c)} + 0.0722·${f(col.B.c)} = ${f(col.L)}`);
  }
  console.log(`  Razón = (${f(claro.L)} + 0.05) / (${f(oscuro.L)} + 0.05) = ${f(claro.L + 0.05)} / ${f(oscuro.L + 0.05)} = ${razon.toFixed(4)}:1`);
  const umbral = UMBRAL[p.tipo];
  const cumple = razon >= umbral;
  console.log(`  Umbral AA (${p.tipo}): ${umbral}:1 → ${cumple ? 'CUMPLE' : 'NO CUMPLE'}`);
  filas.push({ par: p.par, colores: `${p.primero} / ${p.fondo}`, razon: razon.toFixed(2) + ':1', umbral: umbral + ':1', resultado: cumple ? 'Cumple' : 'No cumple' });
}
console.log('\nResumen:');
console.table(filas);
