// Mehrere Kinder: eigenes Leben, Zusammenspiel, Familienwerte, Raumdeckung.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem: (k, v) => { if (k === 'elternzeit-spielstand') roh = v; }, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), K = await import('../js/kinder.js'), B = await import('../js/geschwister.js'), T = await import('../js/team.js'), W = await import('../js/familienwerte.js'), { spruch } = await import('../js/anzeigen.js'), { wirkungVon } = await import('../js/wirkung.js'), { iconNamen } = await import('../js/icons.js');
const D = await import('../daten/geschwister.js'), { default: cfg } = await import('../daten/einstellungen.js'), { rituale, motto, werte } = await import('../daten/familienwerte.js'), { default: skills } = await import('../daten/skills.js'), { default: quests } = await import('../daten/quests/index.js'), { raumdeckung } = await import('../daten/familie.js'), { eigenschaften } = await import('../daten/charaktere.js');
const { G } = Z, f = (name) => ({ name, w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }), PLAN = ['1', '2', '3', '4', '5', '6', '7', '8', 'geburtstag', '9', 'weihnachten', '10', '11', '12', '13'];
function neu(kap = 11, ...seit) { const s = Z.neu(f('Ich'), f('Emre'), f('Juna')); s.plan = [...PLAN]; s.kap = kap; s.babys = seit.map((n, i) => Z.geschwisterkind(f(['Theo', 'Mila'][i]), n)); s.eigen = []; for (const b of s.babys) b.eigen = []; for (const k in s.gxp) s.gxp[k] = 0; s.min = 600; G.fokus = 0; G.paar = null; G.partnerDa = () => true; G.kapitel = Z.tagDaten(s); return s; }
const setze = (w, l) => { G.S.gxp[w] = cfg.levelXp[l - 1]; }, fest = (w, tu) => { const alt = Math.random; Math.random = () => w; try { return tu(); } finally { Math.random = alt; } };

test('Jedes Kind hat eigenes Bett, eigenen Ort und eigene Bedürfnisse', () => {
  const s = neu(9, 3), [a, b] = K.kinder(); assert.equal(K.familienOrt(), 'dabei'); K.insBett(b); assert.ok(b.imBett && !a.imBett); assert.ok(!K.alleImBett()); assert.deepEqual(K.umDich().map((q) => q.name), ['Juna']); assert.equal(s.tag.bettUm, 0);
  K.insBett(a); assert.ok(K.alleImBett()); assert.equal(s.tag.bettUm, 600); b.k.hunger = 3; assert.ok(!b.schreit, 'schläft'); b.ort = 'dabei'; assert.ok(b.schreit); assert.ok(!a.schreit);
});
test('Kita und Schule richten sich nach dem eigenen Alter', () => {
  neu(9, 2); const [a, b] = K.kinder(); assert.equal(a.einrichtung, 'kita'); assert.equal(b.einrichtung, 'kita'); neu(9, 8); assert.equal(K.kindNr(1).einrichtung, '', 'das Baby bleibt zu Hause, während das Große in der Kita ist');
  const s = neu(14, 5); s.plan.push(...K.spaetereTage()); const i = s.plan.findIndex((_, i) => K.schulkind(s, i) === 0); assert.ok(i > 14, 'eigene Einschulung nach dem ersten Kind'); s.kap = i; G.kapitel = Z.tagDaten(s); assert.equal(K.kindNr(1).stufe, 13);
  const g = quests.filter((q) => q.meilenstein || q.ausloeser === 'meilenstein').map((q) => q.id); for (const m of D.meilensteine) assert.ok(g.includes(m.quest), m.quest);
});
test('Ein zweites Kind verdoppelt den Aufwand fast, ein drittes legt weniger drauf, später wird es leichter', () => {
  const last = (kap, ...seit) => { neu(kap, ...seit); return K.last() * K.kinder().length; };
  const eins = last(7), zwei = last(7, 6), drei = last(7, 6, 6); assert.equal(eins, 1); assert.ok(zwei > 1.8 && zwei <= 2, zwei); assert.ok(drei > zwei && drei - zwei < zwei - eins, drei); assert.ok(last(14, 2) < 1.35, 'eingeschworene Geschwister tragen sich gegenseitig');
  D.wandel.reduce((v, w) => { assert.ok(w.last <= v.last && w.front >= v.front && w.partner >= v.partner); return w; }); assert.equal(D.wandel.length, D.phasen.length);
});
test('Zusammen spielen hängt am Alter und gibt dir frei', () => {
  const s = neu(12, 3), [a, b] = K.kinder(); assert.ok(K.phase(a, b) >= 4); assert.ok(B.spielDauer(5) > 2 * B.spielDauer(1)); assert.ok(B.spielPaare().length); B.beginne(a, b); assert.ok(a.spielt && b.spielt); assert.equal(K.umDich().length, 0); assert.equal(K.familienOrt(), 'spielt'); const n = b.k.naehe = 40; B.spielWirkt(0.5); assert.ok(b.k.naehe > n); assert.equal(s.gesamt.spiele, 1);
  B.brichAb(); assert.equal(K.umDich().length, 2); for (const l of [D.spiele, D.streite, D.komplotte, D.fronten]) for (let p = 1; p <= 5; p++) assert.ok(l === D.komplotte && p === 1 || l.some((q) => q.p[0] <= p && q.p[1] >= p), `Phase ${p}`);
});
test('Harmonie und Unfug haben beide zwei Seiten', () => {
  neu(12, 3); const [a, b] = K.kinder(); const s1 = B.streitChance(a, b), d1 = fest(0.5, () => B.spielDauer(4)); setze('harmonie', 8); assert.ok(B.streitChance(a, b) < s1); assert.ok(fest(0.5, () => B.spielDauer(4)) > d1);
  const k = B.komplottChance(a, b); setze('unfug', 8); assert.ok(B.komplottChance(a, b) > k); assert.ok(B.stoerung(0, () => 0.3), 'Blödsinn macht Aufgaben schwerer'); assert.equal(B.stoerung(0, () => 0.3).schwer, 2); setze('unfug', 1); assert.equal(B.stoerung(0, () => 0.3), null);
  a.k.naehe = 100; b.k.naehe = 20; const unfair = B.streitChance(a, b); b.k.naehe = 100; assert.ok(unfair > B.streitChance(a, b), 'ungerecht verteilte Nähe macht Streit');
});
test('Geschrei steckt an, wenn man zu langsam ist', () => {
  const s = neu(12, 3), [a, b] = K.kinder(); K.insBett(a); K.insBett(b); s.min = 1280; B.schlageAlarm('nacht', b); assert.deepEqual(s.alarm.wer, [1]); assert.equal(B.alarmTick(0.02, false), false); s.min = s.alarm.um; assert.equal(B.alarmTick(0.02, false), true); assert.deepEqual(s.alarm.wer, [1, 0]);
  s.min = s.alarm.um; fest(0, () => B.alarmTick(0.02, true)); assert.equal(s.alarm.wer.length, 1, 'Partner nimmt eines');
  neu(12, 3); B.schlageAlarm('wut', K.kindNr(0)); const f1 = G.S.alarm.um; G.S.alarm = Z.alarmLeer(); setze('harmonie', 8); B.schlageAlarm('wut', K.kindNr(0)); assert.ok(G.S.alarm.um > f1, 'Harmonie gibt Zeit');
});
test('Raumdeckung: {partner} übernimmt wirklich, hat aber begrenzt Kraft', () => {
  const s = neu(7, 6), [a, b] = K.kinder(); T.uebernimmt([1]); assert.ok(b.betreut); assert.deepEqual(K.umDich(), [a]); b.k.hunger = 2; assert.ok(!b.schreit); s.inv.essen = 3; s.min = s.team.um + 1; T.teamTick(0.2, true); assert.ok(b.k.hunger > 50 || b.k.windel > 50); assert.ok(s.team.kraft < 100);
  let h = 0; while (s.team.wer.length && h < 24) { s.min += 15; for (const k in b.k) b.k[k] = 90; T.teamTick(0.25, true); h += 0.25; } assert.ok(h > 3 && h < 9, `reicht ${h} Stunden`); assert.equal(K.umDich().length, 2, 'danach bist du wieder dran'); const leer = s.team.kraft; T.nacht(); assert.ok(s.team.kraft > leer + 50 && s.team.kraft <= 100);
  T.uebernimmt([0]); T.teamTick(0.1, false); assert.deepEqual(s.team.wer, [], 'geht zur Arbeit'); assert.equal(T.plaetze(), 1); setze('team', 5); assert.equal(T.plaetze(), 2); const k1 = T.kostet(); setze('team', 9); assert.ok(T.kostet() < k1); assert.ok(raumdeckung.erholt < T.kostet());
});
test('Familienwerte: erst ab zwei Kindern, Motto und Rituale mit Preis', () => {
  const s = neu(9); Z.lerne('bande:harmonie', 5); assert.equal(s.gxp.harmonie, 0); assert.equal(W.entlastung(), 1); assert.equal(W.plus('kette', 0), 0);
  neu(9, 3); Z.lerne('bande:harmonie', 1); assert.equal(G.S.gxp.harmonie, 1); G.S.motto = 'harmonie'; Z.lerne('bande:harmonie', 1); assert.equal(G.S.gxp.harmonie, 3, 'doppelte Punkte'); const e = W.entlastung(); for (const k in werte) setze(k, 9); assert.ok(W.entlastung() < e); assert.ok(W.plus('kette') > 0 && W.preis('kette') > 0);
  assert.deepEqual(Object.keys(werte), Object.keys(D.bande)); assert.deepEqual(Object.keys(motto.wahl), Object.keys(werte)); for (const r of rituale) assert.ok(r.plus && r.preis && werte[r.von] && r.ab > 1 && r.ab <= 10, r.id);
  for (const k in D.bande) { const t = new Set(); for (let l = 2; l <= 10; l++) t.add(spruch('bande:' + k, l)); assert.equal(t.size, 9, k); assert.ok(!t.has('')); assert.ok(wirkungVon('bande:' + k, 3).length >= 3); }
});
test('Inhalte sind vollständig', () => {
  const ids = (l) => assert.equal(new Set(l.map((q) => q.id)).size, l.length); [D.spiele, D.streite, D.komplotte, D.fronten, D.orden, rituale].forEach(ids); for (const q of [...D.spiele, ...D.orden, ...Object.values(werte)]) assert.ok(iconNamen.includes(q.icon), q.icon);
  for (const q of [...D.streite, ...D.fronten]) for (const [t, s, w, ja, nein] of q.wege) { assert.ok(t && ja && nein && w > 0 && w <= 10, q.id); assert.ok(s in skills || s.startsWith('kind:'), `${q.id}: ${s}`); }
});
test('Alte Stände: Geschwister werden eigenständig, neue Felder überleben Speichern und Laden', () => {
  const s = neu(9, 7), d = JSON.parse(JSON.stringify(s)); d.babys = [{ name: 'Ida', seit: 7, k: { hunger: 40, windel: 30, naehe: 20 } }]; for (const k of ['gxp', 'spiel', 'alarm', 'orden', 'team', 'motto']) delete d[k]; d.imBett = true; d.kindOrt = 'schlaeft'; roh = JSON.stringify(d); let l = Z.laden(); assert.equal(l.babys[0].k.hunger, 40); assert.ok(l.babys[0].imBett); assert.equal(l.babys[0].gestaltet, false); assert.equal(l.babys[0].oben, '#ffc93c'); assert.ok(l.babys[0].eigen.length === 1 && l.babys[0].eigen[0]); assert.equal(l.motto, ''); assert.equal(l.team.kraft, 100);
  Object.assign(s, { motto: 'team', orden: ['lachen'], team: { wer: [1], kraft: 33, um: 5, notruf: 2 }, gxp: { harmonie: 9, unfug: 8, team: 7 } }); s.babys[0].eigen = [Object.keys(eigenschaften)[1]]; s.flags.phase_a = true; s.flags.wandel_b = true; s.plan.splice(10, 0, 'hausgast'); s.plan.push(...K.spaetereTage()); assert.ok(Z.speichern()); l = Z.laden(); for (const k of ['motto', 'orden', 'team', 'gxp', 'plan', 'babys']) assert.deepEqual(l[k], s[k], k); assert.ok(l.flags.phase_a && l.flags.wandel_b);
  roh = JSON.stringify({ ...d, motto: '__proto__', team: { wer: [9, -1, 'x', 1, 1], kraft: 1e9 }, orden: ['gibtsnicht', 7], spiel: { id: 'x' }, alarm: { art: 'boese' } }); l = Z.laden(); assert.equal(l.motto, ''); assert.deepEqual(l.team.wer, [1]); assert.equal(l.team.kraft, 100); assert.deepEqual(l.orden, []); assert.equal(l.alarm.art, '');
});
