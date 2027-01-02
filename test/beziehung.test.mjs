// Beziehung, Alltagskniffe, Heißgetränke: Inhalte vollständig, Chancen sinnvoll, alte Stände laden.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), P = await import('../js/beziehung.js'), W = await import('../js/wirkung.js'), D = await import('../daten/beziehung.js'), { default: kniffe } = await import('../daten/kniffe.js'), { default: skills } = await import('../daten/skills.js'), { default: cfg } = await import('../daten/einstellungen.js');
const { kind, partner } = await import('../daten/familie.js'), { iconNamen } = await import('../js/icons.js'), { stadt } = await import('../js/karte.js'), { zubereitung } = await import('../daten/getraenke.js');
const { G } = Z, f = (name) => Z.saubereFigur({ name, trinkt: 'tee' }), neu = () => { const s = Z.neu({ ...f('A'), trinkt: 'kaffee' }, f('B'), f('Kim')); s.kap = s.plan.indexOf('7'); G.kapitel = Z.tagDaten(s); return s; }, orte = stadt().orte;
const setz = (s, du, er) => { s.xp.beziehung = cfg.levelXp[du - 1]; s.pxp.aufmerksam = cfg.levelXp[er - 1]; };
const skillOk = (s) => s.startsWith('partner:') ? s.slice(8) in partner : s in skills, FELDER = new Set([...Object.keys(Z.BEDARF), ...Object.keys(Z.KINDBEDARF), ...Object.keys(Z.VORRAT), 'geld', 'zeit', 'xp', 'kxp', 'pxp']);
const effekt = (e, w) => { for (const [k, v] of Object.entries(e)) { assert.ok(FELDER.has(k), `${w}: ${k}`); for (const [t, l] of [['xp', skills], ['kxp', kind], ['pxp', partner]]) if (k === t) for (const s in v) assert.ok(s in l, `${w}: ${s}`); } };
const id = (l) => { assert.equal(new Set(l.map((x) => x.id)).size, l.length); for (const x of l) assert.match(x.id, /^[a-z]{1,28}$/, x.id); };

test('Gesten: auf jedem Level kommt etwas dazu, alle tun der Partnerschaft gut', () => {
  id(D.gesten); for (let l = 1; l <= 10; l++) assert.ok(D.gesten.some((g) => g.level === l), `Level ${l}`);
  for (const g of D.gesten) { effekt(g.effekt, g.id); assert.ok(g.effekt.paar > 0 && g.hall > 0 && g.gut.length >= 2 && g.zusatz && g.sperre >= 60, g.id); assert.equal(!!g.stoer, !!g.stoert, g.id); }
  const s = neu(); setz(s, 1, 1); assert.equal(P.gestenListe().filter((x) => !x.aus).length, 1); assert.ok(P.gestenListe().every((x) => x.g.level <= 1), 'zu hohe Level bleiben unsichtbar');
  setz(s, 10, 1); s.kindOrt = 'schlaeft'; assert.equal(P.gestenListe().filter((x) => !x.aus).length, D.gesten.length); s.kindOrt = 'dabei'; assert.ok(P.gestenListe().filter((x) => x.aus).every((x) => x.g.ohneKind));
  s.sperre.g_kuss = s.min + 5; assert.ok(P.gestenListe().find((x) => x.g?.id === 'kuss').aus);
});
test('Überraschungen: vollständig, auch Pannen sind lieb gemeint', () => {
  id(D.ueberraschungen);
  for (const u of D.ueberraschungen) {
    effekt(u.effekt, u.id); assert.ok(iconNamen.includes(u.icon), u.icon); assert.ok(['geste', 'auszeit', 'kita', 'abend'].includes(u.art)); assert.ok(['hier', 'weg', 'frei'].includes(u.wo)); assert.ok(u.texte.length && u.titel && u.ab <= u.bis && u.stufe >= 1 && u.stufe <= 10, u.id); assert.ok(Z.minuten(u.zeit[0]) + D.regeln.takt <= Z.minuten(u.zeit[1]), `${u.id}: Zeitfenster kürzer als der Takt`);
    assert.ok(u.effekt.paar > 0, u.id); if (u.art === 'auszeit') assert.ok(u.minuten > 0 && u.minuten < 170 && u.kind === 'dabei', u.id); if (['auszeit', 'abend'].includes(u.art)) assert.ok(u.ja && u.nein && u.zurueck, u.id);
    if (u.panne) { effekt(u.panne.effekt, u.id); assert.ok(u.panne.texte.length && u.panne.effekt.paar > 0, u.id); }
  }
  for (const e of ['effektHilfe', 'effektVertrauen', 'effektHeim', 'effektDaneben']) { effekt(D.anruf[e], e); assert.ok(D.anruf[e].paar > 0); } assert.ok(D.abendanruf.effekt.paar > 0); assert.ok(skillOk(D.abendanruf.hilf[1]));
  for (const g of D.anruf.gruende) { assert.equal(g.hilf.length, 3); assert.ok(skillOk(g.hilf[1]) && skillOk(g.vertraut[0]) && g.text && g.ja && g.klappt); }
  for (let st = 4; st <= 13; st++) assert.ok(D.anruf.gruende.filter((g) => g.ab <= st && g.bis >= st).length >= 3, `Kapitel ${st}`);
});
test('Chancen: beide Skills, das Paarbedürfnis und Nachklang helfen, Pannen werden seltener', () => {
  const s = neu(), c = () => P.ideenChance(); setz(s, 1, 1); s.b.paar = 40; s.nachklang = 0; const a = c();
  setz(s, 5, 1); const b = c(); assert.ok(b > a); setz(s, 1, 5); assert.ok(c() > a); s.b.paar = 90; const d = c(); assert.ok(d > b); s.nachklang = 50; assert.ok(c() > d); setz(s, 10, 10); s.b.paar = 100; s.nachklang = 100; assert.ok(c() <= D.regeln.chance.max);
  for (const k in s.pxp) s.pxp[k] = 0; setz(s, 1, 1); const p = P.pannenChance(); assert.ok(p <= D.regeln.panne.max); for (const k in s.pxp) s.pxp[k] = cfg.levelXp[9]; setz(s, 10, 10); assert.ok(P.pannenChance() < p); assert.ok(P.pannenChance() >= D.regeln.panne.min, 'ganz sicher ist es mit Kind nie');
  s.b.paar = 0; s.nachklang = 0; setz(s, 1, 1); const tief = P.stimmungText(); setz(s, 10, 10); s.b.paar = 100; assert.notEqual(P.stimmungText(), tief);
});
test('Mögliche Überraschungen passen zu Ort, Zeit, Kind und Stufe', () => {
  const s = neu(), ids = (l) => P.moeglich({ da: true, drin: true, kita: false, abendFrei: true, bald: Infinity, ...l }).map((u) => u.id); setz(s, 1, 1); s.min = 17.5 * 60; s.kindOrt = 'dabei';
  assert.ok(ids().includes('gekocht')); assert.ok(!ids().includes('spielplatz')); setz(s, 6, 6); assert.ok(ids().includes('spielplatz')); assert.ok(!ids({ bald: s.min + 20 }).includes('spielplatz'), 'kein Ausflug kurz vor einer festen Quest'); assert.ok(!ids({ drin: false }).length);
  s.sperre.u_gekocht = 9999; assert.ok(!ids().includes('gekocht')); s.min = 18.5 * 60; assert.ok(ids().includes('babysitter')); assert.ok(!ids({ abendFrei: false }).includes('babysitter'));
  s.min = 11 * 60; assert.deepEqual(ids(), []); assert.deepEqual(ids({ da: false }), ['nachricht', 'grosserausflug']); s.kindOrt = 'kita'; assert.deepEqual(ids({ da: false }), ['nachricht']); s.kindOrt = 'partner'; assert.deepEqual(ids({ da: false }), []);
  s.kindOrt = 'dabei'; s.min = 7.5 * 60; assert.ok(!ids().includes('kitaweg')); assert.ok(ids({ kita: true }).includes('kitaweg'));
});
test('Jede Überraschung ist irgendwann möglich', () => {
  const s = neu(), da = new Set(); setz(s, 10, 10); for (const kindOrt of ['dabei', 'schlaeft', 'kita']) for (let m = 360; m < 1380; m += 15) for (const l of [true, false]) for (const kita of [true, false]) { s.kindOrt = kindOrt; s.imBett = kindOrt === 'schlaeft'; s.min = m; for (const u of P.moeglich({ da: l, drin: true, kita, abendFrei: true, bald: Infinity }, s, 8)) da.add(u.id); }
  assert.equal(da.size, D.ueberraschungen.length);
});
test('Kniffe: gültig, Meisterstücke erst über dem nötigen Level', () => {
  id(kniffe); for (const k of kniffe) { effekt(k.effekt, k.id); assert.ok(k.skill in skills && orte[k.ort] && k.texte.length >= 2 && k.minuten > 0 && k.level >= 2 && k.level <= 10 && k.ab <= k.bis, k.id); if (k.braucht) assert.ok(k.kind === 'dabei' && k.effekt[k.braucht] > 0, k.id); assert.ok(W.freischaltungen(k.skill).some(([l, n]) => l === k.level && n === k.name), k.id); }
  for (const o of new Set(kniffe.map((k) => k.ort))) assert.ok(kniffe.filter((k) => k.ort === o).length <= 2, `${o}: zu viel Auswahl`);
  const s = neu(), k = kniffe.find((x) => x.id === 'atmen'); s.xp.nerven = cfg.levelXp[k.level - 1]; assert.equal(P.meisterChance(k), 0); const alt = Math.random; Math.random = () => 0;
  try { s.b.ruhe = 20; const min = s.min; assert.equal(P.kniffAnwenden(k).kunst, false); assert.ok(s.b.ruhe > 30 && s.b.ruhe <= 33); assert.equal(s.min, min + k.minuten); s.xp.nerven = cfg.levelXp[9]; s.b.ruhe = 20; assert.equal(P.kniffAnwenden(k).kunst, true); assert.ok(s.b.ruhe > 36); assert.ok(s.sperre.k_atmen > s.min); } finally { Math.random = alt; }
});
test('Heißgetränke: jede Tasse erholt mit jedem Level mehr', () => { for (let l = 1; l < 10; l++) { assert.ok(W.trankFaktor(l + 1) > W.trankFaktor(l)); assert.ok(W.thermoChance(l + 1) >= W.thermoChance(l)); } assert.equal(W.trankFaktor(1), 1); assert.ok(W.thermoChance(10) < 1); assert.equal(zubereitung.kunstwerke[0].level, 1); });
test('Platzhalter: Lieblingsgetränk von dir und vom anderen', () => { neu(); assert.equal(Z.fuelle('{trank} {ptrank}'), 'Kaffee Tee'); });
test('Spielstand: alte Stände bekommen ein passendes Startlevel, Neues wird geprüft', () => {
  const s = neu(); for (const k of ['wickeln', 'kochen', 'einschlafen', 'sehen']) s.pxp[k] = cfg.levelXp[3]; const lade = (d) => { roh = JSON.stringify(d); const l = Z.laden(); roh = null; return l; }, alt = JSON.parse(JSON.stringify(s));
  delete alt.xp.beziehung; delete alt.vorher.xp.beziehung; delete alt.pxp.aufmerksam; for (const k of ['nachklang', 'ueber', 'auszeit']) delete alt[k]; delete alt.tag.ueber; delete alt.tag.frueh;
  let l = lade(alt); assert.equal(Z.levelAus(l.xp.beziehung), 4); assert.equal(l.vorher.xp.beziehung, l.xp.beziehung, 'kein falscher Aufstieg im Rückblick'); assert.equal(l.nachklang, 0); assert.deepEqual(l.ueber, {}); assert.deepEqual(l.auszeit, { id: '', anruf: 0 }); assert.equal(l.tag.ueber, 0);
  const lauf = { ...JSON.parse(JSON.stringify(s)), kindOrt: 'partner', kindBis: 900, auszeit: { id: 'spielplatz', anruf: 850 }, nachklang: 33, ueber: { gekocht: 2, boese: 9, bad: 'x' } }; l = lade(lauf); assert.deepEqual(l.auszeit, lauf.auszeit); assert.equal(l.nachklang, 33); assert.deepEqual(l.ueber, { gekocht: 2 });
  for (const x of [{ kindOrt: 'dabei' }, { auszeit: { id: 'gibtsnicht', anruf: 1 } }, { auszeit: { id: 'gekocht', anruf: 1 } }, { auszeit: null }]) assert.deepEqual(lade({ ...lauf, ...x }).auszeit, { id: '', anruf: 0 }); assert.equal(lade({ ...lauf, nachklang: 1e9 }).nachklang, 100);
});
const U = await import('../js/aktualisieren.js');
test('Update: Version lesen, vergleichen, eigene Dateien auffrischen', async () => {
  const { readFile } = await import('node:fs/promises'), { default: v } = await import('../daten/version.js'); assert.equal(U.lies(await readFile(new URL('../daten/version.js', import.meta.url), 'utf8')), v); assert.equal(U.lies('<html>Fehler'), '');
  assert.ok(U.neuer('1.10.0', '1.9.9')); assert.ok(U.neuer('2.0.0', '1.9.9')); assert.ok(!U.neuer('1.7.0', '1.7.0')); assert.ok(!U.neuer('1.6.9', '1.7.0'));
  assert.deepEqual(U.dateien(['https://a.de/x/js/main.js', 'https://b.de/fremd.js', 'https://a.de/x/js/main.js', 'https://a.de/x/daten/version.js?frisch'], 'https://a.de/x/#los'), ['https://a.de/x/', 'https://a.de/x/js/main.js']);
});

test('Kreislauf: Jeder Paarmoment füllt das Bedürfnis, trainiert beide und bringt mehr Überraschungen', async () => {
  const s = neu(), m = D.regeln.moment, reset = () => { setz(s, 1, 1); s.nachklang = 0; s.b.paar = 40; s.tag = Z.tagLeer(); G.aufstiege = []; };
  reset(); const vor = P.ideenChance(), chips = Z.wirke({ paar: 9 }); assert.equal(s.b.paar, 49); assert.equal(s.xp.beziehung, 1); assert.equal(s.pxp.aufmerksam, 1); assert.ok(s.nachklang > 0); assert.equal(chips.length, 3); assert.ok(P.ideenChance() > vor);
  reset(); setz(s, 3, 3); Z.wirke({ paar: 30 }); assert.equal(s.xp.beziehung, cfg.levelXp[2] + 3); assert.equal(s.pxp.aufmerksam, cfg.levelXp[2] + 2, 'große Momente zählen mehr');
  for (const v of [-9, 0, m.ab - 1]) { reset(); Z.wirke({ paar: v }); assert.equal(s.xp.beziehung + s.pxp.aufmerksam, 0); }
  reset(); for (let i = 0; i < 20; i++) Z.wirke({ paar: 30 }); assert.equal(s.pxp.aufmerksam, m.erProTag, 'Schritt für Schritt'); let tage = 1; while (Z.level('partner:aufmerksam') < 10) { s.tag = Z.tagLeer(); tage++; for (let i = 0; i < 5; i++) Z.wirke({ paar: 30 }); } assert.ok(tage > 8 && tage <= 15, `Level 10 nach ${tage} Tagen`);
  for (const e of [...D.gesten, ...D.ueberraschungen, ...D.ueberraschungen.filter((u) => u.panne).map((u) => u.panne), ...kniffe.filter((k) => k.partner)].map((x) => x.effekt)) assert.ok(e.paar >= m.ab, JSON.stringify(e));
});

test('Ausflüge erscheinen erst, wenn der Skill entdeckt und hoch genug ist', async () => {
  const { default: ausfluege } = await import('../daten/ausfluege.js');
  for (const a of ausfluege) { const s = neu(), [k, n] = a.braucht; s.bekannt = [k]; s.xp[k] = cfg.levelXp[n - 1]; assert.ok(Z.ausflugFrei(a), a.name); if (n < 2) continue;
    s.xp[k] = cfg.levelXp[n - 2]; assert.ok(!Z.ausflugFrei(a), `${a.name}: Level zu niedrig`); s.xp[k] = cfg.levelXp[n - 1]; s.bekannt = []; assert.ok(!Z.ausflugFrei(a), `${a.name}: Skill unbekannt`); }
});
