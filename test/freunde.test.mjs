// Suchspiel, besondere Tage, Freunde: zu finden, richtig ausgelost, jeder Haken hängt an einer Fähigkeit.
import test from 'node:test';
import assert from 'node:assert/strict';
let roh = null; globalThis.localStorage = { getItem: (k) => k === 'elternzeit-spielstand' ? roh : null, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), H = await import('../js/wuehlen.js'), W = await import('../js/wirkung.js'), F = await import('../js/freunde.js'), D = await import('../daten/freunde.js'), B = await import('../js/besonders.js'), T = await import('../daten/besonders.js');
const { default: skills } = await import('../daten/skills.js'), { default: cfg } = await import('../daten/einstellungen.js'), { default: quests } = await import('../daten/quests/index.js'), { default: situationen } = await import('../daten/situationen.js'), { default: schau } = await import('../daten/schauplaetze.js'), { default: ausfluege } = await import('../daten/ausfluege.js');
const { kind } = await import('../daten/familie.js'), { iconNamen } = await import('../js/icons.js'), { stadt } = await import('../js/karte.js'), { ueberraschungen } = await import('../daten/beziehung.js');
const { arten } = await import('../js/minispiele.js');
const { G } = Z, fig = (name) => Z.saubereFigur({ name }), neu = (tag = '7') => { const s = Z.neu(fig('A'), fig('B'), fig('Kim')); s.kap = s.plan.indexOf(tag); G.kapitel = Z.tagDaten(s); for (const k in s.xp) s.xp[k] = 0; for (const k in s.kxp) s.kxp[k] = 0; return s; }, orte = stadt().orte, lv = (l) => cfg.levelXp[l - 1];
const FELDER = new Set([...Object.keys(Z.BEDARF), ...Object.keys(Z.KINDBEDARF), ...Object.keys(Z.VORRAT), 'geld', 'zeit', 'xp', 'kxp', 'pxp']), skillOk = (k) => k.startsWith('kind:') ? k.slice(5) in kind : k in skills;
const effekt = (e, w) => { for (const k in e) assert.ok(FELDER.has(k), `${w}: ${k}`); for (const k in e.kxp || {}) assert.ok(k in kind, w); }, wege = (l, w) => { assert.ok(l.length >= 2, w); for (const [t, s, n, ja, nein] of l) assert.ok(t && ja && nein && skillOk(s) && (n?.art ? arten.includes(n.art) : n >= 1 && n <= 10), `${w}: ${t}`); };

// ---- Suchspiel
const ALLES = ['schuh', 'hose', 'kloetze', 'banane', 'buch', 'ente', 'keks', 'hut', 'auto', 'dose', 'creme', 'jacke', 'tuch', 'eis', 'loewe', 'pinguin', 'schaufel', 'bild', 'moehre', 'robo'];
const ZIELE = ['schnuller', 'ameise', 'muetze', 'hase', 'puzzle', 'platte'];
// Spielt wie ein Mensch, der nicht weiß, wo das Ziel liegt: alle "takt" Sekunden ein Griff, Kram an den Rand, nach dem Blitz dort weiter
function suche(l, s, takt, ziel) {
  const { kram, zeit, blitz: blitzAb, finger, wurf: alle } = W.werte.suchen(l, s), teile = H.haufen(ziel, kram, ALLES), z = teile[0]; let wurf = 5, seite = 0;
  for (let t = takt; t <= zeit; t += takt) {
    if (t > wurf) { wurf += alle; const [x, y] = H.wurf(teile); teile.push({ i: 'ente', x, y, g: 2.3 }); }
    const { frei, anteil } = H.freiePunkte(teile); if (anteil >= H.regeln.sichtbarGenug) return H.greife(teile, ...frei[0], finger) === z && t + 0.5 <= zeit;
    const blitz = 1 - t / zeit < blitzAb - 0.04, w = Math.random() * 6.3, d = Math.sqrt(Math.random()) * (blitz ? 5 : 30), q = H.greife(teile, (blitz ? z.x : 83) + Math.cos(w) * d * (blitz ? 1 : 1.45), (blitz ? z.y : 74) + Math.sin(w) * d, finger);
    if (q === z) return true; if (q) { teile.splice(teile.indexOf(q), 1); teile.push(q); q.x = (seite ^= 1) ? 10 : 160; q.y = 30 + Math.random() * 90; }
  } return false;
}
const quote = (l, s, takt) => { let n = 0; for (let i = 0; i < 240; i++) n += suche(l, s, takt, ZIELE[i % ZIELE.length]); return n / 240; };
test('Suchspiel: anfangs verdeckt, immer erreichbar, freigelegt sicher antippbar', () => {
  for (let i = 0; i < 300; i++) {
    const ziel = ZIELE[i % ZIELE.length], teile = H.haufen(ziel, W.werte.suchen(1 + i % 10, i % 3).kram, ALLES), z = teile[0]; assert.ok(z.ziel && teile.filter((q) => q.ziel).length === 1); assert.ok(H.freiePunkte(teile).anteil <= 0.2, `${ziel}: von Anfang an zu sehen`); assert.ok(z.x > 30 && z.x < 140 && z.y > 40 && z.y < 110);
    for (let n = 0; n < 20; n++) { const [x, y] = H.wurf(teile); assert.ok(Math.hypot(x - z.x, y - z.y) >= H.regeln.abstandWurf, 'das Kind wirft nie wieder auf das Gesuchte'); }
    while (H.freiePunkte(teile).anteil < H.regeln.sichtbarGenug) { const [x, y] = [z.x - 6 + Math.random() * 12, z.y - 6 + Math.random() * 12], q = H.greife(teile, x, y); assert.ok(q, 'Kram über dem Ziel lässt sich greifen'); if (q === z) break; teile.splice(teile.indexOf(q), 1); }
    for (const p of H.freiePunkte(teile).frei) assert.equal(H.greife(teile, ...p), z, `${ziel}: sichtbar heißt antippbar`);
  }
});
test('Suchspiel: schwierig, aber nicht unmöglich', () => {
  const zuegig = quote(1, 0, 0.9), langsam = quote(1, 0, 1.4), schwer = quote(1, 1, 1.1); assert.ok(zuegig > 0.75, `zügig ${zuegig}`); assert.ok(langsam > 0.2 && langsam < 0.75, `langsam ${langsam}`); assert.ok(schwer > 0.4 && schwer < 0.95, `schwer ${schwer}`);
  const mitte = quote(5, 0, 1.4), profi = quote(10, 0, 1.4); assert.ok(mitte > langsam + 0.1 && profi > mitte && profi > 0.85, `Spürnase: ${langsam} ${mitte} ${profi}`);
  for (let l = 2; l <= 10; l++) { const a = W.werte.suchen(l - 1), b = W.werte.suchen(l); assert.ok(b.kram < a.kram && b.zeit > a.zeit && b.blitz > a.blitz && b.finger > a.finger && b.wurf > a.wurf, `Level ${l} ist leichter`); }
});
test('Schnee und Aufräumen werden mit jedem Level leichter', () => {
  for (let l = 2; l <= 10; l++) { for (const rad of [false, true]) assert.ok(W.schneeTempo(l, rad) > W.schneeTempo(l - 1, rad) && W.schneeTempo(l, rad) < 1); assert.ok(W.aufraeumZeit(l) < W.aufraeumZeit(l - 1) && W.aufraeumZeit(l) >= 10); assert.ok(W.schneeanzugZeit(l) < W.schneeanzugZeit(l - 1) && W.schneeanzugZeit(l) > 0); }
});

if (process.env.QUOTE) for (const l of [1, 3, 5, 8, 10]) console.log(l, [0.9, 1.1, 1.4, 1.8].map((t) => [0, 1].map((s) => Math.round(quote(l, s, t) * 100)).join('/')).join('  '));
// ---- Besondere Tage
test('Schnee: nie im Hochsommer, höchstens zweimal, spätestens Heiligabend', () => {
  const s = neu('1'); assert.equal(B.schneeChance(), 0); for (const t of ['12', '13', 'geburtstag']) { neu(t); assert.equal(B.schneeChance(), 0, t); }
  let q = neu('5'); const frueh = B.schneeChance(); assert.ok(frueh > 0); q.gesamt.schnee = 1; assert.ok(B.schneeChance() < frueh && B.schneeChance() > 0); q.gesamt.schnee = 2; assert.equal(B.schneeChance(), 0);
  q = neu('weihnachten'); assert.equal(B.schneeChance(), 1); assert.equal(B.auslosen(), 'schnee'); assert.equal(q.gesamt.schnee, 1); assert.ok(B.schneit()); assert.ok(s);
});
test('Schwimmbad: erst ab 4 Jahren und nur mit passenden Fähigkeiten', () => {
  for (const t of ['2', '7', '9', '13', 'weihnachten']) { const s = neu(t); s.kxp.mut = lv(8); assert.equal(B.badChance(), 0, t); }
  for (const t of ['10', '11', '12']) { let s = neu(t); assert.equal(B.badChance(), 0, 'ohne Fähigkeiten nicht'); s.kxp.mut = lv(3); const a = B.badChance(); assert.ok(a > 0); s.xp.logistik = lv(6); assert.ok(B.badChance() > a); for (const k of ['logistik', 'entspanntheit']) s.xp[k] = lv(10); s.kxp.mut = lv(10); assert.equal(B.badChance(), T.regeln.bad.max); s.gesamt.bad = 2; assert.equal(B.badChance(), 0); }
  assert.ok(ausfluege.some((a) => a.sonder === 'bad' && a.ab === T.regeln.bad.ab)); assert.equal(new Set(ausfluege.map((a) => a.name.length)).size, ausfluege.length, 'die Sperre eines Ausflugs hängt an der Länge des Namens');
});
test('Besondere Tage passen zum Wetter', () => { for (const q of T.sommerlich.quests) assert.ok(quests.some((x) => x.id === q)); for (const q of T.sommerlich.situationen) assert.ok(situationen.some((x) => x.id === q)); const s = neu(); assert.ok(B.passtZumWetter('quests', 'schnee')); s.tag.sonder = 'schnee'; assert.ok(!B.passtZumWetter('quests', 'schnee')); });

// ---- Treffen und Schneeaktionen
test('Aktionen: gültig, in jedem Kapitel gibt es mehrere Wege zu Freunden', () => {
  const l = [...T.schnee, ...D.treffen]; assert.equal(new Set(l.map((t) => t.id)).size, l.length);
  for (const t of l) { assert.match(t.id, /^[a-z]{1,20}$/); assert.ok(orte[t.ort] && iconNamen.includes(t.icon) && t.ab <= t.bis && t.sperre > 0, t.id); if (t.schauplatz) { assert.ok(schau.some((x) => x.id === t.schauplatz)); continue; } wege(t.wege, t.id); effekt(t.gut, t.id); effekt(t.schlecht, t.id); assert.ok(t.minuten > 0); const k = t.kind === 'dabei' ? 1 : 0; assert.ok(k === 1 || !t.wege.some((w) => w[1].startsWith('kind:')), `${t.id}: Kind-Skill nur mit Kind`); }
  for (const t of D.treffen) { assert.ok(t.haken, t.id); assert.ok(t.gut.freunde > t.schlecht.freunde && t.schlecht.freunde > 0, `${t.id}: lohnt sich auch, wenn es schiefgeht`); assert.ok(Object.entries({ ...t.schlecht }).some(([k, v]) => k !== 'zeit' && v < 0), `${t.id}: braucht einen Haken`); }
  for (let st = 1; st <= 13; st++) assert.ok(D.treffen.filter((t) => t.ab <= st && t.bis >= st).length >= 3, `Kapitel ${st}`); for (let st = 2; st <= 11; st++) assert.ok(T.schnee.filter((t) => t.ab <= st && t.bis >= st).length >= 2, `Schnee in Kapitel ${st}`);
});
test('Aktionen: Zeit, Kind, Kita und Sperre werden beachtet', () => {
  const s = neu('7'), t = (id) => [...T.schnee, ...D.treffen].find((q) => q.id === id); s.min = 600; assert.ok(F.darf(t('bank'))); s.kindOrt = 'kita'; assert.ok(!F.darf(t('bank'))); assert.ok(F.darf(t('zaun')) && F.darf(t('kitatuer'))); s.sperre.m_zaun = 700; assert.ok(!F.darf(t('zaun')));
  assert.ok(!F.darf(t('spieleabend'))); s.min = 20 * 60; s.kindOrt = 'schlaeft'; s.imBett = true; assert.ok(F.darf(t('spieleabend'))); assert.ok(!F.darf(t('kinderwagen')));
  assert.ok(!F.aktionen().some((q) => q.id === 'schneemann')); s.tag.sonder = 'schnee'; assert.ok(F.aktionen().some((q) => q.id === 'schneemann')); neu('8'); G.S.min = 600; assert.ok(!F.darf(t('kitatuer')), 'Kapitel ohne Kita');
});
// ---- Telefon und Besuch
test('Handy: Entspanntheit schützt, verdaddelte Zeit ist keine Me-Time', () => {
  const s = neu(), c = F.verdaddelChance(); s.xp.entspanntheit = lv(6); assert.ok(F.verdaddelChance() < c); s.xp.entspanntheit = lv(10); assert.ok(F.verdaddelChance(-0.1) >= D.verdaddeln.min && F.verdaddelChance(1) <= D.verdaddeln.max);
  const mittel = () => { let n = 0; for (let i = 0; i < 200; i++) n += F.verdaddelDauer(); return n / 200; }, gut = mittel(); s.xp.entspanntheit = 0; assert.ok(mittel() > gut + 15);
  for (const e of [D.verdaddeln.effekt, D.verdaddeln.kind]) { effekt(e); assert.ok(!('ich' in e) && Object.values(e).every((v) => v < 0)); } for (const t of D.verdaddeln.texte) assert.ok(t.includes('%n'));
  for (const k of D.kontakte) { effekt(k.gewinn, k.id); assert.ok(k.gewinn.freunde > 0 && k.minuten > 0 && k.texte.length >= 2); } s.kindOrt = 'kita'; assert.equal(F.stoerChance(), 0); s.kindOrt = 'dabei'; const a = F.stoerChance(); s.xp.ablenken = lv(7); assert.ok(F.stoerChance() < a);
});
test('Besuch: Absagen, Kinder und Unordnung hängen an Fähigkeiten', () => {
  const s = neu(), fam = D.gaeste.find((g) => g.id === 'familie'), nb = D.gaeste.find((g) => g.id === 'nachbarin'), teil = (g, art) => { const l = F.ausgaenge(g), n = l.reduce((a, [, w]) => a + w, 0); return l.find(([a]) => a === art)[1] / n; };
  const ab = F.absageChance(fam); s.xp.charme = lv(8); assert.ok(F.absageChance(fam) < ab); assert.equal(F.absageChance(nb), 0); const ent = teil(fam, 'entspannt'); s.xp.entspanntheit = lv(8); assert.ok(teil(fam, 'entspannt') > ent);
  assert.ok(teil(fam, 'kinder') > 0.25); assert.equal(teil(nb, 'kinder'), 0); s.kindOrt = 'schlaeft'; s.imBett = true; assert.equal(teil(fam, 'kinder'), 0);
  const u = F.unordnungNach(false); assert.ok(u > F.unordnungNach(true)); s.xp.logistik = lv(8); assert.ok(F.unordnungNach(false) < u); for (const [n, h] of Object.entries(D.haken)) { wege(h.wege, n); effekt(h.gut, n); effekt(h.schlecht, n); assert.ok(h.wege.filter((w) => !w[1].startsWith('kind:')).length >= 2, n); } for (const g of D.gaeste) effekt(g.gewinn, g.id); effekt(D.besuch.effektAbgesagt); effekt(D.besuch.effektVerpasst);
});
test('Aufräumen: jede Szene erreichbar, jeder Ausweg führt zu einem Ende', () => { const sz = D.unordnung.szenen, da = new Set(['start']); for (const o of sz.start.optionen) { for (const x of [o.dann, o.sonst].filter(Boolean)) { assert.ok(['gut', 'egal', 'schlecht', 'kiste', 'halb'].includes(sz[x].ende), x); effekt(sz[x].effekt || {}, x); da.add(x); } assert.ok(!(o.probe || o.spiel) || o.sonst); } assert.equal(da.size, Object.keys(sz).length); });
test('Nackenmassage: nur für eingespielte Paare, abends, wenn das Kind schläft', () => { const m = ueberraschungen.find((u) => u.id === 'massage'); assert.ok(m.stufe >= 5 && m.kind === 'schlaeft' && m.effekt.ruhe >= 20); });
// ---- Spielstand
test('Spielstand: Neues fehlt in alten Ständen, bleibt in neuen erhalten und wird geprüft', () => {
  const s = neu(), lade = (d) => { roh = JSON.stringify(d); const l = Z.laden(); roh = null; return l; }, kopie = () => JSON.parse(JSON.stringify(s)); let d = kopie(); delete d.unordnung; delete d.tag.sonder; delete d.tag.besuch; for (const k of ['schnee', 'bad', 'besuch']) delete d.gesamt[k];
  let l = lade(d); assert.equal(l.unordnung, 0); assert.equal(l.tag.sonder, ''); assert.deepEqual(l.tag.besuch, { id: '', um: 0 }); assert.equal(l.gesamt.schnee, 0);
  d = kopie(); Object.assign(d, { unordnung: 55 }); d.tag.sonder = 'schnee'; d.tag.besuch = { id: 'kim', um: 900 }; d.gesamt.schnee = 1; l = lade(d); assert.equal(l.unordnung, 55); assert.equal(l.tag.sonder, 'schnee'); assert.deepEqual(l.tag.besuch, { id: 'kim', um: 900 }); assert.equal(l.gesamt.schnee, 1);
  d.unordnung = 1e9; d.tag.sonder = 'hagel'; d.tag.besuch = { id: 'x', um: 'y' }; d.gesamt.bad = -5; l = lade(d); assert.equal(l.unordnung, 100); assert.equal(l.tag.sonder, ''); assert.deepEqual(l.tag.besuch, { id: '', um: 0 }); assert.equal(l.gesamt.bad, 0);
});
