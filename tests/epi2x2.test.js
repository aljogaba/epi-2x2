// Ejecutar con:  node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const load = (rel, name) =>
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", rel), "utf8") + `;${name}`);
const Epi2x2 = load("js/modules/epi2x2.js", "Epi2x2");
const EpiFormatters = load("js/utils/formatters.js", "EpiFormatters");

const close = (actual, expected, tol = 1e-4) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${actual} no está cerca de ${expected}`);

test("caso 15/35/45/5 con la fórmula log-Wald (valores de docs/validation.md, verificados con scipy)", () => {
  // Esta prueba NO lee data/examples.json: esos valores son documentales y pueden provenir del Excel fuente.
  const r = Epi2x2.calculate({ a: 15, b: 35, c: 45, d: 5 });
  close(r.rr, 0.3333); close(r.or, 0.0476); close(r.ra, -0.6);
  const esperado = [
    [r.rrCi95, 0.2161, 0.5141], [r.rrCi99, 0.1886, 0.5891],
    [r.orCi95, 0.0158, 0.1437], [r.orCi99, 0.0112, 0.2033]
  ];
  for (const [ci, low, high] of esperado) { close(ci.low, low); close(ci.high, high); }
});

test("tabla simétrica: RR = OR = 1, RA = 0, chi² = 0, p = 1", () => {
  const r = Epi2x2.calculate({ a: 50, b: 50, c: 50, d: 50 });
  close(r.rr, 1); close(r.or, 1); close(r.ra, 0); close(r.chiSquare.value, 0); close(r.chiSquare.pValue, 1);
});

test("chi² de Pearson coincide con scipy (referencia independiente)", () => {
  const r = Epi2x2.calculate({ a: 12, b: 114, c: 110, d: 8 });
  close(r.chiSquare.value, 170.7409, 1e-3);
  assert.ok(Math.abs(r.chiSquare.pValue / 5.097e-39 - 1) < 1e-3);
});

test("valor p con una tabla cercana al umbral (referencia scipy: 3.9216 / 0.04767)", () => {
  const r = Epi2x2.calculate({ a: 20, b: 80, c: 10, d: 90 });
  close(r.chiSquare.value, 3.9216, 1e-3);
  close(r.chiSquare.pValue, 0.04767, 1e-5);
  assert.equal(r.chiSquare.significant05, true);
});

test("celda cero: con corrección suma 0.5 y calcula; sin corrección no inventa valores", () => {
  const con = Epi2x2.calculate({ a: 0, b: 10, c: 5, d: 20 }, { useCorrection: true });
  assert.equal(con.corrected, true);
  close(con.rr, 0.2149); close(con.or, 0.1775);
  const sin = Epi2x2.calculate({ a: 0, b: 10, c: 5, d: 20 }, { useCorrection: false });
  assert.equal(sin.corrected, false);
  assert.ok(!Number.isFinite(sin.rrCi95.low));
  // Pearson usa siempre los conteos originales
  close(con.chiSquare.value, sin.chiSquare.value, 1e-12);
});

test("margen nulo: chi² no calculable", () => {
  const r = Epi2x2.calculate({ a: 0, b: 0, c: 5, d: 5 });
  assert.equal(r.chiSquare.valid, false);
});

test("entradas no numéricas no producen resultados engañosos", () => {
  const r = Epi2x2.calculate({ a: NaN, b: NaN, c: NaN, d: NaN });
  assert.equal(r.chiSquare.valid, false);
  assert.ok(Number.isNaN(r.rr) && Number.isNaN(r.or));
});

test("escapeHtml neutraliza etiquetas HTML y comillas", () => {
  const out = EpiFormatters.escapeHtml(`<img src=x onerror="alert(1)"> & 'x'`);
  assert.ok(!out.includes("<") && !out.includes(">") && !out.includes('"'));
  assert.equal(out, "&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &#39;x&#39;");
});
