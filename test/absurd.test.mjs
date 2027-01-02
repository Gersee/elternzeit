// Absurde Situationen: Aufbau, Obergrenze pro Spiel, Nachspiel und alte Spielstände
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
let roh = null; globalThis.localStorage = { getItem: (k) => k === 'elternzeit-spielstand' ? roh : null, setItem(k, v) { if (k === 'elternzeit-spielstand') roh = v; }, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), { default: quests } = await import('../daten/quests/index.js'), { default: nachspiele } = await import('../daten/nachspiele.js'), { default: cfg } = await import('../daten/einstellungen.js');
const { tagesplan } = await import('../js/spiel.js'), { folgeVon } = await import('../js/quests.js'), { iconNamen } = await import('../js/icons.js');
const l = quests.filter((q) => q.unmoeglich), ids = new Set(l.map((q) => q.id)), optionen = (q) => Object.values(q.szenen).flatMap((s) => s.optionen || []);
const figur = (name, w) => Z.saubereFigur({ name, w }), spiel = () => Z.neu(figur('Aylin', true), figur('Emre', false), figur('Juna', true));

test('Die 30 gewünschten Situationen gibt es, jede mit Satz und Bild', () => {
  for (const id of ['sonne_aus', 'mond', 'mond_folgt', 'ampel_gruen', 'laternen_an', 'banane', 'schale_dran', 'haeufchen', 'popel', 'essen_zurueck', 'abbiss', 'kraeuter', 'unsichtbarer_apfel', 'geburtstag_jetzt', 'nicht_auf_dem_foto', 'nachtschule', 'china', 'stau_bitte', 'nicht_anfassen', 'stuhl', 'eis_kalt', 'badeanzug_nass', 'hose_kurz', 'frisbee', 'kaese_loecher', 'loch_mitnehmen', 'bus_fernseher', 'katze_gruss', 'kaninchen', 'waschmaschine', 'kuscheltier']) assert.ok(ids.has(id), id);
  for (const q of l) { assert.ok(q.satz?.includes('„'), q.id); assert.ok(iconNamen.includes(q.icon), `${q.id}: ${q.icon}`); }
});
test('Jede hat einen absurden und einen vernünftigen Weg, und beides hängt auch am Skill', () => {
  for (const q of l) for (const art of [true, false]) { const w = optionen(q).filter((o) => !!o.absurd === art); assert.ok(w.length, `${q.id}: kein ${art ? 'absurder' : 'vernünftiger'} Weg`); }
  for (const q of l) assert.ok(optionen(q).some((o) => o.absurd && (o.probe || o.spiel)) || optionen(q).filter((o) => o.probe || o.spiel).length >= 2, q.id);
});
test('Alles hat Folgen: jeder Ausgang hat ein Nachspiel, kein Eintrag läuft ins Leere', () => {
  assert.deepEqual(Object.keys(nachspiele).sort(), [...ids].sort());
  const erlaubt = new Set([...Object.keys(Z.BEDARF), ...Object.keys(Z.KINDBEDARF), ...Object.keys(Z.VORRAT), 'geld', 'xp', 'kxp']);
  for (const q of l) {
    assert.ok(nachspiele[q.id].sonst, q.id); for (const k of Object.keys(nachspiele[q.id])) assert.ok(k === 'sonst' || q.szenen[k]?.ende, `${q.id}/${k}`);
    for (const [k, s] of Object.entries(q.szenen)) if (s.ende) { const [text, e] = folgeVon(q.id, k); assert.ok(text.length > 40); assert.ok(Object.keys(e).length, `${q.id}/${k}: ohne Folge`); for (const x in e) assert.ok(erlaubt.has(x), `${q.id}/${k}: ${x}`); assert.doesNotMatch(text.replace(/\{(ich|kind|partner|w:[^}]*|p:[^}]*)\}/g, ''), /[{}]/); }
  }
});
test('Höchstens sechs pro Spiel, auch mit Geschwistern, höchstens eine am Tag und nicht immer dieselben', () => {
  const gesehen = new Set(), anzahl = [];
  for (let n = 0; n < 250; n++) {
    const s = spiel(); if (n % 2) s.babys = [Z.geschwisterkind(figur('Theo', false), 3)];
    for (s.kap = 0; s.kap < s.plan.length; s.kap++) {
      Z.G.kapitel = Z.tagDaten(); s.tag = Z.tagLeer(); tagesplan(); const heute = s.quests.filter((q) => ids.has(q.id)); assert.ok(heute.length <= 1);
      for (const q of heute) { assert.ok(!s.absurd.includes(q.id)); s.absurd.push(q.id); s.fertig.push(q.id); gesehen.add(q.id); }
    }
    assert.ok(s.absurd.includes('kuscheltier')); assert.ok(s.absurd.length <= cfg.absurd.max, String(s.absurd.length)); anzahl.push(s.absurd.length);
  }
  assert.equal(cfg.absurd.max, 6); assert.ok(gesehen.size >= 44, String(gesehen.size)); const schnitt = anzahl.reduce((a, b) => a + b) / anzahl.length; assert.ok(schnitt > 4, String(schnitt));
});
test('Alte Stände: Erlebtes zählt mit, nichts geht verloren, volle Stände bekommen keine neue', async () => {
  const ordner = new URL('spielstaende/', import.meta.url);
  for (const d of (await readdir(ordner)).filter((x) => x.endsWith('.json'))) {
    const t = await readFile(new URL(d, ordner), 'utf8'), alt = JSON.parse(t); roh = t; const s = Z.laden(); assert.ok(s, d);
    for (const id of alt.fertig) { assert.ok(s.fertig.includes(id)); if (ids.has(id)) assert.ok(s.absurd.includes(id), `${d}: ${id}`); }
  }
  const s = spiel(); s.fertig = [...ids].filter((id) => id !== 'kuscheltier').slice(0, 8); delete s.absurd; delete s.ausgang; delete s.nachspiel; s.quests = [{ id: [...ids].find((id) => !s.fertig.includes(id) && id !== 'kuscheltier'), ab: 800 }, { id: 'kuscheltier', ab: 1000 }]; roh = JSON.stringify(s);
  const n = Z.laden(); assert.equal(n.fertig.length, 8); assert.equal(n.absurd.length, 8); assert.deepEqual(n.quests.map((q) => q.id), ['kuscheltier']);
  Z.G.S = n; for (n.kap = 1; n.kap < n.plan.length; n.kap++) { Z.G.kapitel = Z.tagDaten(); tagesplan(); assert.ok(n.quests.every((q) => !ids.has(q.id) || q.id === 'kuscheltier')); } roh = null;
});
test('Nachspiel und Ausgang überstehen Speichern und Laden, Unsinn fliegt raus', () => {
  const s = spiel(); Object.assign(s, { absurd: ['china', 'sonne_aus'], ausgang: { china: ['angekommen', 0], sonne_aus: ['dunkel', 0], mond: ['geholt', 0] }, nachspiel: { id: 'china', um: 900 } }); roh = JSON.stringify(s);
  let n = Z.laden(); assert.deepEqual(n.absurd, ['china', 'sonne_aus']); assert.deepEqual(n.ausgang, { china: ['angekommen', 0] }); assert.deepEqual(n.nachspiel, { id: 'china', um: 900 });
  for (const mist of [{ absurd: 7, ausgang: 'x', nachspiel: null }, { absurd: ['__proto__', 'gibtsnicht', 3], ausgang: { __proto__: 1, china: [1, 2] }, nachspiel: { id: '__proto__', um: 1 } }]) { roh = JSON.stringify({ ...s, ...mist }); n = Z.laden(); assert.ok(n); assert.deepEqual(n.absurd, []); assert.equal(n.nachspiel.id, ''); } roh = null;
});
