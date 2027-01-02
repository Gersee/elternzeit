// Der Tag Besuch: zehn vollständige Gäste, einmal pro Spiel, und am Ende sind alle wieder weg.
import test from 'node:test';
import assert from 'node:assert/strict';
const speicher = new Map(); globalThis.localStorage = { getItem: (k) => speicher.get(k) ?? null, setItem: (k, v) => speicher.set(k, String(v)), removeItem: (k) => speicher.delete(k) };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), H = await import('../js/hausgast.js'), { default: gaeste, regeln } = await import('../daten/hausgast.js'), { default: quests } = await import('../daten/quests/index.js'), { default: kapitel, festtage } = await import('../daten/kapitel.js');
const K = await import('../js/kinder.js'), { iconNamen } = await import('../js/icons.js'), B = await import('../js/geschwister.js'), { tagesplan } = await import('../js/spiel.js');
const f = (name) => Z.saubereFigur({ name }), neu = () => { const s = Z.neu(f('A'), f('B'), f('Kim')); s.kap = s.plan.indexOf('hausgast'); return s; }, AUFTRITTE = ['ankunft', 'vormittag', 'nachmittag', 'abend', 'abschied'];
test('Zehn Gäste, jeder vollständig vorgestellt', () => {
  assert.equal(gaeste.length, 10); assert.equal(new Set(gaeste.map((g) => g.id)).size, 10);
  for (const g of gaeste) {
    assert.match(g.id, /^[a-z]+$/); assert.ok(iconNamen.includes(g.icon), g.icon); assert.ok(g.film.length === 2 && g.saetze.length >= 6 && g.reden.length === 2 && g.nachher && g.album && g.motto, g.id);
    const v = g.vorstellung; assert.ok(v.art && v.spruch && v.bringt && v.kostet && v.werte.length === 3, g.id); for (const [n, w] of v.werte) assert.ok(n && w >= 0 && w <= 11, `${g.id} ${n}`);
    assert.deepEqual(Object.keys(g.szenen), AUFTRITTE); for (const a of AUFTRITTE) assert.ok(quests.some((q) => q.id === `hg_${g.id}_${a}` && q.gast), a);
  }
});
test('Jeder Gast tut gut und kostet Nerven', () => {
  for (const g of gaeste) { const e = Object.values(g.szenen).flatMap((s) => s.wege).flatMap((w) => w.length === 4 ? [w[2]] : [w[5], w[6]]);
    assert.ok(e.filter((x) => x.freunde > 0).length >= 6, `${g.id}: Freunde`); assert.ok(e.filter((x) => x.ruhe < 0 || x.naehe < 0).length >= 5, `${g.id}: Nerven`); assert.ok(g.hilfe.effekt.ruhe > 0 || g.hilfe.effekt.ich > 0, g.id);
    for (const w of g.szenen.abschied.wege) assert.equal(w[3], 'gut', `${g.id}: Abschied versöhnt`); }
});
test('Einmal pro Spiel, nach dem Tag mit 3, 4 oder 5 Jahren', () => {
  const wer = new Set(); for (let i = 0; i < 300; i++) { const s = neu(); assert.equal(s.plan.filter((x) => x === 'hausgast').length, 1); assert.ok([36, 48, 60].includes(Z.tagDaten(s).monat), Z.tagDaten(s).monat); H.auslosen(s); wer.add(s.gast.id); assert.equal(s.gast.stand, 1); }
  assert.equal(wer.size, 10, 'alle kommen mal dran'); const s = neu(); s.kap--; H.auslosen(s); assert.equal(s.gast.stand, 0);
});
test('Der Tag passt sich dem Gast an und überlebt Speichern und Laden', () => {
  for (const g of gaeste) { const s = Z.G.S = neu(); s.gast = { id: g.id, stand: 1, gut: 2 }; const k = Z.G.kapitel = Z.tagDaten(s); assert.ok(k.titel.includes(g.name)); assert.equal(k.kita, g.id !== 'dieter'); tagesplan();
    for (const a of AUFTRITTE.slice(1)) assert.equal(s.quests.filter((q) => q.id === `hg_${g.id}_${a}`).length, 1, a); Z.speichern(); assert.deepEqual(Z.laden().gast, s.gast); }
  for (const gast of [null, 7, { id: '__proto__' }, { id: 'niemand', stand: 1 }]) { speicher.set('elternzeit-spielstand', JSON.stringify({ ...Z.G.S, gast })); assert.deepEqual(Z.laden().gast, Z.gastLeer()); }
});
test('Onkel Dieter kommt am Wochenende: keine Kita, für kein Kind, und beide Eltern sind da', () => {
  const s = Z.G.S = neu(); s.babys = [Z.geschwisterkind(f('Theo'), 5)]; s.gast = { id: 'dieter', stand: 1, gut: 0 }; const k = Z.G.kapitel = Z.tagDaten(); assert.equal(k.kita, false); assert.equal(k.partnerFrei, true); assert.ok(K.kinder().every((q) => q.einrichtung !== 'kita'));
  const d = gaeste.find((g) => g.id === 'dieter'); assert.doesNotMatch(JSON.stringify(d), /\bKita\b/);
});
test('Auftritte kommen nie ohne Besuch', () => { const s = Z.G.S = neu(); for (s.kap = 0; s.kap < s.plan.length; s.kap++) { if (s.plan[s.kap] === 'hausgast') continue; Z.G.kapitel = Z.tagDaten(); tagesplan(); assert.ok(!s.quests.some((q) => q.id.startsWith('hg_')), s.plan[s.kap]); } });
test('Solange jemand da ist, steigt die Reibung. Danach nicht mehr', () => {
  const s = Z.G.S = neu(); s.gast = { id: 'moni', stand: 1, gut: 0 }; Z.G.kapitel = Z.tagDaten(); assert.ok(H.gastDa()); assert.equal(H.wutMal(), regeln.wut); assert.equal(H.streitPlus(), regeln.streit); s.gast.stand = 2; assert.equal(H.wutMal(), 1); assert.equal(H.streitPlus(), 0);
});
test('Gelungene Auftritte zählen, das Ende passt immer', async () => { const s = Z.G.S = neu(); s.gast = { id: 'falk', stand: 1, gut: 0 }; Z.G.kapitel = Z.tagDaten(); for (let i = 0; i < 6; i++) await H.nachAuftritt('hg_falk_abend', 'gut'); assert.equal(s.gast.gut, 4); await H.nachAuftritt('hg_falk_abend', 'egal'); for (let n = 0; n <= 4; n++) assert.ok(regeln.ende.find((x) => n >= x.ab)); });
test('Opa Horst bringt alle Kita-Kinder weg', () => { const s = Z.G.S = neu(); s.gast = { id: 'horst', stand: 1, gut: 0 }; Z.G.kapitel = Z.tagDaten(); s.kindOrt = 'dabei'; s.kita = 'zu'; Z.wirke({ kind: 'kita' }); assert.equal(s.kindOrt, 'kita'); assert.equal(s.kita, 'dort'); });
