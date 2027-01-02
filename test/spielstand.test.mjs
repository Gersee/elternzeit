// Spielstände dürfen nie zerstört werden: Jeder Stand jeder früheren Version muss laden, und vor dem Überschreiben wird gesichert.
// test/spielstaende/ enthält je Version einen Stand, geschrieben vom Code dieser Version. Dateien dort nie anpassen, damit ein Test grün wird.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const KEY = 'elternzeit-spielstand', SICH = 'elternzeit-sicherung', speicher = new Map(); let voll = () => false;
globalThis.localStorage = { getItem: (k) => speicher.get(k) ?? null, setItem(k, v) { if (voll(k)) throw new Error('voll'); speicher.set(k, String(v)); }, removeItem: (k) => speicher.delete(k) };
const Z = await import('../js/zustand.js'), { default: version } = await import('../daten/version.js'), { default: cfg } = await import('../daten/einstellungen.js'), { default: kapitel, festtage } = await import('../daten/kapitel.js');
const ordner = new URL('spielstaende/', import.meta.url), dateien = (await readdir(ordner)).filter((d) => d.endsWith('.json')), staende = Object.fromEntries(await Promise.all(dateien.map(async (d) => [d.slice(0, -5), (await readFile(new URL(d, ordner), 'utf8')).trim()])));
const leer = () => { speicher.clear(); voll = () => false; Z.G.S = null; }, lade = (o) => { leer(); speicher.set(KEY, typeof o === 'string' ? o : JSON.stringify(o)); return Z.laden(); };
const liste = () => JSON.parse(speicher.get(SICH) || '[]');
// Jeder Wert aus alt muss unverändert in neu stehen. Neues darf dazukommen
// Ausnahme: Punkte aus der Zeit vor 1.18.0 werden auf die neue Levelkurve umgerechnet. ohnePunkte nimmt sie heraus, punkteGleich prüft sie gegen die alte Kurve, die hier fest steht
const FRUEHER = [0, 2, 5, 9, 14, 20, 27, 35, 44, 54], stufe = (xp, k) => k.findLastIndex((x) => xp >= x) + 1, weit = (xp, k) => { const l = stufe(xp, k); return l > 9 ? 1 : (xp - k[l - 1]) / (k[l] - k[l - 1]); };
const TOEPFE = ['xp', 'kxp', 'pxp', 'gxp'], ohne = (o, l) => o && Object.fromEntries(Object.entries(o).filter(([k]) => !l.includes(k)));
const ohnePunkte = (d) => { const a = ohne(d, TOEPFE); for (const v of ['vorher', 'beginn']) if (a[v]) a[v] = ohne(a[v], TOEPFE); if (a.babys) a.babys = a.babys.map((b) => ohne(b, ['kxp', 'vorher'])); return a; };
function punkteGleich(neu, alt, wo) {
  for (const k in alt) {
    const a = alt[k], n = neu[k], la = stufe(a, FRUEHER), ln = stufe(n, cfg.levelXp); assert.equal(Z.levelAus(n), ln);
    // Ein halber Weg zu Level 2 reicht jetzt ganz. Sonst bleibt das Level genau gleich und der Balken, so genau ganze Punkte es erlauben
    if (a === 1) { assert.equal(ln, 2, `${wo}.${k}`); continue; } assert.equal(ln, la, `${wo}.${k}: Level`); if (la < 10) assert.ok(Math.abs(weit(a, FRUEHER) - weit(n, cfg.levelXp)) <= 0.5 / (cfg.levelXp[la] - cfg.levelXp[la - 1]) + 1e-9, `${wo}.${k}: Fortschritt`);
  }
}
function enthaelt(neu, alt, wo) {
  if (Array.isArray(alt) && alt.every((x) => x === null || typeof x !== 'object')) return assert.deepEqual(neu, alt, wo);
  if (alt && typeof alt === 'object') { for (const k in alt) { assert.ok(neu && Object.hasOwn(neu, k), `${wo}.${k} fehlt`); enthaelt(neu[k], alt[k], `${wo}.${k}`); } if (Array.isArray(alt)) assert.equal(neu.length, alt.length, wo); return; }
  assert.equal(neu, alt, wo);
}
test('Für jede Version liegt ein Spielstand bereit', async () => {
  const alle = [...(await readFile(new URL('../VERSIONEN.md', import.meta.url), 'utf8')).matchAll(/^## (\d+\.\d+\.\d+)/gm)].map((m) => m[1]);
  for (const v of alle) assert.ok(staende[v], `test/spielstaende/${v}.json fehlt. Anlegen mit: node werkzeug/spielstand-ablegen.mjs`);
});
for (const [v, roh] of Object.entries(staende)) test(`Spielstand aus Version ${v} lädt ohne Verlust und wird gesichert`, () => {
  const { baby, version: _, ...alt } = JSON.parse(roh), s = lade(roh); assert.ok(s, 'lädt nicht');
  // Der Tagesplan darf um später erfundene Festtage wachsen, aber nur in der Zukunft. Alles andere bleibt, wie es war
  const dazu = s.plan.filter((x) => !alt.plan?.includes(x)); if (alt.plan) { for (const x of dazu) assert.ok(Object.hasOwn(festtage, x) && s.plan.indexOf(x) > s.kap, `${v}: Tag ${x}`); assert.deepEqual(s.plan.filter((x) => !dazu.includes(x)), alt.plan); }
  enthaelt({ ...s, plan: alt.plan }, alt.kurve ? alt : ohnePunkte(alt), v); assert.equal(s.kurve, 2);
  if (!alt.kurve) { for (const o of ['', 'vorher', 'beginn']) for (const t of TOEPFE) punkteGleich((o ? s[o] : s)[t], (o ? alt[o] : alt)?.[t], `${v} ${o}.${t}`); (alt.babys || []).forEach((b, i) => { punkteGleich(s.babys[i].kxp, b.kxp, `${v} Kind ${i}`); punkteGleich(s.babys[i].vorher, b.vorher, `${v} Kind ${i} vorher`); }); }
  if (baby) { assert.equal(s.babys[0].name, baby.name); enthaelt(s.babys[0].k, baby.k, 'baby'); }
  assert.equal(speicher.get(KEY), roh, 'Laden allein ändert nichts');
  Z.G.S = s; assert.ok(Z.speichern()); assert.deepEqual(liste().map((x) => x.stand), v === version ? [] : [roh]);
  const nochmal = Z.laden(); assert.deepEqual(nochmal, s); assert.equal(nochmal.version, version);
  s.geld++; assert.ok(Z.speichern()); assert.equal(liste().length, v === version ? 0 : 1, 'nur einmal sichern');
});
test('Levelkurve: Umrechnen verliert nie ein Level, passiert nur einmal und ordnet nichts um', () => {
  const um = Array.from({ length: 200 }, (_, x) => Z.punkteUmrechnen(x, FRUEHER)); um.forEach((n, x) => { assert.ok(Number.isInteger(n)); assert.ok(Z.levelAus(n) >= stufe(x, FRUEHER), `${x} Punkte`); if (x) assert.ok(n >= um[x - 1]); });
  const s = lade(staende['1.16.1']), wieder = lade(s); assert.deepEqual(wieder.xp, s.xp); assert.deepEqual(wieder.babys, s.babys); assert.deepEqual(wieder.vorher, s.vorher);
  for (const kurve of ['x', null, -3, 99, '__proto__']) assert.ok(lade({ ...JSON.parse(staende['1.16.1']), kurve }), String(kurve));
  const rein = JSON.stringify(JSON.parse(staende['1.16.1'])), d = JSON.parse(rein); lade(d); assert.equal(JSON.stringify(d), rein);
});
test('Unlesbare und neuere Stände werden vor dem Überschreiben aufgehoben', () => {
  const gut = staende['1.5.0'];
  for (const roh of ['{kaputt', JSON.stringify({ ...JSON.parse(gut), v: 2 }), JSON.stringify({ ...JSON.parse(gut), version: '99.0.0' })]) {
    lade(roh); Z.G.S = JSON.parse(JSON.stringify(Z.laden() || lade(gut))); speicher.set(KEY, roh); assert.ok(Z.speichern()); assert.equal(liste()[0].stand, roh);
  }
});
test('Ohne Sicherung wird nicht überschrieben', () => {
  const roh = staende['1.0.0']; Z.G.S = lade(roh); const S = Z.laden(); Z.G.S = S; voll = (k) => k === SICH;
  assert.equal(Z.speichern(), false); assert.equal(speicher.get(KEY), roh); voll = () => false; assert.ok(Z.speichern()); assert.equal(liste()[0].stand, roh);
  // Ist der neue Stand selbst nicht lesbar, bleibt der alte stehen
  const s = lade(roh); Z.G.S = { ...s, kap: 'x' }; assert.equal(Z.speichern(), false); assert.equal(speicher.get(KEY), roh);
});
test('Sicherungen: einspringen, zurückholen, begrenzen, löschen', () => {
  const a = staende['1.0.0'], b = staende['1.5.0']; Z.G.S = lade(a); Z.speichern(); const neu = speicher.get(KEY);
  speicher.set(KEY, '{kaputt'); assert.ok(Z.unlesbar()); assert.equal(Z.laden().geld, 333, 'Sicherung springt ein'); speicher.set(KEY, neu);
  assert.ok(Z.zurueckholen(a)); assert.equal(speicher.get(KEY), a); assert.equal(liste()[0].stand, neu, 'jetziger Stand bleibt erhalten'); assert.equal(Z.zurueckholen('{kaputt'), false); assert.equal(speicher.get(KEY), a);
  for (let i = 0; i < 8; i++) { speicher.set(KEY, JSON.stringify({ ...JSON.parse(b), geld: i })); Z.G.S = Z.laden(); assert.ok(Z.speichern()); } assert.equal(liste().length, 5); assert.equal(Z.sicherungen()[0].S.geld, 7);
  Z.loeschen(); assert.equal(Z.laden(), null, 'beendetes Spiel kommt nicht von selbst zurück'); assert.equal(liste().length, 5); Z.loeschen(true); assert.equal(speicher.size, 0);
  for (const x of ['7', '{}', '[null,7,{"stand":5},{"stand":"{"}]']) { speicher.set(SICH, x); assert.deepEqual(Z.sicherungen(), []); }
});
test('Laden rührt das laufende Spiel nicht an', () => { Z.G.S = lade(staende['1.5.0']); const S = Z.G.S; Z.G.aufstiege = ['x']; Z.laden(); assert.equal(Z.G.S, S); assert.deepEqual(Z.G.aufstiege, ['x']); Z.G.aufstiege = []; });
test('Tagesplan: neue und weggefallene Tage lassen das Spiel am selben Tag weiterlaufen', () => {
  const d = JSON.parse(staende['1.5.0']), id = d.plan[d.kap], gesund = (s) => { assert.deepEqual(s.plan.filter((x) => /^\d+$/.test(x)), kapitel.map((_, i) => String(i + 1))); assert.equal(new Set(s.plan).size, s.plan.length); assert.ok(Z.tagDaten(s)); };
  for (let n = 0; n < 30; n++) {
    // Stand aus einer Zeit ohne Festtage: der künftige kommt dazu, der verpasste nicht
    let s = lade({ ...d, plan: kapitel.map((_, i) => String(i + 1)), kap: 9 }); gesund(s); assert.equal(s.plan[s.kap], '10'); assert.ok(!s.plan.includes('geburtstag')); for (const f of s.plan.filter((x) => Object.hasOwn(festtage, x))) assert.ok(s.plan.indexOf(f) > s.kap);
    // Ein früherer Festtag fällt weg: gleicher Tag, Kinder gleich alt, Geburt bleibt in der Zukunft
    const plan = ['1', 'ostern', ...d.plan.slice(1)]; s = lade({ ...d, plan, kap: d.kap + 1, babys: [{ ...d.babys[0], seit: 8 }], babyAb: d.kap + 3, babySeit: 9, flags: { date: d.kap + 2 } });
    gesund(s); assert.equal(s.plan[s.kap], id); assert.equal(s.kap, d.kap); assert.equal(s.babys[0].seit, 7); assert.equal(s.plan[s.babyAb], plan[d.kap + 3]); assert.equal(s.babySeit, 8); assert.equal(s.flags.date, s.kap + 1); assert.equal(s.geld, 333);
    // Ein Kapitel kommt früher dazu
    s = lade({ ...d, plan: d.plan.filter((x) => x !== '4'), kap: d.kap - 1 }); gesund(s); assert.equal(s.plan[s.kap], id);
    // Der heutige Tag fällt weg
    s = lade({ ...d, plan: ['1', '2', 'ostern', ...d.plan.slice(2)], kap: 2 }); gesund(s); assert.equal(s.plan[s.kap], '2');
  }
  gesund(lade({ ...d, plan: ['1', '1', 'x'] })); gesund(lade({ ...d, plan: 7 }));
});
test('Weggefallene Quests, Szenen und Bücher bringen das Spiel nicht zum Absturz', () => {
  const d = JSON.parse(staende['1.5.0']), s = lade({ ...d, quests: [{ id: 'gibtsnicht', ab: 1 }, d.quests[0]], quest: { id: d.quest.id, szene: 'gibtsnicht' }, buch: { nr: 999, x: 1, y: 1 } });
  assert.deepEqual(s.quests, [d.quests[0], { id: d.quest.id, ab: 0 }]); assert.equal(s.quest, null); assert.equal(s.buch, null); assert.equal(lade({ ...d, quest: { id: 'gibtsnicht', szene: 'x' } }).quest, null);
});
test('Geld ruht: Der Wert bleibt in alten Ständen erhalten, und nichts verändert ihn', () => {
  for (const [v, roh] of Object.entries(staende)) { const s = lade(roh); assert.equal(s.geld, JSON.parse(roh).geld, v); Z.G.S = s; Z.wirke({ ruhe: -5, ich: 5 }); assert.equal(s.geld, JSON.parse(roh).geld, v); }
});
