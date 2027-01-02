// „Probieren“ macht länger satt, „Mut“ lässt Nähe länger reichen: je Kind einzeln, und die Anzeige nennt dieselbe Zahl.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
let roh = null; globalThis.localStorage = { getItem: (k) => k === 'elternzeit-spielstand' ? roh : null, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), K = await import('../js/kinder.js'), { brauchtFaktor } = await import('../js/spiel.js'), { wirkungVon } = await import('../js/wirkung.js'), { default: cfg } = await import('../daten/einstellungen.js');
const f = (name) => ({ name, w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }), lv = (n) => cfg.levelXp[n - 1], nah = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} statt ${b}`);

test('Jedes Level macht 3 % langsamer hungrig, jedes Kind für sich', () => {
  const s = Z.G.S = Z.neu(f('A'), f('B'), f('C')); s.babys = [Z.geschwisterkind(f('D'), 3)]; const [a, b] = K.kinder();
  s.kxp.essen = lv(10); s.kxp.mut = lv(1); s.babys[0].kxp.essen = lv(4); s.babys[0].kxp.mut = lv(6); s.kxp.albern = lv(10); s.babys[0].kxp.albern = lv(2);
  nah(brauchtFaktor(a, 'hunger'), 0.7); nah(brauchtFaktor(b, 'hunger'), 0.88); nah(brauchtFaktor(a, 'naehe'), 0.97); nah(brauchtFaktor(b, 'naehe'), 0.82);
  nah(brauchtFaktor(a, 'luft'), 0.7); nah(brauchtFaktor(b, 'luft'), 0.94);
  for (const k of ['windel', 'muede']) assert.equal(brauchtFaktor(a, k), 1, k);
  assert.deepEqual(wirkungVon('kind:essen', 10), [['Wird hungrig', '30 % langsamer']]);
});
test('Gilt sofort in allen alten Spielständen, der gelernte Wert bleibt', async () => {
  const ordner = new URL('./spielstaende/', import.meta.url);
  for (const d of (await readdir(ordner)).filter((d) => d.endsWith('.json'))) { roh = await readFile(new URL(d, ordner), 'utf8'); const s = Z.laden(); assert.ok(s, d); Z.G.S = s; const j = JSON.parse(roh); assert.equal(s.kxp.essen, j.kurve ? j.kxp.essen : Z.punkteUmrechnen(j.kxp.essen, cfg.levelXpFrueher[1]), d); for (const q of K.kinder()) { const x = brauchtFaktor(q, 'hunger'); assert.ok(x >= 0.7 - 1e-9 && x < 1, `${d}: ${x}`); } }
});
