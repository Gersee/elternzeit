// Der Alltag: Uhr, Bedürfnisse, Aktionen, Partner, Quests des Tages, Herzmomente, Tagesende.
import cfg from '../daten/einstellungen.js';
import alltag from '../daten/alltag.js';
import pausen from '../daten/pausen.js';
import buecher from '../daten/buecher.js';
import sprueche from '../daten/sprueche.js';
import ausfluege from '../daten/ausfluege.js';
import { speisekarte, partnerTexte, partner as partnerSkills } from '../daten/familie.js';
import { eigenschaften, typen } from '../daten/charaktere.js';
import { regeln, momente, freuden } from '../daten/herz.js';
import { G, BEDARF, KINDBEDARF, opt, klemme, wahl, eigen, faktor, verlustFaktor, level, lerne, bekannt, chance, wirke, vergeht, uhr, minuten, speichern, tagLeer, tagDaten, herz, fuelle } from './zustand.js';
import { $, el, warte, melde, dialog, blende, hudStart, hudNeu, tempoSek } from './ui.js';
import { stadt } from './karte.js';
import { eingabe } from './eingabe.js';
import { iconEl } from './icons.js';
import { alleQuests, starteQuest, questZiel, ankunft, setzeSchauplatz } from './quests.js';
import * as schau from './schauplatz.js';
import { minispiel } from './minispiele.js';
import { film, filmTag, filmId } from './film.js';
import { groesse, kam, zuWelt, folge, maleStadt, maleSchauplatz } from './zeichnen.js';
import { ton, musik, vibriere } from './ton.js';
import { album } from './menue.js';
import { zeigeAufstiege, rueckblick } from './anzeigen.js';
import { erschwernis } from './wirkung.js';

setzeSchauplatz(schau.starte);
const nah = (a, b, r = 22) => Math.hypot(a.x - b.x, a.y - b.y) < r;
const zwischen = ([a, b]) => a + Math.random() * (b - a);
let R = null, laeuft = false, letzte = 0, ende = null, sperreKlick = 0;
export const lauf = () => R;

// ---- Start
export function spiele() { // läuft bis zum Finale oder bis zum Verlassen
  G.stadt ||= stadt(); G.karte = G.stadt; G.schau = null; G.halt = 0; G.folge = null; G.melde = melde; G.kapitel = tagDaten();
  G.teleport = (o) => { const z = G.karte.orte[o]; if (z) { R.p.x = z.x; R.p.y = z.y + 4; R.spur = []; R.kind.x = R.p.x - 8; R.kind.y = R.p.y; R.weg = null; G.S.rad = false; folge(G.karte, R.p, true); } };
  const S = G.S, frisch = !S.x && !S.y;
  R = { p: { x: S.x || 10.5 * 16, y: S.y || 9.4 * 16, r: 0 }, kind: { x: S.x || 168, y: S.y || 150, r: 0 }, spur: [], weg: null, partner: { x: 11 * 16, y: 14 * 16, r: 0, da: false, t: 3, weg: [] }, leute: [], autos: [], blasen: [], partikel: [], hinweise: [], ziel: null, pause: null, drin: true, tuer: 0,
    freude: S.min + 40, moment: 0, schreiT: 0, auto: 0, speicher: 0, hilfe: 0, nochmal: 0, erstesMal: {} };
  S.x = R.p.x; S.y = R.p.y; R.drin = G.karte.innen(R.p.x, R.p.y);
  for (let i = 0; i < 7; i++) R.leute.push(mensch());
  for (const [y, dx] of [[23 * 16, -1], [25 * 16, 1]]) for (let i = 0; i < 3; i++) R.autos.push({ x: i * 400 + Math.random() * 200, y, dx, dy: 0, v: 55 + Math.random() * 25, f: wahl(['#4f9fd8', '#ffc93c', '#f4ead2', '#6bb04a', '#9277c9']) });
  for (const [x, dy] of [[37 * 16, 1], [39 * 16, -1]]) for (let i = 0; i < 2; i++) R.autos.push({ x, y: i * 420 + Math.random() * 200, dx: 0, dy, v: 55 + Math.random() * 25, f: wahl(['#e5706b', '#4fb3bf', '#f4ead2']) });
  groesse(); folge(G.karte, R.p, true); hudStart(); musik('tag'); laeuft = true; letzte = performance.now(); eingabe.aktion = druecke; $('aktion').onclick = druecke;
  requestAnimationFrame(bild); const p = new Promise((r) => { ende = r; });
  if (frisch) tagAnfang(true); else tagesplanSicher();
  return p;
}
export function verlasse(wie = 'menue') { laeuft = false; if (G.S) speichern(); musik(null); $('hud').hidden = true; $('aktion').hidden = true; $('balken').hidden = true; ende?.(wie); }
addEventListener('visibilitychange', () => { if (document.hidden && laeuft && G.S && !G.schau) speichern(); });
const tagesplanSicher = () => { if (!G.S.min) G.S.min = cfg.tagBeginn; };

// ---- Tagesbeginn
const gewichtFuer = (art, id) => eigen().reduce((g, e) => g * (e[art]?.[id] ?? 1), typen[G.S.typ][art]?.[id] ?? 1);
const orteIn = (q) => Object.values(q.szenen).flatMap((s) => (s.optionen || []).map((o) => o.schauplatz)).filter(Boolean);
function erfuellt(w) { if (!w) return true; const S = G.S; return w.skill ? bekannt(w.skill[0]) && level(w.skill[0]) >= w.skill[1] : w.eigen ? S.eigen.includes(w.eigen) : w.typ ? S.typ === w.typ : w.merke ? !!S.flags[w.merke] : true; }
export function ziehe(liste, n) { // gewichtetes Auslosen ohne Zurücklegen
  const a = liste.filter(([, g]) => g > 0), aus = [];
  while (a.length && aus.length < n) { let z = Math.random() * a.reduce((s, [, g]) => s + g, 0), i = 0; while (i < a.length - 1 && (z -= a[i][1]) > 0) i++; aus.push(a.splice(i, 1)[0][0]); }
  return aus;
}
export function tagesplan() {
  const S = G.S, K = G.kapitel, st = K.stufe, fest = K.quests.map((q) => q.id);
  const pool = [...alleQuests.values()].filter((q) => q.vorrat && q.ab <= st && q.bis >= st && !S.fertig.includes(q.id) && !fest.includes(q.id) && (!q.zweit || S.baby) && (!q.kitaZeit || K.kita) && erfuellt(q.wenn))
    .map((q) => [q, gewichtFuer('quests', q.id) * orteIn(q).reduce((g, o) => g * gewichtFuer('schau', o), 1) * (q.wenn ? 2.5 : 1) * (q.bis === st ? 1.4 : 1)]);
  S.quests = [...K.quests.map((q) => ({ id: q.id, ab: minuten(q.ab) })), ...ziehe(pool, K.extra ?? 3).map((q) => ({ id: q.id, ab: minuten(q.um) + Math.floor(Math.random() * 90) }))];
  const moeglich = [['supermarkt', st >= 5, 0.3], ['spielplatz', st >= 5, 0.34], ['garderobe', !!K.kita, 0.3], ['abend', st >= 4 && !K.fest && st < 13 && !S.quests.some((q) => alleQuests.get(q.id).ausloeser === 'abend'), 0.3 + eigen().reduce((s, e) => s + (e.abendWach || 0), 0)]];
  S.tag.schau = moeglich.filter(([id, geht, p]) => geht && Math.random() < klemme(p * (S.gewicht[id] ?? 1) * gewichtFuer('schau', id), 0, 0.95)).map(([id]) => id);
}
async function tagAnfang(erster) {
  const S = G.S; G.halt++; G.kapitel = tagDaten(); const K = G.kapitel;
  S.tag = tagLeer(); S.min = cfg.tagBeginn + eigen().reduce((s, e) => s + (e.beginn || 0), 0); S.letzteQuest = S.min - 20; S.sperre = {}; S.kita = K.kita ? 'zu' : 'fertig'; S.kindOrt = 'dabei'; S.kindBis = 0; S.imBett = false; S.rad = false; S.quest = null; delete S.flags.date;
  if (!erster) { S.k = { hunger: 48, windel: 42, muede: 96, naehe: 72, luft: 92 }; S.geld += cfg.kindergeld; }
  if (S.baby) S.baby.k = { hunger: 55, windel: 50, naehe: 70 };
  const o = G.karte.orte.elternbett; Object.assign(R.p, { x: o.x, y: o.y + 8 }); Object.assign(R.kind, { x: o.x - 8, y: o.y + 8 }); R.spur = []; R.weg = null; R.pause = null; R.drin = true; R.freude = S.min + zwischen(regeln.freudeAlle); R.blasen = []; folge(G.karte, R.p, true); S.x = R.p.x; S.y = R.p.y;
  const frei = buecher.map((_, i) => i).filter((i) => !S.buecher.includes(buecher[i].titel)); S.buch = frei.length && Math.random() < 0.75 ? (([x, y]) => ({ nr: wahl(frei), x, y }))(wahl(G.karte.buchplaetze)) : null;
  tagesplan();
  await blende(K.titel, K.motto, 3200); await filmTag(K);
  if (S.babyAb && !S.baby && S.kap >= S.babyAb) { const n = wahl(cfg.zweites.namen.filter((x) => x !== S.kind.name)); S.baby = { name: n, k: { hunger: 70, windel: 70, naehe: 80 } }; await filmId('geschwister'); await starteQuest('geschwister'); }
  else if (S.paarAbende >= cfg.zweites.abende && !S.baby && !S.babyAb && K.stufe >= cfg.zweites.abKapitel && K.stufe <= cfg.zweites.bisKapitel && !K.fest) { S.babyAb = S.kap + 1 + (Math.random() < 0.5); await starteQuest('zwei_striche'); }
  if (S.kap === 3 && S.eigenBekannt < 2) { S.eigenBekannt = 2; const e = eigenschaften[S.eigen[1]]; await dialog({ titel: `Es stellt sich heraus: ${e.name}`, text: `{kind} hat noch eine Seite. ${e.text}`, icon: 'frage', optionen: [{ text: 'Auch das noch. Auch das lieb.' }] }); }
  if (erster) { const e = eigenschaften[S.eigen[0]]; await dialog({ titel: `Das ist {kind}: ${e.name}`, text: e.text, icon: 'herz', optionen: [{ text: 'Hallo, du.' }] }); await dialog({ titel: 'So geht Elternsein', icon: 'herz', text: 'Finger auf die Welt und ziehen: laufen. Oder hintippen. Der gelbe Knopf macht, was gerade dran ist. Der Pfeil zeigt, was am dringendsten ist. Sinkt dein Herz, keine Sorge: Dafür hast du {kind}.', optionen: [{ text: 'Verstanden. Glaube ich.' }] }); }
  else if (Math.random() < 0.5) melde('info', 'Guten Morgen', wahl(sprueche.tipps));
  musik('tag'); G.halt--; speichern();
}

// ---- Bildschleife
function bild(t) {
  if (!laeuft) return; const dt = Math.min(0.05, (t - letzte) / 1000); letzte = t; groesse();
  const s = G.schau;
  if (s && s.d.art) { if (!G.halt) schau.tick(dt, eingabe); if (G.schau) maleSchauplatz(s, dt); }
  else if (s?.karte) { if (!G.halt && s.laeuft) { laufe(s.p, s.karte, dt, 78 * (1 + level('logistik') * 0.015), s); schau.tick(dt, eingabe); } if (G.schau) maleSchauplatz(s, dt); }
  else { if (!G.halt) tick(dt); if (!laeuft) return; hinweise(); maleStadt(R, dt); }
  knopf(); hudNeu(R.ziel && { icon: R.ziel.icon, text: R.ziel.text }); requestAnimationFrame(bild);
}
function laufe(p, k, dt, v, halter) {
  if (eingabe.tippen) { const z = zuWelt(eingabe.tippen.x, eingabe.tippen.y); eingabe.tippen = null; let o = z; for (const q of Object.values(k.orte || {})) if (nah(q, { x: z.x, y: z.y + 6 }, 20)) o = q; halter.weg = k.weg(p.x, p.y, o.x, o.y) || (k.blockiert(Math.floor(p.x / 16), Math.floor((p.y - 2) / 16)) ? [[p.x, p.y]] : null); }
  let x = eingabe.x, y = eingabe.y;
  if (Math.hypot(x, y) > 0.1) halter.weg = null;
  else if (halter.weg?.length) { while (halter.weg.length && Math.hypot(halter.weg[0][0] - p.x, halter.weg[0][1] - p.y) < 3) halter.weg.shift(); if (halter.weg.length) { const [a, b] = halter.weg[0], l = Math.hypot(a - p.x, b - p.y); x = (a - p.x) / l; y = (b - p.y) / l; } }
  const l = Math.hypot(x, y); p.geht = false; if (l < 0.1) return false;
  p.geht = k.bewege(p, x * v * dt, y * v * dt); p.r = Math.abs(x) > Math.abs(y) ? (x > 0 ? 3 : 2) : y > 0 ? 0 : 1; if (!p.geht && halter.weg) { halter.fest = (halter.fest || 0) + dt; if (halter.fest > 0.4) { halter.weg = null; halter.fest = 0; } } else halter.fest = 0; return p.geht;
}

// ---- Ein Augenblick Alltag
const partnerDa = () => { const S = G.S, h = S.min / 60; return !!G.kapitel.partnerFrei || h < 8.5 || h >= 17; };
const schreit = () => G.S.kindOrt === 'dabei' && Object.entries(G.S.k).some(([k, v]) => v <= 5 && G.kapitel.bedarf[k]);
const babySchreit = () => G.S.baby && G.S.kindOrt !== 'partner' && Object.values(G.S.baby.k).some((v) => v <= 5);
function tick(dt) {
  const S = G.S, K = G.kapitel, min = dt * 60 / tempoSek(opt.tempo) * (R.pause ? 3.2 : 1), h = min / 60, k = G.karte, P = R.p;
  S.min += min;
  for (const b in S.b) S.b[b] = klemme(S.b[b] - cfg.verlust[b] * verlustFaktor(b) * h);
  if (S.kindOrt === 'dabei' || S.kindOrt === 'schlaeft') { const f = S.kindOrt === 'dabei' ? 1 : S.imBett ? 0 : 0.35; for (const b in S.k) if (b !== 'muede' || S.kindOrt === 'dabei') S.k[b] = klemme(S.k[b] - K.bedarf[b] * faktor('bedarf', b) * h * f * (b === 'naehe' ? 1 - level('kind:mut') * 0.03 : 1)); }
  if (S.baby && S.kindOrt !== 'partner') for (const b in S.baby.k) S.baby.k[b] = klemme(S.baby.k[b] - cfg.zweites.bedarf[b] * h * 0.75);
  const laut = schreit() + !!babySchreit();
  if (laut) { S.tag.schrei += h; S.b.ruhe = klemme(S.b.ruhe - cfg.ruheProSchreiStunde * laut * (1 - level('nerven') * 0.07) * h); R.schreiT -= dt; if (R.schreiT <= 0) { R.schreiT = 3.2; ton('weinen'); const wer = schreit() ? kindPos() : P; sag('Uäääääh!', wer, 1.6); } }
  const not = Object.values(S.b).filter((v) => v < 25).length; herz(-(regeln.proStunde + regeln.proNot * not + regeln.proSchrei * laut) * h);
  // Bewegung
  const vorher = [P.x, P.y];
  if (!R.pause) { const mitKind = S.kindOrt === 'dabei' && K.kind === 'laeuft' && !S.rad; laufe(P, k, dt, S.rad ? cfg.radtempo : cfg.gehtempo * (1 + level('logistik') * 0.02) * (mitKind ? 0.93 * faktor('tempo') : 1), R); }
  tuer(vorher); S.x = P.x; S.y = P.y; if (P.geht) R.spur.push([P.x, P.y]); if (R.spur.length > 60) R.spur.shift();
  kindFolgt(dt); partnerTick(dt, h); strasse(dt);
  for (const l of [R.blasen, R.partikel]) for (let i = l.length; i--;) { l[i].t -= dt; if (l[i].v) l[i].y -= l[i].v * dt; if (l[i].t <= 0) l.splice(i, 1); }
  if ((R.speicher += dt) > 10) { R.speicher = 0; speichern(); }
  if (S.buch && nah(P, S.buch, 14)) return liesBuch();
  if (R.pause) pauseTick(min);
  ereignisse();
}
const kindPos = () => G.S.kindOrt === 'dabei' && G.kapitel.kind !== 'trage' ? R.kind : R.p;
export function sag(text, wer, t = 2.6, art) { R.blasen = R.blasen.filter((b) => b.wer !== wer); R.blasen.push({ text: fuelle(text), wer, t, art }); }
function streue(icon, wo, n = 4) { for (let i = 0; i < n; i++) R.partikel.push({ icon, x: wo.x - 10 + Math.random() * 20, y: wo.y - 22 - Math.random() * 10, v: 14 + Math.random() * 12, t: 0.9 + Math.random() * 0.8, g: 0.7 + Math.random() * 0.5 }); }
function kindFolgt() {
  const K = R.kind, P = R.p; if (G.S.kindOrt !== 'dabei') return;
  const d = Math.hypot(P.x - K.x, P.y - K.y); K.geht = false; if (d > 90) { K.x = P.x; K.y = P.y; R.spur = []; return; }
  while (R.spur.length > 9) { const [x, y] = R.spur[0]; if (Math.hypot(P.x - x, P.y - y) < 13 && R.spur.length < 14) break; const dx = x - K.x, dy = y - K.y; K.x = x; K.y = y; R.spur.shift(); K.geht = true; if (Math.hypot(dx, dy) > 0.2) K.r = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1; break; }
  if (R.spur.length > 24) R.spur.shift();
}
function tuer([ax, ay]) {
  const S = G.S, k = G.karte, P = R.p, d = k.innen(P.x, P.y); if (d === R.drin) return;
  if (!d && S.kindOrt === 'schlaeft' && !partnerDa()) { P.x = ax; P.y = ay - 3; R.weg = null; if (S.min > R.tuer) { R.tuer = S.min + 25; melde('schlecht', '{kind} schläft', 'Allein lassen geht nicht. Warten, bis {partner} da ist, oder am Bett wecken.'); } return; }
  R.drin = d; if (d) { S.rad = false; return; }
  if (S.kindOrt === 'dabei') { const q = S.quests.find((q) => alleQuests.get(q.id)?.ausloeser === 'tuer' && q.ab <= S.min); if (q) { R.weg = null; return quest(q.id); }
    if (G.kapitel.stufe >= 5 && !S.sperre.anziehen && Math.random() < 0.5) { S.sperre.anziehen = 9999; R.weg = null; return anziehen(); } S.sperre.anziehen ||= 9999; }
}
async function tu(f) { if (G.halt) return; G.halt++; eingabe.tippen = null; try { await f(); if (laeuft && G.S) await zeigeAufstiege(); } catch (e) { console.error(e); } finally { G.halt = Math.max(0, G.halt - 1); } nachlauf(); }
const quest = (id) => tu(() => starteQuest(id));
const anziehen = () => tu(async () => { const ok = await minispiel('Anziehen', { art: 'anziehen' }, level('improvisation'), 'improvisation'); lerne('improvisation', 1); lerne('kind:selbst', 1); vergeht(ok ? 8 : 25); if (ok) herz(regeln.aufgabeGut); melde(ok ? 'gut' : 'schlecht', ok ? 'Angezogen!' : 'Teilweise angezogen', ok ? '{kind} betrachtet sich im Spiegel. „Schick.“' : 'Zwei verschiedene Schuhe, Pulli auf links. {kind} sagt: „Schick.“ Recht hat es.'); });

// ---- Was von selbst passiert
function nachlauf() { // offene Folgen eines Ereignisses abarbeiten
  if (G.halt || !laeuft || !G.S) return; const S = G.S;
  if (G.folge) { const f = G.folge; G.folge = null; return tu(() => starteQuest(f)); }
  if (G.film) { const f = G.film; G.film = null; return tu(() => filmId(f)); }
  if (S.kindOrt === 'partner' && S.kindBis - S.min > 170) S.k = { hunger: 80, windel: 80, muede: Math.max(50, S.k.muede), naehe: 80, luft: 80 };
}
function ereignisse() {
  const S = G.S, K = G.kapitel; if (G.halt) return;
  if (S.herz <= regeln.schwelle && !G.halt) return herzmoment();
  for (const b in S.b) if (S.b[b] <= 0) return zusammenbruch(b);
  if (S.kindOrt === 'schlaeft' && !S.imBett && S.min >= S.kindBis) { S.kindOrt = 'dabei'; S.k.muede = 100; S.k.naehe = klemme(S.k.naehe, 35); const b = G.karte.orte.kinderbett; Object.assign(R.kind, { x: R.p.x, y: R.p.y }); R.spur = []; melde('info', '{kind} ist wach', wahl(['Gut gelaunt! Das hält nie lange, also schnell knutschen.', 'Ein roter Abdruck auf der Backe. Unfassbar niedlich.', 'Es steht im Bett und winkt.'])); ton('hinweis'); streue('herz', b, 3); }
  if (S.kindOrt === 'partner' && (S.min >= S.kindBis || !partnerDa())) { S.kindOrt = 'dabei'; Object.assign(R.kind, { x: R.p.x, y: R.p.y }); R.spur = []; for (const b in S.k) S.k[b] = Math.max(S.k[b], 55); melde('info', 'Übergabe', wahl(partnerTexte.zurueck)); }
  if (K.kita && S.kita === 'zu' && S.min > cfg.kita.bringenBis) { S.kita = 'fertig'; melde('schlecht', 'Die Kita hat zugemacht', 'Bringzeit verpasst. Heute betreust du. Ganztags, offenes Konzept.'); }
  if (S.kita === 'dort' && S.min > cfg.kita.abholenBis + 45) return tu(async () => { holeKind(true); S.geld -= 10; herz(-6); await dialog({ titel: 'Die Kita klingelt an der Tür', text: 'Die Erzieherin bringt {kind} persönlich vorbei. Sie wohnt „eh in der Richtung“. {kind} fand es großartig. Du überweist 10 Euro in die Kaffeekasse und schämst dich in Raten.', icon: 'kita' }); });
  if (S.kita === 'dort' && S.min > cfg.kita.abholenAb && !S.sperre.abholinfo) { S.sperre.abholinfo = 1; melde('info', 'Abholzeit', '{kind} wartet ab jetzt in der Kita. Bis 16 Uhr, danach mit Blick.'); }
  if (S.min > cfg.bettzeitAb && !S.imBett && !S.sperre.bettinfo && !K.quests.some((q) => S.quests.some((x) => x.id === q.id))) { S.sperre.bettinfo = 1; melde('info', 'Bettzeit', 'Die gefährlichste Stunde des Tages. {kind} ist „gar nicht müde“.'); }
  if (S.min > R.freude && S.kindOrt === 'dabei' && !schreit()) freude();
  if (S.min > R.nochmal && !R.drin && !S.rad) passant();
  if (R.pause) return;
  // Verabredung, Abend, Tagesquests
  if (S.flags.date === S.kap + 1 && S.min > 20.25 * 60) { delete S.flags.date; if (!S.imBett || !partnerDa()) { melde('schlecht', 'Abendessen verschoben', '{kind} ist noch wach und möchte wissen, was „romantisch“ heißt.'); return; } const q = [...alleQuests.values()].find((q) => q.ausloeser === 'date' && !S.fertig.includes(q.id)); if (q) return quest(q.id); }
  if (S.imBett && S.min > S.tag.bettUm + 25 && S.tag.schau.includes('abend')) { S.tag.schau = S.tag.schau.filter((x) => x !== 'abend'); return tu(async () => { await dialog({ titel: 'Tapp, tapp, tapp', text: 'Du sitzt. {partner} sitzt. Eine Hand liegt auf einer anderen Hand. Da geht die Tür auf. „Ich kann nicht schlafen. Und ich hab Durst. Und warum ist der Mond?“', icon: 'mond', optionen: [{ text: 'Auf in die Abendbegleitung' }] }); await schau.starte('abend'); }); }
  if (S.quest) return;
  if (S.min - S.letzteQuest >= cfg.questAbstand) for (const e of [...S.quests].sort((a, b) => a.ab - b.ab)) {
    const q = alleQuests.get(e.id); if (!q || e.ab > S.min) continue;
    const da = S.kindOrt === 'dabei' || q.ohneKind;
    if (q.ausloeser === 'zeit' ? da && (!q.kitaZeit || S.kita === 'dort') && !(S.imBett && !q.ohneKind) : q.ausloeser === 'abend' && S.imBett && S.min > S.tag.bettUm + 25) return quest(q.id);
  }
  if (S.min >= cfg.tagEnde && !(S.quest && S.min < 25 * 60)) return tagesende(true);
}
const nachAktion = async (id) => { const S = G.S, e = S.quests.find((q) => alleQuests.get(q.id)?.ausloeser === 'aktion:' + id && q.ab <= S.min); if (e && !S.quest) await starteQuest(e.id); };
function freude() {
  const S = G.S, st = G.kapitel.stufe; R.freude = S.min + zwischen(regeln.freudeAlle); const f = wahl(freuden.filter((f) => f.ab <= st && f.bis >= st)); if (!f) return;
  sag(wahl(f.texte), kindPos(), 3.4, 'herz'); streue('herz', kindPos(), 5); herz(regeln.freude); wirkeStill('ruhe', 2); ton('kuss');
}
const wirkeStill = (b, n) => { G.S.b[b] = klemme(G.S.b[b] + n); };
function passant() {
  const w = R.leute.find((w) => nah(w, R.p, 26)); if (!w) return; R.nochmal = G.S.min + 95; const nett = Math.random() < 0.42; sag(wahl(nett ? sprueche.passantenNett : sprueche.passanten), w, 3.6, nett && 'herz'); w.steht = 3;
  if (nett) { herz(4); wirkeStill('ruhe', 3); } else wirkeStill('ruhe', -2);
}
export function herzmoment() {
  return tu(async () => {
    const S = G.S, st = G.kapitel.stufe, passt = (m) => m.ab <= st && m.bis >= st && (!m.eigen || S.eigen.includes(m.eigen)) && (!m.baby || S.baby);
    let m = momente.filter((m) => passt(m) && !S.album.includes(m.id)); const spezial = m.filter((q) => q.eigen || q.baby); m = spezial.length && Math.random() < 0.6 ? wahl(spezial) : m.length ? wahl(m) : wahl(momente.filter(passt));
    if (R.pause) R.pause = null; $('balken').hidden = true;
    if (S.kindOrt !== 'schlaeft' || !S.imBett) { if (S.kita !== 'dort') S.kindOrt = S.kindOrt === 'schlaeft' ? 'schlaeft' : S.kindOrt; }
    musik('nacht'); ton('kuss'); await blende('Moment mal', 'Das Herz ist fast leer. Und dann …', 2300, 'warm');
    await film({ id: 'herz', szenen: [{ dauer: 5.5, buehne: m.buehne, text: m.titel, akteure: m.akteure, dinge: [...(m.dinge || []), { icon: 'herz', x: 30, y: 30, fliegt: true }, { icon: 'herz', x: 72, y: 20, fliegt: true }] }] });
    const neu = !S.album.includes(m.id); if (neu) S.album.push(m.id); S.herz = 100; S.tag.herz = (S.tag.herz || 0) + 1; for (const b in regeln.geschenk) wirkeStill(b, regeln.geschenk[b]);
    for (const b in S.k) S.k[b] = Math.max(S.k[b], 45); if (S.baby) for (const b in S.baby.k) S.baby.k[b] = Math.max(S.baby.k[b], 45);
    ton('level'); vibriere(30); await dialog({ titel: m.titel, text: m.text, icon: m.bild, chips: [['Herz wieder voll', true], ...(neu ? [['Neu im Album', true]] : [])], optionen: [{ text: 'Genau dafür' }] }); musik('tag'); streue('herz', R.p, 10); speichern();
  });
}
function zusammenbruch(b) {
  return tu(async () => { const S = G.S, [titel, text] = sprueche.zusammenbruch[b]; R.pause = null; $('balken').hidden = true; S.tag.kollaps++; herz(regeln.zusammenbruch); S.b[b] = 30; vergeht(40); await dialog({ titel, text, icon: BEDARF[b][1], chips: [[`${BEDARF[b][0]} war auf null`, false], ['40 Minuten', false]], optionen: [{ text: 'Kopf hoch. Weiter.' }] }); });
}
function liesBuch() { return tu(async () => { const S = G.S, b = buecher[S.buch.nr]; S.buch = null; S.buecher.push(b.titel); await dialog({ titel: b.titel, text: b.text, icon: 'buch', chips: [[`+${b.xp} Erfahrung`, true]], optionen: [{ text: 'Im Gehen lesen' }] }); lerne(b.skill, b.xp); }); }

// ---- Partner
function partnerTick(dt, h) {
  const S = G.S, Q = R.partner, k = G.karte, da = partnerDa();
  if (da !== Q.da) { Q.da = da; if (da) { Q.x = 17 * 16; Q.y = 16.4 * 16; Q.weg = []; if (S.min > 17 * 60) melde('info', '{partner} ist da', S.kindOrt === 'dabei' ? '„Na, wie war euer Tag?“ Du lachst sehr lange.' : 'Verstärkung! Müde, aber Verstärkung.'); } }
  if (!da) return; Q.geht = false; Q.t -= dt;
  if (Q.weg.length) { const [a, b] = Q.weg[0], l = Math.hypot(a - Q.x, b - Q.y); if (l < 2) Q.weg.shift(); else { const v = 42 * dt; Q.x += (a - Q.x) / l * Math.min(l, v); Q.y += (b - Q.y) / l * Math.min(l, v); Q.geht = true; Q.r = Math.abs(a - Q.x) > Math.abs(b - Q.y) ? (a > Q.x ? 3 : 2) : b > Q.y ? 0 : 1; } }
  else if (Q.t <= 0) { Q.t = 5 + Math.random() * 8; const z = k.orte[wahl(['sofa', 'herd', 'schreibtisch', 'wickeltisch', 'kaffeemaschine', 'kinderbett', 'elternbett'])]; Q.weg = k.weg(Q.x, Q.y, z.x, z.y) || []; }
  if (S.kindOrt === 'partner') { for (const b in S.k) S.k[b] = klemme(S.k[b] + 60 * h); return; }
  R.hilfe += h; if (R.hilfe < 0.8 || !R.drin || S.kindOrt !== 'dabei') return; R.hilfe = 0;
  if (Math.random() < 0.06 + level('partner:sehen') * 0.07) { const [b] = Object.entries(S.k).filter(([b, v]) => v < 45 && G.kapitel.bedarf[b]).sort((x, y) => x[1] - y[1])[0] || []; if (b) { S.k[b] = 80; wirkeStill('paar', 6); herz(5); lerne('partner:sehen', 1); melde('gut', 'Ungefragt!', partnerTexte.ungefragt[b]); streue('paar', Q, 4); } }
}
const partnerMenue = () => tu(async () => {
  const S = G.S, frei = (k) => (S.sperre[k] || 0) <= S.min, z = pausen.find((p) => p.id === 'zweisam'), date = [...alleQuests.values()].find((q) => q.ausloeser === 'date' && !S.fertig.includes(q.id)); const o = [];
  if (S.kindOrt === 'dabei') o.push({ text: 'Übernimmst du mal {kind}?', zusatz: S.b.paar < 20 ? '„Ich bin auch müde.“ (Partnerschaft zu niedrig)' : frei('hilf') ? 'Kostet etwas Partnerschaft' : 'Gerade erst gefragt', aus: S.b.paar < 20 || !frei('hilf'), f: () => { const l = (level('partner:wickeln') + level('partner:kochen') + level('partner:einschlafen')) / 3; S.kindOrt = 'partner'; S.kindBis = S.min + 50 + l * 14; S.sperre.hilf = S.min + 170; wirkeStill('paar', -7); melde('info', '{partner} übernimmt', `Bis ungefähr ${uhr(S.kindBis)}. Jetzt schnell! Was wolltest du noch gleich?`); } });
  o.push({ text: 'Etwas zeigen, ohne „Nein, so!“ zu sagen', zusatz: frei('zeigen') ? '20 Minuten, trainiert {partner}' : 'Erst mal sacken lassen', aus: !frei('zeigen'), f: async () => { const ids = Object.keys(partnerSkills), i = await dialog({ titel: 'Was zeigst du {partner}?', icon: 'skill', optionen: ids.map((k) => ({ text: partnerSkills[k].name, zusatz: `Level ${level('partner:' + k)}` })) }); vergeht(20); S.sperre.zeigen = S.min + 90; lerne('partner:' + ids[i], 3); await dialog({ titel: partnerSkills[ids[i]].name, text: wahl(partnerTexte.zeigen), icon: 'paar', chips: wirke({ paar: 3 }) }); } });
  o.push({ text: 'Einfach mal loben', zusatz: frei('loben') ? 'Kostet nichts. Wird trotzdem oft vergessen.' : 'Zu oft wirkt verdächtig', aus: !frei('loben'), f: async () => { S.sperre.loben = S.min + 130; lerne('partner:sehen', 2); herz(5); streue('paar', R.partner, 6); await dialog({ titel: 'Team', text: wahl(partnerTexte.loben), icon: 'paar', chips: wirke({ paar: 9 }) }); } });
  o.push({ text: z.name, zusatz: S.kindOrt === 'dabei' ? 'Nicht mit Publikum' : frei(z.id) ? '45 Minuten, falls niemand ruft' : 'Kurz durchatmen', aus: S.kindOrt === 'dabei' || !frei(z.id), f: () => { pauseStart(z); } });
  if (G.kapitel.stufe >= 5 && !G.kapitel.fest && date && S.min < 19 * 60) o.push({ text: 'Abendessen zu zweit planen', zusatz: S.flags.date ? 'Steht. 20:15 Uhr.' : 'Heute, 20:15 Uhr. Was soll schon passieren?', aus: !!S.flags.date, f: () => { S.flags.date = S.kap + 1; melde('gut', 'Verabredet!', '20:15 Uhr. {kind} muss dann schlafen. Haha.'); } });
  o.push({ text: 'Nur mal gucken', f: () => {} }); const i = await dialog({ titel: '{partner}', text: S.b.paar < 30 ? 'Ihr habt heute vor allem Uhrzeiten ausgetauscht.' : S.b.paar > 70 ? '{partner} sieht dich an. Mit beiden Augen. Offen!' : '„Hast du an die Dings gedacht?“ „Welche Dings?“ „Na, die Dings.“', icon: 'paar', optionen: o }); await o[i].f();
});

// ---- Pausen für dich
function pauseStart(p) {
  const S = G.S, pech = p.torpedo + (S.kindOrt === 'dabei' ? 0.4 : 0) + (S.baby && S.kindOrt !== 'partner' ? 0.2 : 0) - level('glueck') * 0.015; R.weg = null;
  R.pause = { p, stand: 0, bombe: Math.random() < pech ? p.minuten * (0.3 + Math.random() * 0.55) : null }; $('balken').hidden = false; $('balken').firstElementChild.textContent = p.name;
}
function pauseTick(min) {
  const S = G.S, q = R.pause, p = q.p; q.stand += min; $('balken').querySelector('b').style.width = klemme(q.stand / p.minuten * 100) + '%';
  const gibt = (f) => { for (const [k, v] of Object.entries(p.gewinn)) if (k === 'geld') S.geld += Math.round(v * (v < 0 ? 1 : f)); else S.b[k] = klemme(S.b[k] + v * (v < 0 ? 1 : f)); };
  if (q.bombe && q.stand >= q.bombe) { R.pause = null; $('balken').hidden = true; S.sperre[p.id] = S.min + p.sperre * 0.6; S.tag.stoer++; gibt(0.35); melde('schlecht', `${p.name}: abgebrochen`, wahl(p.gestoert)); }
  else if (q.stand >= p.minuten) { R.pause = null; $('balken').hidden = true; S.sperre[p.id] = S.min + p.sperre; gibt(1); herz(5); streue(p.id === 'zweisam' ? 'paar' : 'stern', R.p, 5); melde('gut', p.name, wahl(p.fertig)); }
}

// ---- Alltagsaufgaben
async function erledige(a, wer) {
  const S = G.S, st = G.kapitel.stufe, baby = wer === 'baby', b = baby ? S.baby.k : S.k;
  if (a.verbrauch) for (const [v, n] of Object.entries(a.verbrauch)) if (S.inv[v] < n) { await dialog({ titel: v === 'essen' ? 'Der Kühlschrank ist leer' : v === 'windeln' ? 'Keine Windeln mehr' : 'Keine Feuchttücher mehr', text: v === 'essen' ? 'Eine Tube Senf und eine Batterie. Daraus kocht nicht einmal {partner}.' : 'Du greifst in die Packung. Die Packung greift ins Leere. Die Stille danach ist einzigartig.', icon: v === 'essen' ? 'topf' : v === 'windeln' ? 'windel' : 'tuch', optionen: [{ text: 'Auf zum Supermarkt' }] }); return; }
  if (a.schauplatz && S.tag.schau.includes(a.schauplatz) && S.kindOrt === 'dabei') {
    S.tag.schau = S.tag.schau.filter((x) => x !== a.schauplatz); await schau.starte(a.schauplatz); if (a.braucht) S.k[a.braucht] = 100; S.tag.taten++; S.gesamt.taten[a.id] = (S.gesamt.taten[a.id] || 0) + 1; if (!G.folge) await nachAktion(a.id); return;
  }
  let gericht = null, satt = 95, ok = true; const l = level(a.skill);
  if (a.id === 'kochen' && !baby && st >= 5) { const i = await dialog({ titel: 'Was kommt auf den Tisch?', icon: 'topf', optionen: speisekarte.map((g) => ({ text: g.name, zusatz: g.text + (g.probe ? ` (${Math.round(chance(g.probe) * 100)} %)` : '') })) }); gericht = speisekarte[i]; }
  const alt = a.spielAlternative, anders = alt && st >= alt.ab && st <= alt.bis && Math.random() < alt.chance, hart = baby || anders ? null : erschwernis(a, st, S.flags), spiel = anders ? { art: alt.art } : hart ? { ...a.spiel, schwer: (a.spiel.schwer || 0) + hart.schwer, wandert: hart.wandert, hinweis: hart.text } : a.spiel;
  if (a.id === 'schlafen' && abend() && st >= 4) { const z = await minispiel('Zähne putzen', { art: 'zaehne' }, level('verhandeln'), 'verhandeln'); lerne('verhandeln', z ? 2 : 1); lerne('kind:geduld', 1); vergeht(z ? 8 : 18); if (z) herz(regeln.aufgabeGut); else melde('schlecht', 'Zähne: ungefähr geputzt', 'Die vorderen. Statistisch gesehen fallen die eh raus.'); }
  if (!(l >= 7 && !hart?.wandert && Math.random() < 0.3)) ok = await minispiel(baby ? `${a.name}: {baby}`.replace('{baby}', S.baby.name) : a.name, spiel, l, a.skill); else melde('info', 'Im Halbschlaf erledigt', `${a.name} auf Level ${l}. Du hast nicht mal hingesehen.`);
  if (a.verbrauch) for (const [v, n] of Object.entries(a.verbrauch)) S.inv[v] -= n;
  S.tag.taten++; S.gesamt.taten[a.id] = (S.gesamt.taten[a.id] || 0) + 1; lerne(a.skill, ok ? 2 : 1);
  if (a.id === 'schlafen') return schlafGelegt(a, ok);
  vergeht(a.minuten * (ok ? 1 : 1.5));
  if (a.einkauf) { S.geld -= cfg.einkaufKosten; for (const v in cfg.vorratEinkauf) S.inv[v] = Math.min(20, S.inv[v] + cfg.vorratEinkauf[v]); }
  let text = wahl(ok ? a.gut : a.schlecht);
  if (gericht) { satt = gericht.satt; if (gericht.probe) { const c = Math.random() < chance(gericht.probe); satt = c ? gericht.satt : gericht.sattSonst; text = c ? gericht.gut : gericht.schlecht; } if (gericht.kxp) for (const k in gericht.kxp) lerne('kind:' + k, gericht.kxp[k]); }
  if (a.braucht && b) b[a.braucht] = klemme(Math.max(b[a.braucht], ok ? satt : Math.min(satt, 58)));
  if (a.nebenbei && !baby) for (const k in a.nebenbei) S.k[k] = klemme(S.k[k] + a.nebenbei[k]);
  if (ok) { herz(regeln.aufgabeGut); streue('herz', kindPos(), 3); }
  melde(ok ? 'gut' : 'schlecht', baby ? `${a.name}: ${S.baby.name}` : a.name, text, 0, a.skill); await nachAktion(a.id);
}
const abend = () => G.S.min >= cfg.bettzeitAb;
const festOffen = () => G.S.quest || G.kapitel.quests.some((q) => G.S.quests.some((x) => x.id === q.id && alleQuests.get(x.id).ausloeser === 'zeit'));
async function schlafGelegt(a, ok) {
  const S = G.S; if (!ok) { vergeht(25); melde('schlecht', 'Fehlstart', wahl(a.schlecht), 0, a.skill); wirkeStill('ruhe', -4); return; }
  vergeht(a.minuten); herz(regeln.aufgabeGut + 2); S.kindOrt = 'schlaeft'; melde('gut', 'Es schläft', wahl(a.gut), 0, a.skill);
  if (abend()) { S.imBett = true; S.kindBis = 9999; S.tag.bettUm = S.min; musik('nacht'); if (S.baby) S.baby.k = { hunger: 90, windel: 90, naehe: 90 }; } else S.kindBis = S.min + klemme(125 - G.kapitel.stufe * 9, 30, 120) + Math.random() * 30;
}
const kitaBringen = () => tu(async () => { const S = G.S; if (S.tag.schau.includes('garderobe') && Math.random() < 0.5) await schau.starte('garderobe'); S.tag.schau = S.tag.schau.filter((x) => x !== 'garderobe'); S.kindOrt = 'kita'; S.kita = 'dort'; vergeht(12); herz(2); melde('info', 'Abgegeben', wahl(sprueche.kitaGebracht)); await nachAktion('kita'); });
function holeKind(spaet) { const S = G.S; S.kita = 'fertig'; S.kindOrt = 'dabei'; Object.assign(R.kind, { x: R.p.x, y: R.p.y }); R.spur = []; S.k = { hunger: 48, windel: 55, muede: 52, naehe: spaet ? 28 : 45, luft: 60 }; }
const kitaHolen = () => tu(async () => { const S = G.S, spaet = S.min > cfg.kita.abholenBis; if (S.tag.schau.includes('garderobe')) { S.tag.schau = S.tag.schau.filter((x) => x !== 'garderobe'); S.kindOrt = 'dabei'; await schau.starte('garderobe'); } holeKind(spaet); if (!spaet) { herz(8); streue('herz', R.p, 8); sag('„{w:MAMA|PAPA}!“', R.kind, 2.6, 'herz'); } else wirkeStill('ruhe', -5); melde(spaet ? 'schlecht' : 'gut', spaet ? 'Zu spät' : 'Abgeholt', wahl(spaet ? sprueche.kitaZuSpaet : sprueche.kitaGeholt)); });
const ausflug = () => tu(async () => {
  const S = G.S, st = G.kapitel.stufe, l = ausfluege.filter((a) => a.ab <= st), o = l.map((a) => { const [s, n] = a.braucht, kann = level(s) >= n && bekannt(s) || n <= 1; return { text: a.name, zusatz: kann ? `${a.kosten ? a.kosten + ' €' : 'Kostenlos'}${S.sperre['a_' + a.name.length] ? ', heute schon gemacht' : ''}` : `Braucht ${bekannt(s) ? '' : '??? '}${fuelle(skillText(s))} Level ${n}`, aus: !kann || S.sperre['a_' + a.name.length] }; });
  const i = await dialog({ titel: 'Das Familienauto', text: 'Unter den Sitzen lagern genug Brezelreste für eine Kleinfamilie. Wohin?', icon: 'auto', optionen: [...o, { text: 'Doch zu Hause bleiben' }] }); if (i >= l.length) return; const a = l[i]; S.geld -= a.kosten; S.sperre['a_' + a.name.length] = 1;
  if (a.anfahrt && (await schau.starte(a.anfahrt)) !== 'gut') melde('info', 'Trotzdem angekommen', 'Alle leben. Einer riecht nach Reiswaffel.');
  const e = await schau.starte(a.schauplatz); if (a.schlaf && e === 'gut') { S.kindOrt = 'schlaeft'; S.kindBis = S.min + 80; melde('gut', 'Es schläft!', 'Du trägst es hoch wie ein rohes Ei mit Meinung.'); G.teleport('haustuer'); R.p.y -= 48; R.drin = true; } else { S.k.luft = 100; S.k.naehe = klemme(S.k.naehe + 30); herz(8); }
});
const skillText = (s) => bekannt(s) ? ({ nerven: 'Nerven aus Stahl', charme: 'Charme', logistik: 'Logistik' })[s] : 'Unbekannter Skill';

// ---- Was der gelbe Knopf gerade kann
function angebote() {
  const S = G.S, K = G.kapitel, st = K.stufe, P = R.p, o = G.karte.orte, l = [], da = S.kindOrt === 'dabei', frei = (k) => (S.sperre[k] || 0) <= S.min, bei = (n, r) => o[n] && nah(P, o[n], r);
  if (R.pause) return [{ text: 'Aufhören', tu: () => { R.pause = null; $('balken').hidden = true; } }];
  const z = questZiel(); if (z && bei(z.gehe, 24)) return [{ text: 'Mission!', icon: 'ausruf', tu: () => tu(ankunft) }];
  for (const a of alltag) {
    const drin = a.ab <= st && a.bis >= st, ueberall = a.ort === 'ueberall'; if (!ueberall && !a.ort.some((n) => bei(n))) continue;
    if (a.einkauf) { if (drin && S.kindOrt !== 'schlaeft' || partnerDa()) l.push({ text: a.name, zusatz: `${cfg.einkaufKosten} €`, not: Math.min(...Object.values(S.inv)) < 3 ? 60 : 10, tu: () => tu(() => erledige(a)) }); continue; }
    if (drin && da) { const v = S.k[a.braucht]; if (a.id === 'schlafen') { const nachts = abend(); if (nachts && festOffen()) l.push({ text: 'Noch nicht', matt: true, not: 5, tu: () => melde('info', 'Heute passiert noch was', '{kind} spürt das und schläft vorher garantiert nicht.') }); else if (nachts || v < 62) l.push({ text: nachts ? 'Ins Bett bringen' : 'Schlafen legen', not: nachts ? 99 : 100 - v, tu: () => tu(() => erledige(a)) }); else l.push({ text: 'Nicht müde', matt: true, not: 0, tu: () => melde('info', 'Nicht müde', '{kind} ist wacher als du. Das ist keine Kunst.') }); }
      else if (v < (ueberall ? 60 : 80)) l.push({ text: a.name, not: 100 - v - (ueberall ? 12 : 0), tu: () => tu(() => erledige(a, 'kind')) }); else if (!ueberall) l.push({ text: a.name, matt: true, not: 0, tu: () => melde('info', a.name, 'Gerade nicht nötig. Genieß es. Es dauert keine zwei Stunden.') }); }
    if (S.baby && a.baby && S.kindOrt !== 'partner' && !S.imBett) { const v = S.baby.k[a.braucht]; if (v < (ueberall ? 55 : 80)) l.push({ text: `${a.name}: ${S.baby.name}`, not: 98 - v - (ueberall ? 12 : 0), tu: () => tu(() => erledige(a, 'baby')) }); }
  }
  if (K.kita && bei('kita', 26)) { if (S.kita === 'zu' && da && S.min >= cfg.kita.bringenAb) l.push({ text: 'Abgeben', not: 90, tu: kitaBringen }); if (S.kita === 'zu' && S.min < cfg.kita.bringenAb) l.push({ text: 'Noch zu', matt: true, not: 1, tu: () => melde('info', 'Noch zu', 'Ab 7:15 Uhr. Du bist zu früh. Das glaubt dir niemand.') }); if (S.kita === 'dort' && S.min >= cfg.kita.abholenAb) l.push({ text: 'Abholen', not: 95, tu: kitaHolen }); }
  if (S.kindOrt === 'schlaeft' && !S.imBett && bei('kinderbett')) l.push({ text: 'Wecken', not: 6, tu: () => { S.kindBis = 0; S.k.muede = Math.max(S.k.muede, 55); wirkeStill('ruhe', -3); } });
  if (R.partner.da && nah(P, R.partner, 24)) l.push({ text: S.partner.name, not: 34, tu: partnerMenue });
  for (const p of pausen) if (p.ort !== 'partner' && bei(p.ort)) { const geht = !(p.ohneKind && da); l.push({ text: p.name, matt: !geht || !frei(p.id), not: geht && frei(p.id) ? 30 : 2, tu: () => !geht ? melde('info', p.name, 'Mit {kind} im Schlepptau? Süße Idee.') : !frei(p.id) ? melde('info', p.name, `Hattest du heute schon. Wieder ab ${uhr(S.sperre[p.id])}.`) : pauseStart(p) }); }
  if (bei('elternbett') && (S.imBett || S.min > 21.5 * 60) && !S.quest) l.push({ text: 'Schlafen gehen', not: 50, tu: () => tagesende(false) });
  if (bei('rad') && !S.rad) l.push({ text: 'Lastenrad', not: 28, tu: () => { S.rad = true; ton('klick'); melde('info', 'Lastenrad', 'Schneller als das Auto. Und niemand sagt „Sind wir da?“, weil der Fahrtwind es verschluckt.', 2600); } });
  if (bei('auto') && da && st >= 2) l.push({ text: 'Ausflug', not: 27, tu: ausflug });
  return l.sort((a, b) => b.not - a.not);
}
function druecke() {
  if (performance.now() < sperreKlick || G.halt) return; sperreKlick = performance.now() + 220; ton('klick');
  if (G.schau) { schau.aktion()?.tu(); return; }
  const l = angebote(); if (!l.length) return; const echt = l.filter((a) => !a.matt); if (echt.length < 2) return (echt[0] || l[0]).tu();
  const top = echt.slice(0, 5); G.halt++; dialog({ titel: 'Was zuerst?', icon: 'frage', optionen: [...top.map((a) => ({ text: a.text, zusatz: a.zusatz })), { text: 'Nichts davon' }] }).then((i) => { G.halt--; top[i]?.tu(); });
}
function knopf() {
  const k = $('aktion'), a = G.halt ? null : G.schau ? schau.aktion() : (() => { const l = angebote(), e = l.filter((q) => !q.matt); return e.length > 1 ? { text: e[0].not > 55 ? `${e[0].text} …` : 'Auswahl …' } : e[0] || l[0]; })();
  k.hidden = !a; if (!a) return; const t = fuelle(a.text); if (k._t !== t) { k._t = t; k.firstElementChild.textContent = t; } k.classList.toggle('matt', !!(a.matt || a.aus));
}
function hinweise() { // wohin als Nächstes: Pfeil, Text und kleine Bilder über den Stationen
  const S = G.S, K = G.kapitel, o = G.karte.orte, st = K.stufe; R.hinweise = []; R.ziel = null; if (R.pause) return;
  const setz = (ort, icon, text) => { const p = o[ort]; if (p) R.ziel ||= { x: p.x, y: p.y, ort, icon, text }; }, stat = (b, wer) => alltag.find((a) => a.braucht === b && a.ort !== 'ueberall' && (wer === 'baby' ? a.baby : a.ab <= st && a.bis >= st));
  const not = []; if (S.kindOrt === 'dabei') for (const b in S.k) if (K.bedarf[b]) not.push([b, S.k[b], 'kind']); if (S.baby && S.kindOrt !== 'partner' && !S.imBett) for (const b in S.baby.k) not.push([b, S.baby.k[b], 'baby']); not.sort((a, b) => a[1] - b[1]);
  for (const [b, v, w] of not) if (v < 50) { const a = stat(b, w); if (a && R.hinweise.length < 4 && !R.hinweise.some(([q]) => q === a.ort[0])) R.hinweise.push([a.ort[0], KINDBEDARF[b][1]]); }
  const zeig = ([b, v, w]) => { const n = w === 'baby' ? S.baby.name : S.kind.name; if (b === 'naehe') { R.ziel ||= { x: R.p.x, y: R.p.y - 14, icon: 'herz', text: `${n} braucht dich: Trösten` }; return; } const a = stat(b, w); if (!a) return; if (a.verbrauch && Object.entries(a.verbrauch).some(([q, m]) => S.inv[q] < m)) return setz('supermarkt', 'moehre', 'Vorräte alle: Supermarkt'); setz(a.ort[0], KINDBEDARF[b][1], `${n}: ${a.name}`); };
  const q = questZiel(); if (q) setz(q.gehe, 'ausruf', fuelle(q.hinweis));
  if (!R.ziel && not[0]?.[1] < 14) zeig(not[0]);
  if (!R.ziel && K.kita) { if (S.kita === 'zu' && S.kindOrt === 'dabei' && S.min > cfg.kita.bringenAb - 15) setz('kita', 'kita', `Zur Kita, bis ${uhr(cfg.kita.bringenBis)}`); if (S.kita === 'dort' && S.min > cfg.kita.abholenAb - 20) setz('kita', 'kita', `${S.kind.name} abholen, bis ${uhr(cfg.kita.abholenBis)}`); }
  if (!R.ziel && S.min > cfg.bettzeitAb && S.kindOrt === 'dabei' && !festOffen()) setz('kinderbett', 'mond', `${S.kind.name} ins Bett bringen`);
  if (!R.ziel && not[0]?.[1] < 48) zeig(not[0]);
  if (!R.ziel && Math.min(...Object.values(S.inv)) < 2 && S.min < 19 * 60 && S.kindOrt !== 'schlaeft') setz('supermarkt', 'moehre', 'Vorräte knapp: Supermarkt');
  if (!R.ziel && S.imBett && S.min > 21 * 60) setz('elternbett', 'bett', 'Feierabend. Schlaf, solange es geht');
  if (!R.ziel && S.kindOrt !== 'dabei') { const [b] = Object.entries(S.b).sort((a, c) => a[1] - c[1])[0], p = pausen.find((p) => p.gewinn[b] > 8 && (S.sperre[p.id] || 0) <= S.min && (p.ort !== 'partner' || partnerDa()) && (S.kindOrt !== 'schlaeft' || partnerDa() || !['cafe', 'teich'].includes(p.ort))); if (p) { if (p.ort === 'partner') R.ziel = { x: R.partner.x, y: R.partner.y, icon: 'paar', text: `Zeit für euch: ${S.partner.name}` }; else setz(p.ort, BEDARF[b][1], `Endlich du: ${p.name}`); } }
}

// ---- Straße und Leute
const HAAR = ['#2b2230', '#6b4226', '#c9a36a', '#dfe6e8', '#a63f24'], HAUT = ['#f6d5b5', '#f2c49b', '#c98f63', '#8d5a3b'], STOFF = ['#4f9fd8', '#e5706b', '#6bb04a', '#9277c9', '#f58b3c', '#4fb3bf'];
function mensch() { const y = wahl([21.8, 26.8]) * 16; return { x: Math.random() * 1150, y, dx: wahl([-1, 1]), v: 16 + Math.random() * 18, r: 3, geht: true, steht: 0, look: { haut: wahl(HAUT), haar: wahl(HAAR), frisur: wahl(['kurz', 'lang', 'dutt', 'locken', 'glatze']), oben: wahl(STOFF), hose: wahl(['#3b4a63', '#5a4a3a', '#2f5147']) } }; }
function strasse(dt) {
  const P = R.p; for (const w of R.leute) { if ((w.steht -= dt) > 0) { w.geht = false; w.r = P.x > w.x ? 3 : 2; continue; } w.geht = true; w.x += w.dx * w.v * dt; w.r = w.dx > 0 ? 3 : 2; if (w.x < -20) w.x = 1170; if (w.x > 1172) w.x = -20; }
  for (const a of R.autos) {
    const vor = a.dx ? (P.x - a.x) * a.dx : (P.y - a.y) * a.dy, seit = Math.abs(a.dx ? P.y - 4 - a.y : P.x - a.x); let v = a.v;
    if (vor > -8 && vor < 62 && seit < 17) { v = vor < 34 ? 0 : v * 0.35; if (vor < 40 && (a.hupt || 0) < performance.now()) { a.hupt = performance.now() + 4000; ton('hupe'); } }
    for (const b of R.autos) if (b !== a && b.dx === a.dx && b.dy === a.dy) { const d = a.dx ? (b.x - a.x) * a.dx : (b.y - a.y) * a.dy; if (d > 0 && d < 44) v = Math.min(v, b.jetzt || 0); }
    const kreuz = a.dx ? Math.abs(a.x - 608) : Math.abs(a.y - 384); if (!a.dx && kreuz < 74 && kreuz > 48 && (a.dy > 0 ? a.y < 384 : a.y > 384) && R.autos.some((b) => b.dx && Math.abs(b.x - 608) < 90)) v = 0;
    a.jetzt = v; a.x += a.dx * v * dt; a.y += a.dy * v * dt; if (a.x < -40) a.x = 1190; if (a.x > 1192) a.x = -40; if (a.y < -40) a.y = 870; if (a.y > 872) a.y = -40;
  }
}

// ---- Tagesende
export function sterne() {
  const S = G.S, t = S.tag, mittel = Object.values(S.b).reduce((a, b) => a + b, 0) / 5;
  return [[t.schrei < 0.8, 'Wenig Geschrei'], [t.bettUm && t.bettUm <= 20.75 * 60, 'Kind vor 20:45 Uhr im Bett'], [t.gut > 0, 'Eine Mission gemeistert'], [!t.kollaps, 'Kein eigener Zusammenbruch'], [mittel >= 45, 'An dich selbst gedacht']];
}
function tagesende(erzwungen) {
  return tu(async () => {
    const S = G.S, K = G.kapitel; R.pause = null; $('balken').hidden = true; if (S.quest) { S.quest = null; melde('schlecht', 'Mission vertagt', 'Morgen ist auch noch ein Tag. Leider.'); }
    const l = sterne(), n = l.filter(([ok]) => ok).length; S.gesamt.sterne += n; S.gesamt.herz = (S.gesamt.herz || 0) + (S.tag.herz || 0);
    if (S.b.paar >= cfg.zweites.partnerschaft) S.paarAbende++; else S.paarAbende = 0;
    const heute = momente.find((m) => m.id === S.album.at(-1)), warHerz = S.tag.herz && heute;
    await blende(erzwungen ? '23:00 Uhr' : 'Feierabend', erzwungen ? 'Die Augen fallen zu. Ohne Rückfrage.' : 'Du liegst. Du liegst tatsächlich.', 2000);
    await dialog({ titel: `${K.titel}: geschafft`, text: sprueche.tagesurteil[n], icon: 'mond', inhalt: el('div', { class: 'bilanz' }, el('div', { class: 'sterne', role: 'img', 'aria-label': `${n} von 5 Sternen` }, l.map((_, i) => { const e = iconEl('stern', 40); if (i >= n) e.classList.add('leer'); return e; })), l.map(([ok, t]) => el('div', { class: ok ? '' : 'nein' }, iconEl(ok ? 'stern' : 'ausruf', 22), el('span', {}, t))), el('p', { class: 'schoen' }, fuelle(warHerz ? `Das Schönste heute: ${heute.titel}` : wahl(['Das Schönste heute: der warme Kopf an deiner Schulter.', 'Das Schönste heute: wie {kind} gelacht hat, wegen gar nichts.', 'Das Schönste heute: diese kleine Hand in deiner.', 'Das Schönste heute: „Noch mal!“, und du hast es noch mal gemacht.'])))), optionen: [{ text: 'Noch einmal ins Kinderzimmer gucken' }] });
    await rueckblick(K.titel);
    const stunden = Math.max(0, 23 * 60 - S.min) / 60;
    for (const [b, v] of Object.entries({ schlaf: 30 + stunden * 9, ruhe: 18, ich: 10, paar: 8, freunde: 5 })) wirkeStill(b, v);
    if (S.kap >= S.plan.length - 1) { R.fertig = true; await finale(); return; }
    const q = [...alleQuests.values()].filter((q) => q.ausloeser === 'nacht' && q.ab <= K.stufe && q.bis >= K.stufe && !S.fertig.includes(q.id)); if (q.length && Math.random() < 0.8) { S.kindOrt = 'dabei'; await starteQuest(wahl(q).id); S.tag.gut = 0; }
    S.kap++; S.x = S.y = 0; await tagAnfang(false);
  });
}
async function finale() {
  const S = G.S, t = S.gesamt.taten, urteil = S.album.length >= 9 ? 'Die Tage waren absurd. Die Jahre waren wunderbar. Du würdest es sofort noch mal machen. Nach einem Nickerchen.' : S.gesamt.sterne >= 45 ? 'Du hattest es im Griff. Jedenfalls sah es von außen so aus, und innen war es warm.' : 'Du hast improvisiert, geflucht, gesungen und keinen einzigen Tag aufgehört, da zu sein. Genau das war der Job.';
  await blende('Sechs Jahre', 'Und dieses Kind kennt nur ein Wort dafür: Zuhause.', 3600, 'warm');
  await film({ id: 'ende', szenen: [{ dauer: 5, buehne: 'strasse', text: '„Bis zum Mond?“ „Und dann links.“', akteure: [{ wer: 'ich', von: 10, nach: 56 }, { wer: 'kind', von: 18, nach: 64, huepft: true }, { wer: 'partner', von: 26, nach: 72 }], dinge: [{ icon: 'herz', x: 40, y: 55, fliegt: true }, { icon: 'herz', x: 62, y: 65, fliegt: true }] }] });
  await dialog({ titel: 'Dein Album', text: S.album.length ? 'Das bleibt. Nicht die Wäsche, nicht die Formulare. Das hier.' : 'Dein Herz war nie leer. Kein einziges Mal. Wie hast du das gemacht?', icon: 'herz', inhalt: album(), optionen: [{ text: 'Weiterblättern' }] });
  const z = (a, b) => el('tr', {}, el('td', {}, a), el('td', {}, String(b)));
  await dialog({ titel: 'Zeugnis für {ich}', text: urteil, icon: 'schere', inhalt: el('table', { class: 'zeugnis' }, el('tbody', {}, z('Gewickelt', t.wickeln || 0), z('Gekocht', (t.kochen || 0) + (t.fuettern || 0)), z('Getröstet', t.troesten || 0), z('Missionen', S.gesamt.quests), z('Ausflüge ins Chaos', S.gesamt.schau), z('Nächte im Knast', S.gesamt.knast), z('Sterne', `${S.gesamt.sterne} von ${S.plan.length * 5}`), z('Herzmomente', S.album.length), z('Kinder', S.baby ? 2 : 1), z('Wert', 'unbezahlbar'))), optionen: [{ text: 'Noch mal? Anderes Kind, anderes Chaos' }] });
  S.flags.ende = true; laeuft = false; $('hud').hidden = true; $('aktion').hidden = true; musik(null); ende('ende');
}
