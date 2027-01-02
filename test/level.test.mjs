// Prüft das Level-System: lückenlose Aufstiege, Punktestände, Rückblick, spürbare Wirkung, alte Spielstände.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem() {}, removeItem() {} };
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }), getElementById: () => null, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), W = await import('../js/wirkung.js'), A = await import('../js/anzeigen.js'), { default: cfg } = await import('../daten/einstellungen.js'), { default: skills } = await import('../daten/skills.js'), { kind, partner } = await import('../daten/familie.js'), { default: alltag } = await import('../daten/alltag.js'), B = await import('../daten/beduerfnisse.js'), { default: quests } = await import('../daten/quests/index.js');
const lv = (l) => cfg.levelXp[l - 1], { G } = Z, f = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }, neu = () => { const s = Z.neu(f, f, f); G.kapitel = Z.tagDaten(s); return s; };
const ALLE = [...Object.keys(skills), ...Object.keys(kind).map((k) => 'kind:' + k), ...Object.keys(partner).map((k) => 'partner:' + k)];

test('Jeder Skill steigt lückenlos: nach 3 kommt 4, egal wie groß der Gewinn ist', () => {
  for (const n of [1, 2, 3, 5, 50]) for (const id of ALLE) {
    neu(); let l = Z.level(id);
    for (let i = 0; i < 120; i++) { Z.lerne(id, n); const m = Z.level(id); assert.ok(m === l || m === l + 1, `${id} +${n}: ${l} → ${m}`); l = m; }
    assert.equal(l, 10, `${id} erreicht Level 10 mit +${n}`);
  }
});
test('Jeder Aufstieg wird genau gemeldet, Entdeckungen auch', () => {
  neu(); G.S.xp.wickeln = lv(4); Z.lerne('wickeln', 1); assert.deepEqual(G.aufstiege, []); assert.equal(Z.level('wickeln'), 4);
  Z.lerne('wickeln', lv(5) - lv(4) - 1); assert.deepEqual(G.aufstiege, [{ id: 'wickeln', von: 4, nach: 5, neu: false }]);
  Z.lerne('wickeln', lv(6) - lv(5)); assert.deepEqual(G.aufstiege, [{ id: 'wickeln', von: 4, nach: 6, neu: false }], 'zwei Aufstiege vor der Anzeige werden zusammengefasst');
  G.aufstiege = []; G.S.xp.charme = lv(3); assert.ok(!Z.bekannt('charme')); Z.lerne('charme', 1); assert.ok(Z.bekannt('charme')); assert.equal(G.aufstiege[0].neu, true); assert.equal(G.aufstiege[0].nach, 3);
  G.aufstiege = []; Z.lerne('charme', 0); Z.lerne('charme', -5); assert.equal(Z.xpVon('charme'), lv(3) + 1);
});
test('Punktestand innerhalb des Levels', () => {
  assert.deepEqual(Z.stand(0), { l: 1, hat: 0, braucht: 1, anteil: 0 }); assert.deepEqual(Z.stand(5), { l: 3, hat: 2, braucht: 4, anteil: 0.5 }); assert.equal(Z.stand(lv(10)).l, 10); assert.equal(Z.stand(999).anteil, 1);
  cfg.levelXp.forEach((x, i) => { assert.equal(Z.levelAus(x), i + 1); if (i) assert.equal(Z.levelAus(x - 1), i); });
});
test('Jeder Schritt kostet mehr als der davor', () => { const d = cfg.levelXp.slice(1).map((x, i) => x - cfg.levelXp[i]); assert.equal(cfg.levelXp.length, 10); assert.equal(d[0], 1, 'die erste Übung ist gleich ein Erfolg'); d.forEach((x, i) => i && assert.ok(x > d[i - 1], `Level ${i + 2}`)); });
test('Mindestens drei Aufstiege am Tag: nur Geübtes, das Nächste zuerst, nie doppelt', () => {
  const s = neu(), hoch = () => A.entwicklung().filter((e) => e.nach.l > e.vor.l).map((e) => e.id).sort(); for (const t of ['xp', 'kxp', 'pxp']) for (const k in s[t]) s[t][k] = lv(5); s.bekannt = Object.keys(skills); s.vorher = Z.abzug(s);
  assert.equal(A.ueberNacht(), 0, 'ohne Übung kein Geschenk'); assert.deepEqual(hoch(), []);
  for (const [id, n] of [['kochen', 1], ['wickeln', 4], ['beruhigen', 3], ['kind:geduld', 2], ['partner:sehen', 5]]) Z.lerne(id, n);
  assert.equal(A.ueberNacht(), 3); assert.deepEqual(hoch(), ['beruhigen', 'partner:sehen', 'wickeln']); assert.equal(Z.xpVon('wickeln'), lv(6)); assert.equal(A.ueberNacht(), 0);
  neu(); for (const id of ['wickeln', 'kochen', 'beruhigen']) Z.lerne(id, 1); const x = { ...G.S.xp }; assert.equal(A.ueberNacht(), 0, 'genug selbst geschafft'); assert.deepEqual(G.S.xp, x);
  neu(); G.S.xp.wickeln = lv(10); G.S.vorher = Z.abzug(G.S); Z.lerne('wickeln', 3); assert.equal(A.ueberNacht(), 0, 'Legenden bleiben Legenden');
});
test('Rückblick zeigt vorher und nachher', () => {
  const s = neu(); s.xp.wickeln = 5; s.vorher = Z.abzug(s); Z.lerne('wickeln', 1); Z.lerne('kind:geduld', 1); Z.lerne('glueck', 1);
  let e = Object.fromEntries(A.entwicklung().map((q) => [q.id, q])); assert.equal(e.wickeln.plus, 1); assert.equal(e.wickeln.vor.anteil, 0.5); assert.equal(e.wickeln.nach.anteil, 0.75); assert.equal(e.glueck.neu, true); assert.equal(e.kochen.plus, 0); assert.ok(!e.einbruch, 'unbekannte Skills bleiben geheim');
  Z.lerne('wickeln', 1); e = A.entwicklung().find((q) => q.id === 'wickeln'); assert.equal(e.vor.l, 3); assert.equal(e.nach.l, 4);
});
test('Spielstand: Skills bleiben erhalten, alte und manipulierte Stände laden', () => {
  const s = neu(); s.xp.wickeln = 7; s.vorher.xp.wickeln = 3; roh = JSON.stringify(s); let l = Z.laden(); assert.equal(l.xp.wickeln, 7); assert.equal(l.vorher.xp.wickeln, 3);
  const alt = JSON.parse(roh); delete alt.vorher; roh = JSON.stringify(alt); l = Z.laden(); assert.deepEqual(l.vorher.xp, l.xp); assert.deepEqual(l.vorher.bekannt, l.bekannt);
  const boese = JSON.parse(JSON.stringify(s)); boese.xp.wickeln = -5; boese.xp.kochen = 1e12; boese.vorher = { xp: { wickeln: 'x' }, bekannt: ['__proto__', 7] }; roh = JSON.stringify(boese); l = Z.laden(); assert.equal(l.xp.wickeln, 0); assert.ok(l.xp.kochen <= 9999); assert.deepEqual(l.vorher.bekannt, []); assert.ok(l.vorher.xp.wickeln <= l.xp.wickeln); roh = null;
});
test('Mehr Level heißt leichter, mehr Zuschlag heißt schwerer, leicht wird es nie', () => {
  const W0 = { zeitpunkt: (w) => w.breite * 2 - w.tempo, takt: (w) => w.fenster * 20 - w.schritte, merken: (w) => w.zeigen / 100 - w.anzahl * 5, schleichen: (w) => w.tempo + w.warnung * 50, formular: (w) => w.zeit, zaehne: (w) => w.kraft * 1000 + w.zeit, loeffel: (w) => w.zeit, anziehen: (w) => w.zeit, tesafilm: (w) => w.halt + w.zeit, suchen: (w) => w.zeit - w.kram, flecken: (w) => w.fassung + w.zeit, jonglieren: (w) => w.reaktion - w.fall, querbett: (w) => w.luft * 2 - w.tipp,
    lachen: (w) => w.wechsel * 10 - w.druck, kiste: (w) => w.zeit, leiser: (w) => w.band * 100 + w.zeit, unddann: (w) => w.zeit - w.fragen, guckmal: (w) => -w.blick, burg: (w) => w.halt * 10 + w.pause, schneeball: (w) => w.warnung, rodeln: (w) => w.lenkung,
    stiefel: (w) => w.zeit + w.zeigen, psst: (w) => w.luft, glas: (w) => -w.wackeln, strophen: (w) => w.fenster * 100 - w.krabbeln, monster: (w) => w.schein - w.leuchten, kette: (w) => w.zeit - w.birnen, turm: (w) => -w.schwung - w.kippt, auge: (w) => -w.kribbeln, schlange: (w) => w.greift * 5 - w.tempo, sehen: (w) => w.zeit - w.tempo, zootier: (w) => w.zeit - w.verdeckt, tauchen: (w) => w.luft };
  assert.deepEqual(Object.keys(W0).sort(), Object.keys(W.werte).sort());
  for (const a in W0) { for (let l = 1; l < 10; l++) { assert.ok(W0[a](W.werte[a](l + 1)) > W0[a](W.werte[a](l)), `${a} Level ${l}`); assert.notDeepEqual(W.lesbar(a, l + 1), W.lesbar(a, l), `${a} Level ${l}: Unterschied muss sichtbar sein`); } for (let l = 1; l <= 10; l++) assert.ok(W0[a](W.werte[a](l, 2)) <= W0[a](W.werte[a](l, 0)), a); }
  assert.ok(W.werte.zeitpunkt(10).breite <= 42); assert.ok(W.werte.merken(10).anzahl >= 3); assert.ok(W.werte.takt(10).schritte >= 5);
  for (const id of ALLE.filter((i) => i !== 'kind:x')) for (let l = 1; l <= 10; l++) assert.ok(W.wirkungVon(id, l).every(([a, b]) => a && b && !/NaN|undefined/.test(b)), id);
});
test('Liegestreik macht Wickeln wieder schwerer, die Technik hilft', () => {
  const w = alltag.find((a) => a.id === 'wickeln'), breite = (l, fl, st = 5) => W.werte.zeitpunkt(l, W.erschwernis(w, st, fl)?.schwer || 0).breite;
  assert.equal(W.erschwernis(w, 1, {}), null); assert.ok(breite(3, { liegestreik: true }) < breite(3, {})); assert.ok(breite(3, { liegestreik: true, wickeltechnik: true }) > breite(3, { liegestreik: true })); assert.ok(W.erschwernis(w, 5, { liegestreik: true }).wandert);
  for (const m of ['liegestreik', 'wickeltechnik']) assert.ok(quests.some((q) => Object.values(q.szenen).some((s) => s.effekt?.merke === m)), m);
});
test('Jedes Bedürfnis hat eine Erklärung', () => { for (const [a, b] of [[Z.BEDARF, B.eigene], [Z.KINDBEDARF, B.kinder]]) for (const k in a) assert.ok(b[k]?.text && b[k].hilft && b[k].leer && b[k].lage.length === 3, k); });
