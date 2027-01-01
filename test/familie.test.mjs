// Spontane Situationen, Aufstiegssprüche und weitere Kinder.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; globalThis.performance ||= { now: () => 0 }; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const B = await import('../daten/beziehung.js'), { default: kniffe } = await import('../daten/kniffe.js');
const Z = await import('../js/zustand.js'), { spruch } = await import('../js/anzeigen.js'), { spontanZiehen } = await import('../js/spiel.js'), { iconNamen } = await import('../js/icons.js');
const { default: cfg } = await import('../daten/einstellungen.js'), { default: skills } = await import('../daten/skills.js'), { kind, partner } = await import('../daten/familie.js'), { eigenschaften } = await import('../daten/charaktere.js'), { default: sit, arten, immer, regeln } = await import('../daten/situationen.js'), { default: quests } = await import('../daten/quests/index.js');
const { G } = Z, f = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }, neu = (kap = 7) => { const s = Z.neu(f, f, { ...f, name: 'Kim' }); s.plan = ['1', '2', '3', '4', '5', '6', '7', '8', 'geburtstag', '9', 'weihnachten', '10', '11', '12', '13']; s.kap = kap; G.kapitel = Z.tagDaten(s); return s; };
const fest = (w, tu) => { const alt = Math.random; Math.random = () => w; try { return tu(); } finally { Math.random = alt; } };

test('Jeder Skill hat für jeden Aufstieg einen eigenen Spruch', () => {
  const alle = new Set(); let n = 0;
  for (const id of [...Object.keys(skills), ...Object.keys(kind).map((k) => 'kind:' + k), ...Object.keys(partner).map((k) => 'partner:' + k)]) for (let l = 2; l <= 10; l++) { const t = spruch(id, l); assert.ok(t.length > 15, `${id} Level ${l}`); alle.add(t); n++; }
  assert.equal(alle.size, n); assert.equal(spruch('kochen', 11), '');
});
test('Situationen sind vollständig und passen zum Alter', () => {
  assert.equal(new Set(sit.map((q) => q.id)).size, sit.length); const weg = (w, id) => { assert.equal(w.length, 5, id); assert.ok(skills[w[1]], `${id}: ${w[1]}`); assert.ok(w[2] >= 1 && w[2] <= 10, id); assert.ok(w[0] && w[3] && w[4], id); };
  for (const q of sit) { assert.ok(q.ab >= 1 && q.bis <= 13 && q.ab <= q.bis, q.id); assert.ok(arten[q.art], q.id); assert.ok([undefined, 'drin', 'draussen'].includes(q.ort), q.id); assert.equal(q.wege.length, 3, q.id); q.wege.forEach((w) => weg(w, q.id)); if (q.eigen) assert.ok(eigenschaften[q.eigen], q.id); } immer.forEach((w) => weg(w, w[0]));
  for (const a of Object.values(arten)) assert.ok(iconNamen.includes(a.icon), a.icon);
  for (let st = 1; st <= 13; st++) assert.ok(sit.filter((q) => q.ab <= st && q.bis >= st).length >= 2, `Kapitel ${st}`);
  assert.ok(sit.length > regeln.proTag * 15, 'mehr Situationen als in ein Spiel passen');
});
test('Spontanes: drei Wege, keine Wiederholung, jedes Spiel anders', () => {
  const s = neu(), ids = []; for (;;) { const z = spontanZiehen(s, 8, true); if (!z) break; assert.equal(z.wege.length, 3); assert.equal(new Set(z.wege.map((w) => w[1])).size, 3, z.q.id); assert.notEqual(z.q.ort, 'draussen'); assert.ok(!ids.includes(z.q.id)); ids.push(z.q.id); s.fertig.push('s_' + z.q.id); }
  assert.ok(ids.length > 10); const erste = new Set(); for (let i = 0; i < 40; i++) erste.add(spontanZiehen(neu(), 8, true).q.id); assert.ok(erste.size > 8);
});
test('Jeder Skill wird irgendwo gefordert', () => { const t = JSON.stringify([quests, sit, A.default, B.abendanruf, kniffe]); for (const k in skills) assert.ok(t.includes(`"${k}"`), k); });
test('Weitere Kinder: höchstens drei, mit Abstand, rechtzeitig vor der Schule', () => {
  const s = neu(5), k = () => ({ hunger: 50, windel: 50, naehe: 50 }); assert.ok(Z.platzFuerKind()); s.babyAb = 6; assert.ok(!Z.platzFuerKind(), 'schon unterwegs'); s.babyAb = 0;
  s.babys = [{ name: 'Ida', seit: 5, k: k() }]; assert.ok(!Z.platzFuerKind(), 'gerade erst geboren'); s.babys[0].seit = 3; assert.ok(Z.platzFuerKind(), 'drittes Kind möglich');
  s.babys.push({ name: 'Theo', seit: 3, k: k() }); assert.ok(!Z.platzFuerKind()); neu(13); assert.ok(!Z.platzFuerKind()); neu(0); assert.ok(!Z.platzFuerKind());
});
test('Lange nichts, dann ein Moment: kann reichen, muss aber nicht', () => {
  const d = cfg.zweites.durst; let s = neu(6); s.paarNull = d.stunden; assert.equal(fest(0, () => Z.paarMoment(30)), true); assert.ok(s.flags.funke); assert.equal(s.paarNull, 0);
  s = neu(6); s.paarNull = d.stunden; assert.equal(fest(0.99, () => Z.paarMoment(30)), false); assert.equal(s.paarNull, 0, 'nur dieser eine Moment zählt'); assert.ok(!s.flags.funke);
  s = neu(6); s.paarNull = d.stunden - 1; assert.equal(fest(0, () => Z.paarMoment(30)), false); s = neu(6); s.paarNull = d.stunden; assert.equal(fest(0, () => Z.paarMoment(3)), false); assert.equal(s.paarNull, d.stunden, 'Kleinigkeiten beenden die Durststrecke nicht');
  s = neu(6); s.paarNull = d.stunden; fest(0, () => Z.wirke({ paar: 14 })); assert.ok(s.flags.funke, 'auch Momente aus Quests zählen');
});
test('Geschwister werden größer und brauchen weniger', () => { const s = neu(5), b = { name: 'Ida', seit: 5, k: { hunger: 50, windel: 50, naehe: 50 } }; s.babys = [b]; const a = Z.babyBedarf(b, 'hunger'); s.kap = 8; assert.ok(Z.babyBedarf(b, 'hunger') < a); assert.ok(Z.babyLaeuft(b)); s.kap = 14; assert.ok(Z.babyBedarf(b, 'hunger') >= a / 2); });
test('Platzhalter für Geschwister', () => { const s = neu(); s.babys = [{ name: 'Ida' }, { name: 'Theo' }]; assert.equal(Z.fuelle('{kind} {mittel} {baby}'), 'Kim Ida Theo'); });
test('Spielstand: alter Stand mit einem Geschwisterkind, manipulierte Liste', () => {
  const s = neu(6), d = JSON.parse(JSON.stringify(s)); delete d.babys; delete d.beginn; delete d.paarNull; d.baby = { name: 'Ida', k: { hunger: 40, windel: 30, naehe: 20 } }; roh = JSON.stringify(d); let l = Z.laden(); assert.equal(l.babys.length, 1); assert.equal(l.babys[0].name, 'Ida'); assert.equal(l.babys[0].k.hunger, 40); assert.deepEqual(l.beginn.xp, l.xp); assert.equal(l.paarNull, 0);
  for (const k of Object.keys(d.xp).slice(-7)) delete d.xp[k]; d.babys = [null, 7, { name: '<b>x</b>', seit: 99, k: { hunger: 1e9, boese: 1 } }, { k: 'x' }, { name: 'B', k: {} }, { name: 'C', k: {} }]; roh = JSON.stringify(d); l = Z.laden(); assert.equal(l.babys.length, 2); assert.doesNotMatch(l.babys[0].name, /[<>]/); assert.equal(l.babys[0].k.hunger, 100); assert.ok(!('boese' in l.babys[0].k)); assert.ok(l.babys[0].seit <= l.kap); for (const k in skills) assert.ok(Number.isFinite(l.xp[k]), k); roh = null;
});
test('Spielstand merkt sich die Durststrecke und den Funken', () => { const s = neu(6); s.paarNull = 6.5; s.flags.funke = true; roh = JSON.stringify(s); const l = Z.laden(); assert.equal(l.paarNull, 6.5); assert.ok(l.flags.funke); roh = null; });

const A = await import('../daten/arbeit.js'), N = await import('../daten/nachwuchs.js'), { jobZiehen, arbeitstag } = await import('../js/spiel.js'), { stadt } = await import('../js/karte.js');
test('Neun Monate: Kein Kind kommt früher, und immer vor der Einschulung', () => {
  const s = neu(0), m = (i) => Z.tagDaten({ ...s, kap: i }).monat; for (let i = 1; i < s.plan.length; i++) assert.ok(m(i) >= m(i - 1), `Monat steigt bis Tag ${i}`);
  for (let i = 0; i < s.plan.length; i++) { s.kap = i; const g = Z.geburtKap(s); if (!g) { assert.ok(i > 10, `Tag ${i}`); continue; } assert.ok(m(g) - m(i) >= 9, `Tag ${i}`); assert.ok(!Z.tagDaten({ ...s, kap: g }).fest); for (let j = i + 1; j < g; j++) assert.ok(m(j) - m(i) < 9 || Z.tagDaten({ ...s, kap: j }).fest); }
  assert.ok(N.ping.sprueche.length > 2 && N.geburt.sprueche.length && N.unterwegs.length);
});
test('Arbeit: Szenen vollständig, Skills gültig, in beiden Varianten genug los', () => {
  for (const q of A.default) { assert.ok(['heim', 'buero'].includes(q.wo), q.id); assert.equal(q.wege.length, 3, q.id); for (const w of q.wege) { assert.equal(w.length, 5, q.id); assert.ok(skills[w[1]], `${q.id}: ${w[1]}`); } }
  assert.equal(new Set(A.default.map((q) => q.id)).size, A.default.length);
  for (const f of Object.values(A.frage)) { const S = f.szenen; for (const s of Object.values(S)) { assert.ok(s.text); if (s.ende) assert.ok(['heim', 'buero', 'nein'].includes(s.ende)); else for (const o of s.optionen) { assert.ok(S[o.dann]); if (o.probe) { assert.ok(S[o.sonst]); assert.ok(skills[o.probe[0]]); } } } }
  for (const wo of ['heim', 'buero']) for (const mit of [true, false]) { const l = jobZiehen(wo, mit); assert.equal(l.length, 2, `${wo} ${mit}`); assert.ok(l.every((q) => q.wo === wo && (q.kind === undefined || q.kind === mit))); }
  for (const q of [A.betreuung.oma, A.anruf.partner, A.anruf.bluff]) { assert.ok(skills[q.probe[0]]); assert.ok(q.ja && q.nein); }
});
test('Arbeitstage nur mit 3, 4 und 5 Jahren und nie an Festtagen', () => {
  const s = neu(0); s.arbeit = 'buero'; const tage = s.plan.filter((_, i) => { s.kap = i; return arbeitstag(s, Z.tagDaten(s)); }); assert.deepEqual(tage, ['9', '10', '11']); s.arbeit = ''; assert.ok(!arbeitstag(s, Z.tagDaten({ ...s, kap: 9 })));
  s.arbeit = 'mafia'; roh = JSON.stringify(s); assert.equal(Z.laden().arbeit, ''); roh = null;
});
test('Alle Orte der Stadt sind zu Fuß erreichbar', () => { const k = stadt(), a = k.orte.elternbett; for (const [id, o] of Object.entries(k.orte)) if (id !== 'zelle') { const w = k.weg(a.x, a.y, o.x, o.y); assert.ok(w?.length || id === 'elternbett', id); if (w?.length) assert.ok(Math.hypot(w.at(-1)[0] - o.x, w.at(-1)[1] - o.y) < 24, `${id} zu weit weg`); } });
test('Unmögliche Forderungen: genug, über die Jahre verteilt, mehrere Auswege', () => {
  const l = quests.filter((q) => q.unmoeglich); assert.ok(l.length >= 15, String(l.length));
  for (let st = 2; st <= 12; st++) assert.ok(l.filter((q) => q.ab <= st && q.bis >= st && !q.zweit).length >= 1, `Kapitel ${st}`);
  for (const q of l) { const o = Object.values(q.szenen).flatMap((s) => s.optionen || []), sk = new Set(o.map((x) => x.probe?.[0] || x.skill).filter(Boolean)); assert.ok(sk.size >= 2, `${q.id}: nur ${sk.size} Skills`); assert.ok(Object.values(q.szenen).filter((s) => s.ende).length >= 3, `${q.id}: zu wenige Ausgänge`); }
});
test('Kaffee oder Tee: Auswahl bleibt im Spielstand, Unsinn wird Kaffee, Ziehzeiten lückenlos', async () => {
  const { saubereFigur } = await import('../js/zustand.js'), { tee } = await import('../daten/getraenke.js');
  assert.equal(saubereFigur({ name: 'A', trinkt: 'tee' }).trinkt, 'tee'); for (const t of [undefined, '__proto__', 7]) assert.equal(saubereFigur({ name: 'A', trinkt: t }).trinkt, 'kaffee');
  for (let n = 1; n < 900; n += 7) { const s = tee.stufen.find((q) => n <= q.bis); assert.ok(s && (s.bitter ? s.gut && s.schlecht : s.text && s.faktor)); } assert.ok(tee.stufen.find((q) => tee.zieht <= q.bis).perfekt);
});
test('Elternkräfte: jede kommt in Situationen und Quests vor', () => {
  const k = Object.keys(skills).filter((s) => skills[s].kraft); assert.ok(k.length >= 5);
  for (const s of k) { assert.ok(sit.filter((q) => q.wege.some((w) => w[1] === s)).length >= 2, `${s}: Situationen`); assert.ok(quests.some((q) => Object.values(q.szenen).some((z) => (z.optionen || []).some((o) => o.probe?.[0] === s || o.skill === s))), `${s}: Quests`); }
});
test('Tagesquests: Aufbau, Auswege, Belohnung, jede Lebensphase, alte und manipulierte Stände', async () => {
  const { default: tq, ohneKind: ohne, regeln: r } = await import('../daten/tagesquests.js'), { iconNamen } = await import('../js/icons.js'), { default: orte } = { default: (await import('../js/karte.js')).stadt().orte };
  const Zu = await import('../js/zustand.js'), skillOk = (s) => s in skills || (s.startsWith('kind:') && s.slice(5) in kind), zeit = (t) => { assert.match(t, /^\d\d:\d\d$/); return Zu.minuten(t); };
  const etappe = (e, w) => { assert.ok(e.text && e.wege.length === 3, w); for (const x of e.wege) assert.ok(x.length === 5 && skillOk(x[1]) && x[2] >= 1 && x[2] <= 5, `${w}: ${x[0]}`); };
  assert.ok(tq.length >= 12); assert.equal(new Set(tq.map((q) => q.id)).size, tq.length);
  for (const q of tq) { assert.match('t_' + q.id, /^[a-z_]+$/); assert.ok([...iconNamen].includes(q.icon), q.icon); assert.ok(q.idee && q.sprueche.length >= 2 && q.sieg.gross && q.sieg.spruch && q.sieg.titel, q.id); assert.ok(q.schritte.length >= 2); assert.equal(q.belohnung.skills.length, 2); for (const s of [...q.belohnung.skills, ...q.skills]) assert.ok(s in skills, s);
    for (const e of q.schritte) { etappe(e, q.id); assert.ok(e.min > 0); const o = e.ort || q.ort; assert.ok(o === 'partner' || orte[o], `${q.id}: ${o}`); assert.ok(zeit(q.frist) - zeit(e.von || q.von || '06:00') >= 120, `${q.id}: zu wenig Zeit`); } }
  for (const l of Object.values(ohne)) { assert.ok(l.length >= 2); l.forEach((e, i) => etappe(e, 'ohneKind ' + i)); }
  for (let st = 2; st <= 12; st++) assert.ok(tq.filter((q) => q.ab <= st && q.bis >= st).length >= 3, `Kapitel ${st}`); assert.deepEqual(r.abstand, [3, 5]);
  const f = { name: 'A' }, s = Zu.neu(Zu.saubereFigur(f), Zu.saubereFigur(f), Zu.saubereFigur(f)); s.min = 700; const merk = globalThis.localStorage, lade = (o) => { globalThis.localStorage = { getItem: () => JSON.stringify(o), setItem() {}, removeItem() {} }; const l = Zu.laden(); globalThis.localStorage = merk; return l; };
  assert.deepEqual(lade({ ...s, tq: { id: 'duschen', schritt: 1, pannen: 2, ab: 5, zeigen: 1 } }).tq, { id: 'duschen', schritt: 1, pannen: 2, ab: 5, zeigen: 1 });
  for (const t of [undefined, null, 7, { id: '__proto__', schritt: 1 }, { id: 'duschen', schritt: 99 }, { id: 'duschen', schritt: 0.5 }]) assert.equal(lade({ ...s, tq: t }).tq.id, '');
});
test('Album: jede Tagesquest hat eine Seite, Siege überstehen Laden, alte und manipulierte Stände', async () => {
  const { default: tq } = await import('../daten/tagesquests.js'), Zu = await import('../js/zustand.js');
  for (const q of tq) assert.ok(/^Du (hast|bist) /.test(q.album?.titel) && q.album.text, q.id);
  const f = Zu.saubereFigur({ name: 'A' }), s = Zu.neu(f, f, f), merk = globalThis.localStorage, lade = (o) => { globalThis.localStorage = { getItem: () => JSON.stringify(o), setItem() {}, removeItem() {} }; const l = Zu.laden(); globalThis.localStorage = merk; return l; };
  s.fertig = ['t_buch', 'tg_grosseinkauf', 'tg_duschen', 'tg_duschen', 'tg_gibtsnicht']; s.siege = { duschen: { stufe: 2, pannen: 3 } };
  const l = lade(s); assert.deepEqual(Zu.tqGeschafft(l).map((q) => q.id), ['grosseinkauf', 'duschen']); assert.deepEqual(l.siege, { duschen: { stufe: 2, pannen: 3 } });
  const { siege, ...alt } = s; assert.ok(siege); assert.deepEqual(lade(alt).siege, {}); assert.equal(Zu.tqGeschafft(lade(alt)).length, 2);
  for (const x of [null, 7, 'x', { duschen: 1 }, { duschen: { stufe: 99, pannen: 1 } }, { buch: { stufe: 2, pannen: 0 } }]) assert.deepEqual(lade({ ...s, siege: x }).siege, {});
});
