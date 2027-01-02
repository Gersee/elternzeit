// Die zwölf Minispiele aus 1.14.0, die es nur an einem Ort gibt: gewinnbar, ohne Zutun verloren, mit Übung leichter, und jeder Ort hat sein eigenes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { alles, quote, spiele, BOTS } from './spielbots.mjs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), { DRINNEN, kreuzungen, platz } = await import('../js/drinnenspiele.js'), { UNTERWEGS, FARBEN, kuerzel, gesucht } = await import('../js/unterwegsspiele.js'), { default: orte } = await import('../daten/schauplaetze.js'), { default: tiere } = await import('../daten/zootiere.js');
const ALLE = { ...DRINNEN, ...UNTERWEGS }, fig = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' };
const neu = (tag = '8') => { const s = Z.neu(fig, fig, fig); s.kap = s.plan.indexOf(tag); Z.G.kapitel = Z.tagDaten(s); for (const k in s.kxp) s.kxp[k] = 5; return s; }, nichts = () => () => {}, haelt = () => (s, z) => { z.unten = true; };

test('Zu jedem Spiel gibt es einen simulierten Spieler', () => assert.deepEqual(Object.keys(BOTS).sort(), Object.keys(ALLE).sort()));
for (const art in ALLE) test(`${art}: machbar auf Level 1 und 10, nichts tun oder nur festhalten verliert`, () => {
  neu(); const a = quote(ALLE[art], 1, BOTS[art](), 12), b = quote(ALLE[art], 10, BOTS[art](), 12); assert.ok(a >= 0.5, `Level 1: ${a}`); assert.ok(b >= 0.75, `Level 10: ${b}`);
  assert.equal(quote(ALLE[art], 10, nichts, 5), 0, 'nichts tun'); assert.equal(quote(ALLE[art], 10, haelt, 5), 0, 'nur festhalten');
});
test('Übung zählt: Wer langsam reagiert, schafft es erst mit höherem Level', () => {
  neu(); for (const [art, ...v] of [['glas', 0.55], ['psst', 1.2], ['auge', 0.7, 4], ['zootier', 10, 1, 0.1], ['stiefel', 1, 0.25, 5], ['turm', 0.25], ['sehen', 2.1]]) { const a = quote(ALLE[art], 1, BOTS[art](...v), 12), b = quote(ALLE[art], 10, BOTS[art](...v), 12); assert.ok(b > a + 0.3, `${art}: ${a} → ${b}`); }
});
test('Nur ein Auge: Auf dem Spielplatz geht es auch mit Baby', () => { neu('2'); const t = []; spiele(UNTERWEGS.auge, 5, haelt(), 0, (x) => t.push(x)); assert.ok(t.some((x) => x.includes('knirscht')), t.join()); assert.ok(quote(UNTERWEGS.auge, 5, BOTS.auge(), 8) > 0.5); });
test('Lichterkette: im Kreis kreuzt sich nichts, über Kreuz schon', () => { const k = Array.from({ length: 8 }, (_, i) => ({ x: Math.cos(i / 4 * Math.PI), y: Math.sin(i / 4 * Math.PI) })); assert.equal(kreuzungen(k).length, 0); [k[1], k[4]] = [k[4], k[1]]; assert.ok(kreuzungen(k).length > 0); });
test('Lichterkette: Birnen lassen sich nicht stapeln', () => { const l = [{ x: 85, y: 60 }, { x: 95, y: 60 }, { x: 8, y: 12 }, { x: 8, y: 12 }, { x: 85, y: 60 }]; for (const i of [1, 3, 4]) platz(l, i); for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) assert.ok(Math.hypot(l[i].x - l[j].x, l[i].y - l[j].y) >= 14.9); });
test('Zootiere: tippbar, kurz genug fürs Schild, und der Hinweis verrät den Namen nicht', () => { assert.ok(tiere.length >= 20); assert.equal(new Set(tiere.map((t) => t.name)).size, tiere.length); for (const t of tiere) { assert.match(t.name, /^[A-Za-zÄÖÜäöü]{5,14}$/); assert.ok(t.satz && t.tipp && !t.tipp.toLowerCase().includes(t.name.toLowerCase()), t.name); } });
test('Zootiere: falsche Buchstaben kosten Zeit, richtige bleiben stehen, A gilt auch als Ä', () => {
  neu(); const q = UNTERWEGS.zootier({}, 1, 0), gesagt = [], tick = q.aufbau(() => {}, alles, (t) => gesagt.push(t)), z = { x: 0, y: 0, tasten: new Set(), tipp: null, druck: '', brief: [] }, s = tick.s, g = s.l[0]; g.name = 'Seelöwe'; g.wort = [...'SEELÖWE']; g.zu = new Set([3, 4, 5, 6]);
  tick(0.01, z); assert.ok(z.schreibt); const vor = s.rest; z.brief.push(...'HUND'); tick(0.01, z); assert.ok(s.rest < vor - 1.4); assert.match(gesagt.at(-1), /Seehund/); assert.deepEqual(s.ein.slice(3), ['', '', '', '']);
  z.brief.push(...'LOXX'); tick(0.01, z); assert.deepEqual(s.ein.slice(3), ['L', 'Ö', '', '']); z.brief.push('W', '⌫', 'W', 'E'); tick(0.01, z); assert.ok(s.ok && s.zeigt > 0);
});
test('Zootiere: Zur Wortlänge gibt es fast immer mehrere Tiere, sonst wäre der Hinweis unnötig', () => { const einsam = tiere.filter((t) => !tiere.some((q) => q !== t && q.name.length === t.name.length)); assert.ok(einsam.length <= 2, einsam.map((t) => t.name).join()); });
test('Lichterkette: Mit Querkabeln ist sie lösbar und startet verworren', () => { neu(); for (let i = 0; i < 40; i++) { const s = DRINNEN.kette({}, 1 + i % 10, 0).aufbau(() => {}, alles, () => {}).s, n = s.l.length; assert.ok(s.extra.length >= 2 && s.rest >= n); assert.equal(kreuzungen(s.l.map((_, k) => s.kreis(k)), s.extra).length, 0); } });
test('Autospiel: Farbe und Ding im Satz', () => { assert.equal(gesucht({ farbe: 'rot', ding: 'haus' }), 'ein rotes Haus'); assert.equal(gesucht({ farbe: 'lila', ding: 'auto' }), 'ein lila Auto'); assert.equal(gesucht({ farbe: 'blau', ding: null }), 'blau'); });
test('Autospiel: Die Beschriftung unterscheidet alle Farben', () => assert.equal(new Set(Object.keys(FARBEN).map(kuerzel)).size, Object.keys(FARBEN).length));
test('Jeder Schauplatz hat ein Minispiel, das es nur dort gibt', () => {
  const arten = (o) => { const l = new Set(); JSON.stringify(o, (k, v) => { if (k === 'spiel' && v?.art) l.add(v.art); return v; }); return l; }, je = orte.map((o) => [o.id, arten(o)]);
  for (const [id, l] of je) assert.ok([...l].some((a) => je.every(([x, m]) => x === id || !m.has(a)) && !['schleichen', 'zeitpunkt', 'merken', 'takt', 'suchen'].includes(a)), id);
});
