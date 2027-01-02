// „Quer im Bett“: Jedes Bett muss aufgehen, die Regeln müssen stimmen, und es kommt nur ab und zu.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem: (k, v) => { if (k === 'elternzeit-spielstand') roh = v; }, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const P = await import('../js/bettplan.js'), D = await import('../daten/querbett.js'), Z = await import('../js/zustand.js'), K = await import('../js/kinder.js'), { querWer } = await import('../js/spiel.js'), { iconNamen } = await import('../js/icons.js');
const { G } = Z, f = (name) => ({ name, w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' });
// Fester Zufall, damit ein Fehler wiederholbar ist
const zufall = (s) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };

test('Jedes Bett geht auf, liegt anfangs voll und braucht Handgriffe', () => {
  for (const grosse of [[4, 3], [3, 3], [4, 4]]) for (const kinder of [[5], [8], [9], [13], [9, 5], [12, 7], [13, 10], [13, 9, 5], [13, 12, 11]]) for (let s = 1; s <= 12; s++) {
    const wo = `${grosse}/${kinder}/${s}`, t0 = performance.now(), { B, teile, kosten } = P.baue(grosse, kinder, zufall(s * 7919)); assert.ok(performance.now() - t0 < 1500, `${wo} dauert zu lange`);
    assert.equal(B, D.bett.breite[kinder.length - 1]); assert.equal(teile.filter((t) => t.art === 'kind').length, kinder.length); assert.ok(teile.some((t) => t.art === 'kram'), wo + ': ohne Kuscheltier'); assert.ok(kosten >= 1, wo); assert.ok(!P.fertig(teile, B));
    assert.ok(teile.filter((t) => t.art !== 'gross').every((t) => P.imBett(t, B)), wo); assert.equal(P.ueberlappt(teile, B).length, 0, wo); assert.ok(teile.filter((t) => t.art === 'gross').every((t) => !P.imBett(t, B)));
    const l = P.loese(teile, B); assert.equal(l.kosten, kosten); assert.ok(P.fertig(l.teile, B), wo); assert.ok(l.teile.every((t, i) => t.wer === teile[i].wer && t.felder === teile[i].felder));
  }
});
test('Die Lösung lässt sich mit den versprochenen Handgriffen wirklich spielen', () => {
  for (let s = 1; s <= 30; s++) { const { B, teile, kosten } = P.baue([4, 3], [13, 9], zufall(s)), l = P.loese(teile, B).teile; let n = 0;
    const gespielt = teile.map((t, i) => { const kind = t.art === 'kind'; let q = t; while (q.rot !== l[i].rot) { q = P.drehe(q, B); if (kind) n++; } if (q.x !== l[i].x || q.y !== l[i].y) { q = P.einpassen({ ...q, x: l[i].x, y: l[i].y }, B); if (kind) n++; } return q; }); assert.ok(P.fertig(gespielt, B)); assert.equal(n, kosten); }
});
test('Drehen: viermal ist wieder wie vorher, Große kennen nur längs und quer, im Bett bleibt man im Bett', () => {
  for (const p of D.posen) assert.deepEqual(P.gedreht(p.felder, 4), P.gedreht(p.felder, 0), p.id);
  let t = { art: 'gross', felder: P.gross(4, 1), rot: 3, x: 0, y: 2 }; t = P.drehe(t, 4); assert.equal(t.rot, 0); assert.equal(t.y, 0); assert.ok(P.imBett(t, 4)); assert.equal(P.drehe(t, 4).rot, 3);
  for (const p of D.posen) for (let x = 0; x < 4; x++) { let q = P.einpassen({ art: 'kind', felder: p.felder, rot: 0, x, y: 3 }, 4); for (let i = 0; i < 4; i++) { q = P.drehe(q, 4); assert.ok(P.imBett(q, 4), p.id); } }
});
test('Aufeinander liegen gilt nicht, quer liegende Große auch nicht', () => {
  const a = { art: 'gross', felder: P.gross(4, 0), rot: 0, x: 0, y: 0 }, k = { art: 'kind', felder: D.posen[0].felder, rot: 1, x: 1, y: 0 }; assert.ok(P.fertig([a, k], 4)); assert.ok(!P.fertig([a, { ...k, x: 0 }], 4)); assert.ok(!P.fertig([a, { ...k, x: 7 }], 4)); assert.ok(!P.fertig([{ ...a, rot: 3, y: 3 }], 4)); assert.equal(P.loese([a, { ...a }, { ...a }, { ...a }, k], 4), null);
});
test('Inhalte: Posen für jedes Alter, Bilder vorhanden', () => {
  for (let st = D.regeln.abStufe; st <= 13; st++) assert.ok(D.posen.filter((p) => (p.ab ?? 1) <= st && (p.bis ?? 99) >= st).length >= 2, `Stufe ${st}`); for (const q of D.kram) assert.ok(iconNamen.includes(q.icon), q.icon);
  for (const k of ['anfang', 'gut', 'schlecht', 'sofaText']) assert.ok(D.texte[k].length >= 2);
});
test('Ab und zu, nie mit Babys, nie zwei Abende hintereinander, nach nächtlichem Geschrei immer', () => {
  const s = Z.neu(f('Ich'), f('Emre'), f('Juna')); s.plan = ['1', '2', '3', '4', '5', '6', '7', '8', 'geburtstag', '9', 'weihnachten', '10', '11', '12', '13']; const tag = (kap) => { s.kap = kap; G.kapitel = Z.tagDaten(s); };
  tag(2); K.insBett(K.kindNr(0)); assert.deepEqual(querWer(s, () => 0), [], 'Baby'); tag(9); assert.deepEqual(querWer(s, () => 0), [0]); assert.deepEqual(querWer(s, () => 0.99), []);
  s.babys = [Z.geschwisterkind(f('Theo'), 2), Z.geschwisterkind(f('Mila'), 9)]; for (const q of K.kinder()) K.insBett(q); assert.deepEqual(querWer(s, () => 0), [0, 1], 'das Neugeborene bleibt im eigenen Bett');
  s.flags.querbett = 8; assert.deepEqual(querWer(s, () => 0), []); s.flags.querbett = 7; assert.deepEqual(querWer(s, () => 0), [0, 1]);
  s.flags.querbett = 9; s.alarm = { art: 'nacht', wer: [1], von: 0, um: 0 }; assert.deepEqual(querWer(s, () => 0.99), [1]); s.alarm = { art: 'nacht', wer: [2], von: 0, um: 0 }; assert.deepEqual(querWer(s, () => 0), []);
  s.alarm = Z.alarmLeer(); s.gesamt.taten.querbett = 2; assert.ok(Z.speichern()); const l = Z.laden(); assert.equal(l.flags.querbett, 9); assert.equal(l.gesamt.taten.querbett, 2);
});
