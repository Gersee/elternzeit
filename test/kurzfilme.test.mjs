// Kurzfilme: Jeder lässt sich von Anfang bis Ende zeichnen, erste Male kommen einmal, und alte Spielstände holen nichts nach
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
let roh = null; globalThis.localStorage = { getItem: (k) => k === 'elternzeit-spielstand' ? roh : null, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; globalThis.scrollTo = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
globalThis.devicePixelRatio = 1; globalThis.requestAnimationFrame = (f) => setImmediate(() => f(uhr += 50)); let uhr = performance.now();
const Z = await import('../js/zustand.js'), { default: filme, erste } = await import('../daten/kurzfilme.js'), { slapstick, FORMEN } = await import('../js/slapstick.js'), { BUEHNE, erstesMal, absurdFilm } = await import('../js/film.js');
const { default: quests } = await import('../daten/quests/index.js'), { iconNamen } = await import('../js/icons.js'), { toene } = await import('../js/ton.js');
const figur = (name, w) => Z.saubereFigur({ name, w }), spiel = (tag = '7') => { Z.G.S = Z.neu(figur('Aylin', true), figur('Emre', false), figur('Juna', true)); Z.G.S.kap = Z.G.S.plan.indexOf(tag); Z.G.kapitel = Z.tagDaten(); return Z.G.S; };

test('Zwölf absurde Situationen, fünf erste Male und das Herz haben einen Film', () => {
  assert.equal(filme.filter((f) => f.zu).length, 12); for (const f of filme.filter((f) => f.zu)) assert.ok(quests.find((q) => q.id === f.zu)?.unmoeglich, f.zu);
  for (const id in erste) assert.ok(filme.some((f) => f.id === 'erst_' + id), id); for (const id of ['herz_leer', 'herz_voll']) assert.ok(filme.some((f) => f.id === id));
  assert.equal(new Set(filme.map((f) => f.id)).size, filme.length);
});
test('Alle Filme sind kurz und benutzen nur, was es gibt', () => {
  for (const f of filme) {
    assert.ok(f.kurz && f.titel, f.id); assert.ok(f.szenen.reduce((n, s) => n + s.dauer, 0) <= 7.1, f.id);
    for (const s of f.szenen) {
      assert.ok(BUEHNE[s.buehne], f.id); for (const [t, n] of s.toene || []) { assert.ok(toene.includes(n), `${f.id}: ${n}`); assert.ok(t < s.dauer); }
      for (const a of s.bild) { assert.ok(a.wer || iconNamen.includes(a.icon) || FORMEN[a.form], `${f.id}: ${a.icon || a.form}`); for (const l of [a.weg, a.wert, a.gesicht, a.schaut, a.neigt, a.teil, s.zoom, s.texte, s.toene]) if (l) l.reduce((v, [t]) => { assert.ok(t >= v, `${f.id}: Zeiten nicht der Reihe nach`); return t; }, -1); }
    }
  }
});
test('Jeder Film lässt sich zu jeder Zeit zeichnen, mit Baby und mit großem Kind', () => {
  for (const tag of ['1', '5', '13']) { spiel(tag); for (const f of filme) for (const s of f.szenen) for (let t = 0; t <= s.dauer; t += 0.1) {
    const zahlen = []; const x = new Proxy({}, { get: (_, k) => (...a) => { zahlen.push(...a.filter((n) => typeof n === 'number')); return k; }, set: (_, k, v) => { if (typeof v === 'number') zahlen.push(v); return true; } });
    slapstick(x, s, t, { p: () => {}, B: 195, H: 420, boden: 244, ruhig: false, buehne: () => {} }); assert.ok(zahlen.length && zahlen.every(Number.isFinite), `${f.id} bei ${t}: ${zahlen.filter((n) => !Number.isFinite(n))}`);
  } }
});
test('Erste Male: einmal pro Spiel, höchstens eines am Tag, absurde Situation mit Film geht vor', async () => {
  const S = spiel(); S.quests = []; assert.equal(await erstesMal('kita'), true); assert.equal(await erstesMal('kita'), false); assert.equal(await erstesMal('wut'), false, 'nicht zwei am Tag'); assert.deepEqual(S.filme, ['kita']);
  S.tag = Z.tagLeer(); S.quests = [{ id: 'banane', ab: 900 }]; assert.ok(absurdFilm('banane')); assert.equal(await erstesMal('wut'), false); S.quests = [{ id: 'china', ab: 900 }]; assert.equal(await erstesMal('wut'), true); assert.deepEqual(S.filme, ['kita', 'wut']);
  assert.equal(Z.G.halt, 0);
});
test('Alte Spielstände: Was vorbei ist, wird nicht nachgeholt, Neues kommt noch', async () => {
  const ordner = new URL('spielstaende/', import.meta.url), lade = (o) => { roh = JSON.stringify(o); return Z.laden(); };
  for (const d of (await readdir(ordner)).filter((x) => x.endsWith('.json'))) { const alt = JSON.parse(await readFile(new URL(d, ordner), 'utf8')); delete alt.filme; const s = lade(alt); for (const id of ['kita', 'spielplatz', 'wut']) assert.ok(s.filme.includes(id), `${d}: ${id}`); assert.ok(!s.filme.includes('date')); }
  const jung = spiel('2'); delete jung.filme; assert.deepEqual(lade(jung).filme, []); jung.fertig = ['t_x', 'date_fieber']; assert.deepEqual(lade(jung).filme, ['tagesquest', 'date']);
  for (const mist of [7, ['__proto__', 'gibtsnicht', 3, 'wut', 'wut']]) { const s = lade({ ...jung, filme: mist }); assert.ok(s.filme.every((x) => Object.hasOwn(erste, x))); } roh = null;
});
