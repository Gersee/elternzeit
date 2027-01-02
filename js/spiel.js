// Der Alltag: Uhr, Bedürfnisse, Aktionen, Partner, Quests des Tages, Herzmomente, Tagesende.
import cfg from '../daten/einstellungen.js';
import alltag from '../daten/alltag.js';
import pausen from '../daten/pausen.js';
import skills from '../daten/skills.js';
import tagesquests, { regeln as tqr, ruf, ohneKind as tqOhne } from '../daten/tagesquests.js';
import { tee, kalterKaffee, sorten, zubereitung as tasse } from '../daten/getraenke.js';
import buecher from '../daten/buecher.js';
import sprueche from '../daten/sprueche.js';
import ausfluege from '../daten/ausfluege.js';
import { raumdeckung, speisekarte, partnerTexte, partner as partnerSkills } from '../daten/familie.js';
import { eigenschaften, typen } from '../daten/charaktere.js';
import { regeln, momente, freuden } from '../daten/herz.js';
import { G, geschwisterkind, spielLeer, alarmLeer, platzFuerKind, paarMoment, paarLernen, geburtKap, BEDARF, KINDBEDARF, klemme, wahl, eigen, faktor, verlustFaktor, tqLeer, tqAktiv, tqGeschafft, skillName, skillStand, level, lerne, bekannt, ausflugFrei, chance, wirke, vergeht, uhr, minuten, speichern, tagLeer, auszeitLeer, ziehe, tagDaten, herz, fuelle, hausgast } from './zustand.js';
import { $, el, warte, melde, dialog, blende, hudStart, hudNeu, tempoFaktor } from './ui.js';
import { stadt } from './karte.js';
import { eingabe } from './eingabe.js';
import { iconEl } from './icons.js';
import { alleQuests, spieleSzenen, starteQuest, questZiel, ankunft, setzeSchauplatz, situationSzenen, nachspiel } from './quests.js';
import * as schau from './schauplatz.js';
import { minispiel } from './minispiele.js';
import { film, filmTag, filmId, erstesMal } from './film.js';
import { groesse, kam, zuWelt, folge, maleStadt, maleSchauplatz } from './zeichnen.js';
import { ton, musik, vibriere } from './ton.js';
import { album } from './menue.js';
import { seitenleiste, zeigeAufstiege, rueckblick, grosseFeier } from './anzeigen.js';
import { ping, geburt, unterwegs } from '../daten/nachwuchs.js';
import jobs, { regeln as job, wirkung as jobWirkung, frage as jobFrage, betreuung, anruf, fehltag, fertig as feierabend } from '../daten/arbeit.js';
import situationen, { regeln as spontan, arten, immer } from '../daten/situationen.js';
import { erschwernis, schneeTempo, schneeanzugZeit, trankFaktor, thermoChance, uhrFaktor } from './wirkung.js';
import { regeln as zwei } from '../daten/beziehung.js';
import kniffe from '../daten/kniffe.js';
import * as Zwei from './beziehung.js';
import * as Freunde from './freunde.js';
import { unordnung, besuch as besuchRegeln } from '../daten/freunde.js';
import * as Quatsch from '../daten/quatsch.js';
import * as Erzaehlt from '../daten/geschichten.js';
import * as Sonder from './besonders.js';
import * as Bande from './geschwister.js';
import * as Gast from './hausgast.js';
import { texte as gastTexte } from '../daten/hausgast.js';
import * as Team from './team.js';
import { preis } from './familienwerte.js';
import { vorstellen } from './familienrat.js';
import { lage, kinder, kindNr, dabei, umDich, alleImBett, schlaefer, familienOrt, insBett, fokusKind, mitFokus, paar, spaetereTage, schulkind, stufeBei } from './kinder.js';
import { regeln as bund, meilensteine, kichern, wiedersehen, elternmonate } from '../daten/geschwister.js';
import { figurEditor } from './figureditor.js';
import { zufallsKind } from './figurwahl.js';
import { regeln as sonder, badfrage } from '../daten/besonders.js';
import * as Quer from '../daten/querbett.js';

setzeSchauplatz(schau.starte);
const nah = (a, b, r = 22) => Math.hypot(a.x - b.x, a.y - b.y) < r;
const zwischen = ([a, b]) => a + Math.random() * (b - a);
let R = null, laeuft = false, letzte = 0, ende = null, sperreKlick = 0;
export const lauf = () => R;
// Wo ein Kind gerade steht. Das erste hat R.kind, die anderen R.geschwister
const koerper = (nr) => nr ? R.geschwister[nr - 1] ||= { x: R.p.x + 8, y: R.p.y + 3, r: 0 } : R.kind;
const zuDir = (q) => { Object.assign(koerper(q.nr), { x: R.p.x + q.nr * 7, y: R.p.y + q.nr, weg: null }); if (!q.nr) R.spur = []; };
const mehrere = () => G.S.babys.length > 0, namen = (l) => l.map((q) => q.name).join(l.length > 2 ? ', ' : ' und ').replace(/, ([^,]*)$/, ' und $1');
const zeiten = (art) => art === 'schule' ? cfg.schule : cfg.kita, EINRICHTUNG = { kita: 'Kita', schule: 'Schule' };

// ---- Start
export function spiele() { // läuft bis zum Finale oder bis zum Verlassen
  G.stadt ||= stadt(); G.karte = G.stadt; G.schau = null; G.halt = 0; G.folge = null; G.melde = melde; G.kapitel = tagDaten();
  G.teleport = (o) => { const z = G.karte.orte[o]; if (z) { R.p.x = z.x; R.p.y = z.y + 4; R.spur = []; R.kind.x = R.p.x - 8; R.kind.y = R.p.y; R.weg = null; G.S.rad = false; for (const q of kinder()) if (q.nr) zuDir(q); folge(G.karte, R.p, true); } };
  G.fokus = 0; G.paar = null; G.partnerDa = () => partnerDa() && !unterwegsMitKind();
  const S = G.S, frisch = !S.x && !S.y;
  R = { p: { x: S.x || 10.5 * 16, y: S.y || 9.4 * 16, r: 0 }, kind: { x: S.x || 168, y: S.y || 150, r: 0 }, spur: [], weg: null, partner: { x: 11 * 16, y: 14 * 16, r: 0, da: false, t: 3, weg: [] }, leute: [], autos: [], blasen: [], partikel: [], hinweise: [], ziel: null, pause: null, drin: true, tuer: 0,
    freude: S.min + 40, moment: 0, schreiT: 0, auto: 0, speicher: 0, hilfe: 0, nochmal: 0, erstesMal: {}, spontan: S.min + zwischen(spontan.abstand), quatsch: S.min + quatschPause(), idee: S.min + zwei.takt, geschwister: [], blick: S.min + 25, puls: S.min, front: Infinity };
  // Die Karte kann sich seit dem Speichern geändert haben: Wer jetzt in einer Wand steckt, fängt zu Hause an
  if (G.karte.steckt(R.p.x, R.p.y)) { const o = G.karte.orte.elternbett; Object.assign(R.p, { x: o.x, y: o.y + 8 }); Object.assign(R.kind, { x: o.x - 8, y: o.y + 8 }); }
  S.x = R.p.x; S.y = R.p.y; R.drin = G.karte.innen(R.p.x, R.p.y);
  for (let i = 0; i < 7; i++) R.leute.push(mensch());
  for (const [y, dx] of [[23 * 16, -1], [25 * 16, 1]]) for (let i = 0; i < 3; i++) R.autos.push({ x: i * 400 + Math.random() * 200, y, dx, dy: 0, v: 55 + Math.random() * 25, f: wahl(['#4f9fd8', '#ffc93c', '#f4ead2', '#6bb04a', '#9277c9']) });
  for (const [x, dy] of [[37 * 16, 1], [39 * 16, -1]]) for (let i = 0; i < 2; i++) R.autos.push({ x, y: i * 420 + Math.random() * 200, dx: 0, dy, v: 55 + Math.random() * 25, f: wahl(['#e5706b', '#4fb3bf', '#f4ead2']) });
  groesse(); folge(G.karte, R.p, true); hudStart(); musik('tag'); laeuft = true; letzte = performance.now(); eingabe.aktion = druecke; $('aktion').onclick = druecke;
  requestAnimationFrame(bild); const p = new Promise((r) => { ende = r; });
  if (frisch) tagAnfang(true); else { tagesplanSicher(); tu(nachtragen); }
  return p;
}
export function verlasse(wie = 'menue') { laeuft = false; if (G.S) speichern(); musik(null); $('hud').hidden = true; $('seite').hidden = true; document.body.classList.remove('imSpiel'); $('aktion').hidden = true; $('balken').hidden = true; ende?.(wie); }
addEventListener('visibilitychange', () => { if (document.hidden && laeuft && G.S && !G.schau) speichern(); });
const tagesplanSicher = () => { if (!G.S.min) G.S.min = cfg.tagBeginn; };

// ---- Tagesbeginn
const gewichtFuer = (art, id) => eigen().reduce((g, e) => g * (e[art]?.[id] ?? 1), typen[G.S.typ][art]?.[id] ?? 1);
const orteIn = (q) => Object.values(q.szenen).flatMap((s) => (s.optionen || []).map((o) => o.schauplatz)).filter(Boolean);
function erfuellt(w) { if (!w) return true; const S = G.S; return w.skill ? bekannt(w.skill[0]) && level(w.skill[0]) >= w.skill[1] : w.eigen ? S.eigen.includes(w.eigen) : w.typ ? S.typ === w.typ : w.merke ? !!S.flags[w.merke] : true; }
export { ziehe };
// spaet: Uhrzeit, nach der eine Quest heute nicht mehr passt (etwa „Kurz vor der Kita“)
export const zuSpaet = (q, S = G.S) => !!q.spaet && S.min > minuten(q.spaet);
export function tagesplan() {
  const S = G.S, K = G.kapitel, st = K.stufe, fest = K.quests.map((q) => q.id);
  const pool = [...alleQuests.values()].filter((q) => q.vorrat && q.ab <= st && q.bis >= st && !S.fertig.includes(q.id) && !fest.includes(q.id) && (!q.zweit || S.babys.length) && (!q.dritt || S.babys.length > 1) && (!q.kitaZeit || K.kita) && erfuellt(q.wenn) && Sonder.passtZumWetter('quests', q.id))
    .map((q) => [q, gewichtFuer('quests', q.id) * orteIn(q).reduce((g, o) => g * gewichtFuer('schau', o), 1) * (q.wenn ? 2.5 : 1) * (q.bis === st ? 1.4 : 1)]);
  // Ein Platz kann an eine absurde Situation gehen, der Rest wird aus dem normalen Topf gezogen
  const extra = K.extra ?? 3, absurd = absurdesHeute(pool), normal = ziehe(pool.filter(([q]) => !q.unmoeglich), extra - (extra > 1 && !absurd[0]?.[1] ? absurd.length : 0));
  S.quests = [...K.quests.map((q) => ({ id: q.id, ab: minuten(q.ab) })), ...[...normal.map((q) => [q, 0]), ...absurd].map(([q, wer]) => ({ id: q.id, ab: minuten(q.um) + Math.floor(Math.random() * 90), ...(wer ? { wer } : {}) }))];
  for (const q of [...meilensteineHeute(), ...kinderQuests()]) if (!S.quests.some((x) => x.id === q.id)) S.quests.push(q);
  const moeglich = [['supermarkt', st >= 5, 0.3], ['spielplatz', st >= 5, 0.34], ['garderobe', !!K.kita, 0.3], ['abend', st >= 4 && !K.fest && st < 13 && !S.quests.some((q) => alleQuests.get(q.id).ausloeser === 'abend'), 0.3 + eigen().reduce((s, e) => s + (e.abendWach || 0), 0)]];
  S.tag.schau = moeglich.filter(([id, geht, p]) => geht && Math.random() < klemme(p * (S.gewicht[id] ?? 1) * gewichtFuer('schau', id), 0, 0.95)).map(([id]) => id);
}
// Absurde Situationen: höchstens cfg.absurd.max pro Spiel und eine am Tag. Was die Geschichte fest vorsieht, ist schon abgezogen. Liefert [] oder [[Quest, Nummer des Kindes]]
function absurdesHeute(pool) {
  const S = G.S, tage = S.plan.slice(S.kap).map((_, i) => tagDaten({ ...S, kap: S.kap + i })), fest = (K) => K.quests.filter((q) => alleQuests.get(q.id).unmoeglich && !S.absurd.includes(q.id)).length, platz = cfg.absurd.max - S.absurd.length - tage.reduce((s, K) => s + fest(K), 0);
  const geht = (K) => (K.extra ?? 3) > 0 && K.stufe > 1 && !K.quests.some((q) => alleQuests.get(q.id).unmoeglich); if (platz <= 0 || !geht(tage[0])) return [];
  const topf = [...pool.filter(([q]) => q.unmoeglich && !S.absurd.includes(q.id)).map(([q, g]) => [[q, 0], g]), ...(G.kapitel.fest ? [] : S.babys.flatMap((_, i) => geschwisterTopf(i).filter((q) => q.unmoeglich && !S.absurd.includes(q.id) && !pool.some(([x]) => x.id === q.id)).map((q) => [[q, i + 1], 1])))];
  return Math.random() < Math.min(cfg.absurd.chance, platz / tage.filter(geht).length) * Math.min(1, topf.length / 4) ? ziehe(topf, 1) : []; // wenig Auswahl = kleinere Chance, sonst käme immer dieselbe
}
// Große Momente der jüngeren Kinder nach ihrem eigenen Alter: alles Wichtige, dazu das Neueste. Was längst vorbei ist, gilt als erlebt
function meilensteineHeute() {
  const S = G.S, aus = []; S.babys.forEach((b, i) => {
    const q = kindNr(i + 1), faellig = meilensteine.filter((m) => m.stufe <= q.stufe && !b.fertig.includes(m.quest)), gross = schulkind(S) === i;
    for (const m of faellig) if (m.stufe === 13 && !gross || m.quest === 'g_kita' && q.stufe > 9) b.fertig.push(m.quest);
    const offen = faellig.filter((m) => !b.fertig.includes(m.quest)), neu = offen.filter((m) => !m.vorrang).at(-1); for (const m of offen) if (!m.vorrang && m !== neu) b.fertig.push(m.quest);
    for (const m of offen) if (m.vorrang ? m.quest !== 'g_kita' || q.einrichtung === 'kita' : m === neu && !gross && !(G.kapitel.fest)) aus.push({ id: m.quest, ab: minuten(m.ab), wer: i + 1 });
  }); return aus;
}
// Was früher nur dem ersten Kind passierte, kann jetzt jedem passieren, das im passenden Alter ist
function geschwisterTopf(i) {
  const S = G.S, st = kindNr(i + 1).stufe; return st < 5 ? [] : [...alleQuests.values()].filter((x) => x.vorrat && x.ausloeser === 'zeit' && x.ab <= st && x.bis >= st && !x.zweit && !x.dritt && !x.kitaZeit && !x.ohneKind && !x.wenn && !S.fertig.includes(x.id) && !S.quests.some((y) => y.id === x.id) && Sonder.passtZumWetter('quests', x.id));
}
function kinderQuests() {
  const S = G.S, K = G.kapitel; if (K.fest) return []; return S.babys.flatMap((_, i) => {
    if (Math.random() > cfg.zweites.quest) return []; const pool = geschwisterTopf(i).filter((x) => !x.unmoeglich);
    return ziehe(pool.map((x) => [x, 1]), 1).map((x) => ({ id: x.id, ab: minuten(x.um) + Math.floor(Math.random() * 90), wer: i + 1 }));
  });
}
async function tagAnfang(erster) {
  const S = G.S; G.halt++; Gast.auslosen(); G.kapitel = tagDaten(); const K = G.kapitel;
  S.tag = tagLeer(); S.min = cfg.tagBeginn + eigen().reduce((s, e) => s + (e.beginn || 0), 0); S.letzteQuest = S.min - 20; S.sperre = {}; G.fokus = 0; G.paar = null; S.spiel = spielLeer(); S.alarm = alarmLeer(); for (const q of kinder()) { q.kita = q.einrichtung ? 'zu' : 'fertig'; q.ort = 'dabei'; q.bis = 0; q.imBett = false; } S.rad = false; S.tee = 0; S.tq = tqLeer(); S.quest = null; S.auszeit = auszeitLeer(); delete S.flags.date;
  if (!erster) { S.nachklang *= zwei.nachklangUeberNacht; S.k = { hunger: 48, windel: 42, muede: 96, naehe: 72, luft: 92 }; }
  for (const b of S.babys) b.k = { hunger: 46, windel: 40, muede: 96, naehe: 70, luft: 92 };
  const o = G.karte.orte.elternbett; Object.assign(R.p, { x: o.x, y: o.y + 8 }); Object.assign(R.kind, { x: o.x - 8, y: o.y + 8 }); R.spur = []; R.weg = null; R.pause = null; R.drin = true; R.freude = S.min + zwischen(regeln.freudeAlle); R.spontan = S.min + zwischen(spontan.abstand); R.quatsch = S.min + quatschPause(); R.idee = S.min + 21; R.blick = S.min + 30; R.puls = S.min; R.geschwister = []; R.blasen = []; folge(G.karte, R.p, true); S.x = R.p.x; S.y = R.p.y;
  const frei = buecher.map((_, i) => i).filter((i) => !S.buecher.includes(buecher[i].titel)); S.buch = frei.length && Math.random() < 0.75 ? (([x, y]) => ({ nr: wahl(frei), x, y }))(wahl(G.karte.buchplaetze)) : null;
  Sonder.auslosen(); tagesplan();
  if (Gast.gastDa()) { Gast.beginne(R, G.karte); ton('hinweis'); await blende(...gastTexte.blende, 2600); await Gast.stelleVor(); } else await blende(K.titel, K.motto, 3200); await filmTag(K); await Sonder.morgen();
  await nachwuchs(); await jobFragen(); if (mehrere() && !erster) await Bande.phasenwechsel(); await Bande.pruefeOrden();
  if (S.babys.some((b, i) => kindNr(i + 1).monat < elternmonate.bis)) { S.tag.frueh = 1; melde('info', elternmonate.titel, elternmonate.text, 7000); } R.front = mehrere() && Math.random() < lage().front ? 10 * 60 + Math.random() * 480 : Infinity;
  if (S.kap === 3 && S.eigenBekannt < 2) { S.eigenBekannt = 2; const e = eigenschaften[S.eigen[1]]; await dialog({ titel: `Es stellt sich heraus: ${e.name}`, text: `{kind} hat noch eine Seite. ${e.text}`, icon: 'frage', optionen: [{ text: 'Auch das noch. Auch das lieb.' }] }); }
  if (Gast.gastDa()) { await starteQuest(`hg_${S.gast.id}_ankunft`); melde('info', K.titel, gastTexte.tipp, 9000); }
  else if (erster) { const e = eigenschaften[S.eigen[0]]; await dialog({ titel: `Das ist {kind}: ${e.name}`, text: e.text, icon: 'herz', optionen: [{ text: 'Hallo, du.' }] }); await dialog({ titel: 'So geht Elternsein', icon: 'herz', text: 'Finger auf die Welt und ziehen: laufen. Oder hintippen. Der gelbe Knopf macht, was gerade dran ist. Der Pfeil zeigt, was am dringendsten ist. Sinkt dein Herz, keine Sorge: Dafür hast du {kind}.', optionen: [{ text: 'Verstanden. Glaube ich.' }] }); }
  else if (await tqMorgen()) { /* große Ankündigung statt Tipp */ }
  else if (Math.random() < 0.5) melde('info', 'Guten Morgen', wahl(sprueche.tipps));
  musik('tag'); G.halt--; speichern();
}

// ---- Weitere Kinder: kommt eins, kündigt sich eins an?
async function nachwuchs() {
  const S = G.S, z = cfg.zweites, zwei = S.babys.length;
  if (S.babyAb && S.kap >= S.babyAb && zwei < z.max) {
    const namen = [S.kind.name, ...S.babys.map((b) => b.name)]; const neu = await gestalte(zwei ? geburt.editorDrittes : geburt.editor, zufallsKind(S.ich, S.partner, namen)); S.babyAb = 0; S.paarAbende = 0; S.babys.push(geschwisterkind(neu, S.kap)); speichern(); G.paar = null;
    await filmId(zwei ? 'drittes' : 'geschwister'); ton('aufstieg'); await grosseFeier({ titel: geburt.titel, icon: 'schnuller', gross: geburt.gross, spruch: wahl(geburt.sprueche), optionen: [{ text: geburt.knopf }] }); await starteQuest(zwei ? 'drittes_da' : 'geschwister');
    if (!zwei) S.kind.w = await dialog({ titel: geburt.rolle.titel, text: geburt.rolle.text, icon: 'krone', optionen: geburt.rolle.optionen.map((text) => ({ text })) }) === 0;
    for (const t of geburt.hinweise) melde('info', geburt.hinweisTitel, t, 9000); await vorstellen();
  } else if (platzFuerKind() && (S.flags.funke || !G.kapitel.fest && S.paarAbende >= z.abende && Math.random() < z.chance)) {
    const q = S.flags.funke ? 'funke' : zwei ? 'drittes_striche' : 'zwei_striche'; delete S.flags.funke; S.babyAb = geburtKap(); S.babySeit = S.kap;
    ton('aufstieg'); vibriere([40, 60, 40, 60, 120]); herz(20); await grosseFeier({ titel: ping.titel, icon: 'herz', gross: ping.gross, was: ping.was[zwei ? 1 : 0], spruch: wahl(ping.sprueche), klein: 'Ankunft in neun Monaten.', optionen: [{ text: ping.knopf }] }); await starteQuest(q);
  } else { delete S.flags.funke; if (S.babyAb) melde('gut', 'Noch ein bisschen Geduld', wahl(unterwegs)); }
}

// Name und Aussehen selbst bestimmen, wie beim ersten Kind
const gestalte = (t, figur) => figurEditor({ titel: t.titel, text: t.text, figur, neu: () => zufallsKind(G.S.ich, G.S.partner, kinder().map((q) => q.name)) });
// Spielstände von vor 1.10.0: Name und Aussehen der Geschwister waren ausgelost, das wird einmal nachgeholt
async function nachtragen() {
  const S = G.S; if (S.babys.every((b) => b.gestaltet)) return; const t = geburt.nachtrag;
  if (await dialog({ titel: t.titel, text: t.text, icon: 'kloetze', optionen: [{ text: t.ja }, { text: t.nein, zusatz: 'Geht auch später im Menü' }] }) === 0) for (const q of kinder()) Object.assign(q.figur, await gestalte({ titel: q.name, text: q.alter }, { ...q.figur }));
  for (const b of S.babys) b.gestaltet = true; speichern(); await vorstellen();
}

// ---- Arbeit: die Entscheidung, der Weg, die Schicht
export const arbeitstag = (S = G.S, K = G.kapitel) => !!S.arbeit && !K.fest && K.stufe >= job.ab && K.stufe <= job.bis;
const arbeitOffen = () => arbeitstag() && !G.S.tag.arbeit && !R.pause && !schlaefer().length;
async function jobFragen() {
  const S = G.S, K = G.kapitel; if (K.fest || K.stufe < job.ab || K.stufe > job.bis || S.arbeitGefragt === K.stufe) return;
  const alt = S.arbeit, f = jobFrage[alt ? 'weiter' : 'neu'], e = await spieleSzenen({ id: 'arbeit', ...f }, 'start', 'laptop'); S.arbeitGefragt = K.stufe; S.arbeit = e === 'nein' ? '' : e;
  if (S.arbeit) melde('quest', S.arbeit === 'heim' ? 'Heute: Homeoffice' : 'Heute: Büro', `${K.kita ? 'Erst zur Kita, dann' : 'Beginn'} ${S.arbeit === 'heim' ? 'an den Schreibtisch' : 'ins Büro im Südosten'}, bis spätestens ${uhr(job.schlussStart)}.`, 5200);
}
export const jobZiehen = (wo, mitKind, fertig = []) => ziehe(jobs.filter((q) => q.wo === wo && (q.kind === undefined || q.kind === mitKind) && !fertig.includes('a_' + q.id)).map((q) => [q, q.kind ? 2 : 1]), job.ereignisse);
const arbeiten = () => tu(async () => {
  const S = G.S, K = G.kapitel, wo = S.arbeit, heim = wo === 'heim', beginn = S.min; let mit = false; S.tag.arbeit = 1; R.weg = null; S.rad = false;
  brichSpielAb(); if (dabei().length) { // keine Kita: Wer passt auf?
    const b = betreuung, c = chance(b.oma.probe), i = await dialog({ titel: 'Und wer passt auf?', icon: 'frage', text: b.text, optionen: [{ text: b.partner.text, zusatz: b.partner.zusatz }, { text: b.oma.text, zusatz: `${Math.round(c * 100)} %` }, { text: b.mit.text, zusatz: b.mit.zusatz }] });
    if (i === 0) await dialog({ titel: '{partner} springt ein', text: b.partner.satz, icon: 'paar', chips: wirke({ paar: -8 }) });
    else if (i === 1) { const ok = Math.random() < c; lerne(b.oma.probe[0], ok ? 2 : 1); mit = !ok; await dialog({ titel: 'Oma', text: ok ? b.oma.ja : b.oma.nein, icon: 'reden' }); } else mit = true;
    if (!mit) for (const q of dabei()) q.ort = 'partner';
  }
  await blende(heim ? 'Homeoffice' : 'Büro', `${uhr(S.min)} Uhr. ${heim ? 'Kamera an, Jogginghose auch.' : 'Dritter Stock. Erwachsene. Alle tragen Schuhe.'}`, 2200); vergeht(60);
  let ab = false;
  const weg = kinder().filter((q) => q.ort === 'kita'); if (weg.length && Math.random() < job.anruf) await mitFokus(wahl(weg).nr, async () => {
    ton('schlecht'); const a = anruf, o = [a.los, a.partner, a.bluff], i = await dialog({ titel: a.titel, text: wahl(a.gruende), icon: 'alarm', optionen: o.map((q) => ({ text: q.text, zusatz: q.probe ? `${Math.round(chance(q.probe) * 100)} %` : 'Die sichere Wahl' })) }), q = o[i], ok = q.probe ? Math.random() < chance(q.probe) : false;
    if (q.probe) lerne(q.probe[0], ok ? 2 : 1); await dialog({ titel: a.titel, text: ok ? q.ja : q.satz || q.nein, icon: ok ? 'herz' : 'kita', chips: ok ? wirke(i === 1 ? { paar: 5 } : { ruhe: 5 }) : wirke({ ruhe: -6 }) });
    if (!ok) { ab = true; S.tag.anruf = 1; } else if (i === 1) { const q = fokusKind(); q.kita = 'fertig'; q.ort = 'partner'; }
  });
  if (!ab) {
    if (heim || mit) { const ok = await minispiel(heim ? 'Videokonferenz' : 'Kind im Büro', { art: 'jonglieren', schwer: mit ? Math.min(2, dabei().length) : 0 }, level('multitasking'), 'multitasking'); lerne('multitasking', ok ? 3 : 1); await dialog({ titel: ok ? 'Niemand hat etwas gemerkt' : 'Alle haben es gemerkt', icon: 'laptop', text: ok ? 'Du warst gleichzeitig im Gespräch und im Kinderzimmer. Physiker möchten dich sprechen.' : 'Der Chef fand es „erfrischend“. Ab jetzt beginnt jede Besprechung mit der Frage, wie es dem kleinen Umhang geht.', chips: wirke(ok ? { ich: 8, ruhe: 4 } : { ruhe: -6 }) }); }
    const ende = Math.max(S.min + 30, Math.min(beginn + job.dauer[wo], K.stufe === 11 ? 12.75 * 60 : 24 * 60)), l = jobZiehen(wo, mit, S.fertig), teil = (ende - S.min) / (l.length + 1);
    for (const q of l) { vergeht(teil); S.fertig.push('a_' + q.id); const wege = ziehe(q.wege.map((w) => [w, w[1] === 'multitasking' ? 2 : 1]), 2); await spieleSzenen({ id: 'a_' + q.id, titel: heim ? 'Im Homeoffice' : 'Im Büro', szenen: situationSzenen(q.text, wege, jobWirkung) }, 'start', jobWirkung.icon); }
    vergeht(teil); await dialog({ titel: 'Feierabend. Also: Schichtwechsel', text: wahl(feierabend[wo]), icon: 'laptop', chips: wirke(job.gewinn[wo]) }); S.tag.gut++;
  }
  if (kinder().some((q) => q.ort !== 'kita') && !heim) { G.teleport('haustuer'); R.drin = false; }
  for (const q of kinder()) { if (q.ort === 'partner') { q.ort = 'dabei'; auffuellen(q, 55); } else if (q.ort === 'dabei') auffuellen(q, 30); if (q.ort === 'dabei') zuDir(q); }
  S.letzteQuest = S.min;
});

// ---- Bildschleife
function bild(t) {
  if (!laeuft) return; const dt = Math.min(0.05, (t - letzte) / 1000) * tempoFaktor(); letzte = t; if (G.pausiert) return void requestAnimationFrame(bild); groesse();
  const s = G.schau;
  if (s && s.d.art) { if (!G.halt) schau.tick(dt, eingabe); if (G.schau) maleSchauplatz(s, dt); }
  else if (s?.karte) { if (!G.halt && s.laeuft) { laufe(s.p, s.karte, dt, 78 * (1 + level('logistik') * 0.015), s); schau.tick(dt, eingabe); } if (G.schau) maleSchauplatz(s, dt); }
  else { if (!G.halt) tick(dt); if (!laeuft) return; hinweise(); maleStadt(R, dt); }
  knopf(); hudNeu(R.ziel && !R.ziel.still && { icon: R.ziel.icon, text: R.ziel.text }); seitenleiste(t); requestAnimationFrame(bild);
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
const partnerDa = () => { const S = G.S, h = S.min / 60; return !!G.kapitel.partnerFrei || !!S.tag.frueh || h < 8.5 || h >= 17; };
const beimPartner = () => kinder().filter((q) => q.ort === 'partner');
const unterwegsMitKind = () => beimPartner().length > 0 && !!Zwei.auszeit()?.weg;
const schreit = () => kinder().some((q) => q.schreit);
const auffuellen = (q, n) => { for (const b in q.k) q.k[b] = Math.max(q.k[b], n); };
const brichSpielAb = () => { if (G.S.spiel.id) Bande.brichAb(); };
// Spielminuten in dt Sekunden. Entspanntheit bremst nur die Uhr, nicht die Figuren. In Pausen für dich läuft sie schneller
export const minutenIn = (dt, pause = false) => dt * 60 / cfg.sekundenProStunde * (pause ? 3.2 : uhrFaktor(level('entspanntheit')));
// „Mut“ lässt die Nähe länger reichen, „Probieren“ macht länger satt, mit „Albernheit“ wird es nicht so schnell langweilig: 3 % je Level des jeweiligen Kindes
const RUHIGER = { naehe: 'mut', hunger: 'essen', luft: 'albern' };
export const brauchtFaktor = (q, b) => RUHIGER[b] ? 1 - level(`kind${q.nr}:${RUHIGER[b]}`) * 0.03 : 1;
function tick(dt) {
  const S = G.S, K = G.kapitel, min = minutenIn(dt, !!R.pause), h = min / 60, k = G.karte, P = R.p;
  S.min += min;
  for (const b in S.b) S.b[b] = klemme(S.b[b] - cfg.verlust[b] * verlustFaktor(b) * h);
  for (const q of kinder()) { const da = q.ort === 'dabei', f = da ? 1 : q.ort === 'schlaeft' && !q.imBett ? 0.35 : 0; if (f) for (const b in q.k) if (b !== 'muede' || da) q.k[b] = klemme(q.k[b] - q.bedarf(b) * h * f * brauchtFaktor(q, b)); }
  Bande.spielWirkt(h);
  if (R.drin && S.unordnung >= unordnung.sichtbarAb) S.b.ruhe = klemme(S.b.ruhe - unordnung.proStunde * S.unordnung / 100 * h);
  if (S.b.paar <= cfg.zweites.durst.unter) S.paarNull += h;
  const schreier = kinder().filter((q) => q.schreit), laut = Math.min(2, schreier.length);
  if (laut) { S.tag.schrei += h; S.b.ruhe = klemme(S.b.ruhe - cfg.ruheProSchreiStunde * laut * (1 - level('nerven') * 0.07) * h); R.schreiT -= dt; if (R.schreiT <= 0) { R.schreiT = 3.2; ton('weinen'); sag('Uäääääh!', kindPos(wahl(schreier)), 1.6); } wecke(schreier, h); }
  const not = Object.values(S.b).filter((v) => v < 25).length; herz(-(regeln.proStunde + regeln.proNot * not + regeln.proSchrei * laut) * h);
  // Bewegung
  const vorher = [P.x, P.y];
  if (!R.pause) { const schnee = Sonder.schneit() && !R.drin, mitKind = dabei().some((q) => q.laeuft && !(R.drin && mehrere())) && !S.rad; laufe(P, k, dt, S.rad ? cfg.radtempo * (schnee ? schneeTempo(level('logistik'), true) : 1) : cfg.gehtempo * (schnee ? schneeTempo(level('logistik')) : 1) * (1 + level('logistik') * 0.02) * (mitKind ? 0.93 * faktor('tempo') : 1), R); }
  tuer(vorher); S.x = P.x; S.y = P.y; if (P.geht) R.spur.push([P.x, P.y]); if (R.spur.length > 60) R.spur.shift();
  if (!mehrere()) kindFolgt(); else kinderLaufen(dt); partnerTick(dt, h); Gast.tick(dt, R, k, sag); strasse(dt);
  for (const l of [R.blasen, R.partikel]) for (let i = l.length; i--;) { l[i].t -= dt; if (l[i].v) l[i].y -= l[i].v * dt; if (l[i].t <= 0) l.splice(i, 1); }
  if ((R.speicher += dt) > 10) { R.speicher = 0; speichern(); }
  if (S.buch && nah(P, S.buch, 14)) return liesBuch();
  if (R.pause) pauseTick(min);
  ereignisse();
}
const kindPos = (q = fokusKind()) => q.ort === 'dabei' && q.daten.kind !== 'trage' ? koerper(q.nr) : R.p;
export function sag(text, wer, t = 2.6, art) { R.blasen = R.blasen.filter((b) => b.wer !== wer); R.blasen.push({ text: fuelle(text), wer, t, art }); }
function streue(icon, wo, n = 4) { for (let i = 0; i < n; i++) R.partikel.push({ icon, x: wo.x - 10 + Math.random() * 20, y: wo.y - 22 - Math.random() * 10, v: 14 + Math.random() * 12, t: 0.9 + Math.random() * 0.8, g: 0.7 + Math.random() * 0.5 }); }
// Mehrere Kinder: Zu Hause ist jedes irgendwo und macht etwas Eigenes, draußen bleiben alle bei dir
const PLAETZE = ['sofa', 'teppich', 'kinderbett', 'herd', 'wickeltisch', 'schreibtisch', 'elternbett', 'teppich'];
function kinderLaufen(dt) {
  const P = R.p, k = G.karte, o = k.orte; for (const q of dabei()) {
    const w = koerper(q.nr), frei = R.drin && !G.S.rad && q.stufe >= 4; w.geht = false; if (!q.laeuft && !frei) { w.x = P.x; w.y = P.y; continue; }
    if (!frei || !k.innen(w.x, w.y)) { // hinterher, jedes an seinem Platz
      w.weg = null; const dx = P.x + [-9, 9, 0][q.nr] - w.x, dy = P.y + [3, 3, 9][q.nr] - w.y, d = Math.hypot(dx, dy);
      if (d > 90 || d > 30 && k.steckt(w.x, w.y)) { w.x = P.x; w.y = P.y; } else if (d > 15) { const v = Math.min(d - 14, (G.S.rad ? 150 : 95) * dt); w.x += dx / d * v; w.y += dy / d * v; w.geht = true; w.r = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1; } continue;
    }
    if (q.alarm) { w.weg = null; w.r = [0, 2, 1, 3][Math.floor(performance.now() / 180) % 4]; continue; }
    if (w.weg?.length) { const [a, b] = w.weg[0], l = Math.hypot(a - w.x, b - w.y); if (l < 2) w.weg.shift(); else { const v = (q.laeuft ? 50 : 24) * dt; w.x += (a - w.x) / l * Math.min(l, v); w.y += (b - w.y) / l * Math.min(l, v); w.geht = true; w.r = Math.abs(a - w.x) > Math.abs(b - w.y) ? (a > w.x ? 3 : 2) : b > w.y ? 0 : 1; } continue; }
    if (q.spielt !== !!w.spielt) { w.spielt = q.spielt; w.t = 0; } if ((w.t = (w.t || 0) - dt) > 0) continue;
    const z = q.spielt || q.k.naehe >= 45 && Math.random() < 0.7 ? q.spielt ? o.teppich : o[wahl(PLAETZE)] : P; w.t = q.spielt ? 1.2 + Math.random() * 2 : 3 + Math.random() * 7; w.weg = k.weg(w.x, w.y, z.x - 18 + Math.random() * 36, z.y - 8 + Math.random() * 16) || [];
  }
}
// Geschrei weckt, wer gerade schläft
function wecke(laute, h) {
  for (const q of schlaefer()) if (laute.length && Math.random() < (bund.wecken - level('bande:harmonie') * bund.weckenHarmonie) * h) {
    if (!q.imBett) { q.bis = 0; q.k.muede = Math.max(q.k.muede, 45); melde('schlecht', `${q.name} ist jetzt auch wach`, `${laute[0].name} war einfach zu laut. Das Schläfchen ist vorbei, der Ärger nicht.`); } else if (!G.S.alarm.art) Bande.schlageAlarm('nacht', q); return;
  }
}
function kindFolgt() {
  const K = R.kind, P = R.p; if (G.S.kindOrt !== 'dabei') return;
  const d = Math.hypot(P.x - K.x, P.y - K.y); K.geht = false; if (d > 90) { K.x = P.x; K.y = P.y; R.spur = []; return; }
  while (R.spur.length > 9) { const [x, y] = R.spur[0]; if (Math.hypot(P.x - x, P.y - y) < 13 && R.spur.length < 14) break; const dx = x - K.x, dy = y - K.y; K.x = x; K.y = y; R.spur.shift(); K.geht = true; if (Math.hypot(dx, dy) > 0.2) K.r = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1; break; }
  if (R.spur.length > 24) R.spur.shift();
}
function tuer([ax, ay]) {
  const S = G.S, k = G.karte, P = R.p, d = k.innen(P.x, P.y); if (d === R.drin) return; const bett = schlaefer();
  if (!d && bett.length && !partnerDa()) { P.x = ax; P.y = ay - 3; R.weg = null; if (S.min > R.tuer) { R.tuer = S.min + 25; melde('schlecht', `${namen(bett)} ${bett.length > 1 ? 'schlafen' : 'schläft'}`, 'Allein lassen geht nicht. Warten, bis {partner} da ist, oder am Bett wecken.'); } return; }
  R.drin = d; if (d) { S.rad = false; return; } brichSpielAb();
  const l = dabei(); if (l.length) { const q = S.quests.find((q) => alleQuests.get(q.id)?.ausloeser === 'tuer' && q.ab <= S.min && kindNr(q.wer || 0).ort === 'dabei'); if (q) { R.weg = null; return quest(q.id); }
    const an = l.filter((q) => q.stufe >= 5); if (an.length && !S.sperre.anziehen && (Sonder.schneit() || Math.random() < (l.length > 1 ? 0.75 : 0.5))) { S.sperre.anziehen = 9999; R.weg = null; return anziehen(an); } S.sperre.anziehen ||= 9999; }
}
async function tu(f) { if (G.halt) return; G.halt++; eingabe.tippen = null; try { await f(); if (laeuft && G.S) { G.fokus = 0; G.paar = null; await zeigeAufstiege(); await Bande.pruefeOrden(); } } catch (e) { console.error(e); } finally { G.halt = Math.max(0, G.halt - 1); } nachlauf(); }
const quest = (id) => tu(() => starteQuest(id));
// Jedes Kind, das schon laufen kann, zieht sich an. Das größte hilft vielleicht, das kleinste zieht sich wieder aus
const anziehen = (l) => tu(async () => { for (const q of l.slice(0, 2)) await mitFokus(q.nr, async () => {
  const schnee = Sonder.schneit(), stoer = l.length > 1 ? Bande.stoerung(q.nr) : null, ok = await minispiel(`${schnee ? 'Schneeanzug. Alles. Auch Handschuhe' : 'Anziehen'}${l.length > 1 ? `: ${q.name}` : ''}`, { art: 'anziehen', ...(stoer && { hinweis: stoer.text }) }, Math.max(1, level('improvisation') - (stoer?.schwer || 0)), 'improvisation'); lerne('improvisation', 1); lerne('kind:selbst', 1);
  vergeht((ok ? 8 : 25) + (schnee ? schneeanzugZeit(level('kind:selbst')) : 0)); if (ok) herz(regeln.aufgabeGut); melde(ok ? 'gut' : 'schlecht', ok ? 'Angezogen!' : 'Teilweise angezogen', ok ? '{kind} betrachtet sich im Spiegel. „Schick.“' : 'Zwei verschiedene Schuhe, Pulli auf links. {kind} sagt: „Schick.“ Recht hat es.');
}); });

// ---- {partner} hat eine Idee. Inhalte in daten/beziehung.js, Regeln in beziehung.js
function heim() { for (const q of beimPartner()) { q.ort = 'dabei'; zuDir(q); auffuellen(q, 55); } }
const anrufVonUnterwegs = async () => { R.weg = null; if (await Zwei.anrufen()) return; heim(); G.S.auszeit = auszeitLeer(); streue('herz', R.p, 4); };
function idee() {
  const S = G.S, K = G.kapitel; R.idee = S.min + zwei.takt; if (S.min - S.letzteQuest < zwei.abstand || schreit() || arbeitOffen() && S.min > job.beginnAb) return false;
  if (S.alarm.art) return false; const kitaQuest = S.quests.some((q) => ['aktion:kita'].includes(alleQuests.get(q.id)?.ausloeser)), bald = Math.min(...S.quests.filter((q) => K.quests.some((x) => x.id === q.id)).map((q) => q.ab), Infinity);
  const u = Zwei.ziehen({ da: partnerDa(), drin: R.drin, kita: kinder().some((q) => q.einrichtung === 'kita' && q.kita === 'zu' && q.ort === 'dabei') && !kitaQuest, abendFrei: !festOffen() && !S.flags.date && !K.fest, bald }); if (!u) return false; brichSpielAb();
  tu(async () => { R.weg = null; S.rad = false; if (await Zwei.ueberrasche(u) === 'kita') S.tag.schau = S.tag.schau.filter((x) => x !== 'garderobe'); streue('paar', R.partner.da ? R.partner : R.p, 6); for (const q of dabei()) zuDir(q); if (alleImBett()) musik('nacht'); }); return true;
}

// ---- Was von selbst passiert
function nachlauf() { // offene Folgen eines Ereignisses abarbeiten
  if (G.halt || !laeuft || !G.S) return; const S = G.S;
  if (G.folge) { const f = G.folge; G.folge = null; return tu(() => starteQuest(f)); }
  if (G.film) { const f = G.film; G.film = null; return tu(() => filmId(f)); }
  for (const q of beimPartner()) if (q.bis - S.min > 170) q.k = { hunger: 80, windel: 80, muede: Math.max(50, q.k.muede), naehe: 80, luft: 80 };
}
function ereignisse() {
  const S = G.S, K = G.kapitel; if (G.halt) return;
  if (S.herz <= regeln.schwelle && !G.halt) return herzmoment();
  if (S.flags.funke && !S.quest && !R.pause) return tu(nachwuchs);
  if (arbeitOffen() && S.min > job.schlussStart) { S.tag.arbeit = 1; wirkeStill('ruhe', -6); melde('schlecht', 'Fehltag', fehltag); }
  for (const b in S.b) if (S.b[b] <= 0) return zusammenbruch(b);
  for (const q of schlaefer()) if (!q.imBett && S.min >= q.bis) {
    const t = wahl(['Gut gelaunt! Das hält nie lange, also schnell knutschen.', 'Ein roter Abdruck auf der Backe. Unfassbar niedlich.', 'Es steht im Bett und winkt.']); q.ort = R.drin || !partnerDa() ? 'dabei' : 'partner'; q.bis = q.ort === 'partner' ? S.min + 45 : 0; q.k.muede = 100; q.k.naehe = klemme(q.k.naehe, 35); zuDir(q);
    melde('info', `${q.name} ist wach`, q.ort === 'partner' ? '{partner} ist da und übernimmt, bis du zurück bist. Ungefähr.' : t); ton('hinweis'); streue('herz', G.karte.orte.kinderbett, 3);
  }
  if (S.auszeit.id && !beimPartner().length) S.auszeit = auszeitLeer();
  if (S.auszeit.anruf && S.min >= S.auszeit.anruf) { R.pause = null; $('balken').hidden = true; return tu(anrufVonUnterwegs); }
  if (S.auszeit.id && S.min >= Math.max(...beimPartner().map((q) => q.bis))) return tu(async () => { heim(); await Zwei.zurueck(); streue('herz', R.p, 6); });
  if (!unterwegsMitKind()) { const zurueck = beimPartner().filter((q) => S.min >= q.bis || !partnerDa()); if (zurueck.length) { for (const q of zurueck) { q.ort = 'dabei'; zuDir(q); auffuellen(q, 55); } melde('info', 'Übergabe', wahl(partnerTexte.zurueck).replaceAll('{kind}', namen(zurueck))); } }
  for (const art of ['kita', 'schule']) {
    const l = kinder().filter((q) => q.einrichtung === art), z = zeiten(art), zu = l.filter((q) => q.kita === 'zu'), dort = l.filter((q) => q.kita === 'dort'), n = EINRICHTUNG[art];
    if (zu.length && S.min > z.bringenBis) { for (const q of zu) q.kita = 'fertig'; melde('schlecht', `Die ${n} hat zugemacht`, art === 'kita' ? 'Bringzeit verpasst. Heute betreust du. Ganztags, offenes Konzept.' : 'Zu spät für die erste Stunde und auch für die zweite. Heute ist Homeschooling. Du weißt, wie das endet.'); }
    if (dort.length && S.min > z.abholenBis + 45) return tu(async () => { for (const q of dort) holeKind(q, true); herz(-6); await dialog({ titel: `Die ${n} klingelt an der Tür`, text: `Jemand aus der ${n} bringt ${namen(dort)} persönlich vorbei. Das liegt „eh in der Richtung“. Alle fanden es großartig. Du überweist 10 Euro in die Kaffeekasse und schämst dich in Raten.`, icon: art }); });
    if (dort.length && S.min > z.abholenAb && !S.sperre['abhol_' + art]) { S.sperre['abhol_' + art] = 1; melde('info', 'Abholzeit', `${namen(dort)} ${dort.length > 1 ? 'warten' : 'wartet'} ab jetzt in der ${n}. Bis ${uhr(z.abholenBis)} Uhr, danach mit Blick.`); }
  }
  if (S.min > cfg.bettzeitAb && !alleImBett() && !S.sperre.bettinfo && !K.quests.some((q) => S.quests.some((x) => x.id === q.id))) { S.sperre.bettinfo = 1; melde('info', 'Bettzeit', mehrere() ? `Die gefährlichste Stunde des Tages, mal ${kinder().length}. Jedes Kind einzeln oder, mutig, alle auf einmal. Und wenn {partner} da ist: teilt euch auf.` : 'Die gefährlichste Stunde des Tages. {kind} ist „gar nicht müde“.'); }
  if (S.min > R.freude && dabei().length && !schreit() && !S.alarm.art) freude();
  if (S.min - R.puls >= 1) { const h = Math.min(30, S.min - R.puls) / 60, da = G.partnerDa(); R.puls = S.min; if (Bande.alarmTick(h, da && S.team.kraft > 15) && R.pause) pauseAus(); const t = mehrere() && Team.teamTick(h, da); if (t === 'bett' && alleImBett()) return tu(alleSchlafen); if (!R.pause) { const a = S.alarm.art; Bande.alarmPruefen(h); if (!a && S.alarm.art) { R.weg = null; if (S.alarm.art === 'wut') return tu(() => mitFokus(S.alarm.wer[0], () => erstesMal('wut'))); } } else if (alleImBett()) { Bande.alarmPruefen(h); if (S.alarm.art) pauseAus(); } }
  if (S.spiel.id && (S.min >= S.spiel.bis || Bande.spielPaar().some((q) => q.schreit || q.ort !== 'dabei'))) { const [a, b] = Bande.spielPaar(); if ([a, b].some((q) => q.ort !== 'dabei')) return Bande.brichAb(); const wie = Bande.ausgang(a, b); if (wie !== 'gut' && R.pause) pauseAus(); return tu(() => Bande.endet(wie)); }
  if (S.min > R.nochmal && !R.drin && !S.rad) passant();
  if (S.tq.id && S.min > minuten(tqAktiv().frist)) { const q = tqAktiv(); S.tq = tqLeer(); melde('schlecht', `Tagesquest verpasst: ${q.titel}`, wahl(ruf.verpasst), 6000); }
  if (R.pause) return;
  if (mehrere() && S.min > R.blick) { R.blick = S.min + bund.takt; if (R.drin && !S.quest && !S.alarm.art && (S.sperre.spielen || 0) <= S.min && S.min < cfg.bettzeitAb + 30) { const l = Bande.spielPaare(), p = l.length && wahl(l); if (p && Math.random() < Bande.spielChance(...p)) { Bande.beginne(...p); return; } } }
  if (mehrere() && S.min > R.front && dabei().length > 1 && !S.quest && !S.alarm.art && !S.spiel.id && S.min - S.letzteQuest >= 25) { R.front = Infinity; return tu(Bande.front); }
  // Verabredung, Abend, Tagesquests
  if (S.flags.date === S.kap + 1 && S.min > 20.25 * 60) { delete S.flags.date; if (!alleImBett() || !partnerDa()) { melde('schlecht', 'Abendessen verschoben', '{kind} ist noch wach und möchte wissen, was „romantisch“ heißt.'); return; } const q = [...alleQuests.values()].find((q) => q.ausloeser === 'date' && !S.fertig.includes(q.id)); if (q) return tu(async () => { await erstesMal('date'); await starteQuest(q.id); }); }
  if (S.alarm.art) return S.min >= cfg.tagEnde && !(S.quest && S.min < 25 * 60) ? tagesende(true) : undefined;
  if (alleImBett() && S.min > S.tag.bettUm + 25 && S.tag.schau.includes('abend')) { S.tag.schau = S.tag.schau.filter((x) => x !== 'abend'); return tu(async () => { await dialog({ titel: 'Tapp, tapp, tapp', text: 'Du sitzt. {partner} sitzt. Eine Hand liegt auf einer anderen Hand. Da geht die Tür auf. „Ich kann nicht schlafen. Und ich hab Durst. Und warum ist der Mond?“', icon: 'mond', optionen: [{ text: 'Auf in die Abendbegleitung' }] }); await schau.starte('abend'); }); }
  if (S.tag.besuch.id && S.min >= S.tag.besuch.um) { if (R.drin) return tu(async () => { R.weg = null; await Freunde.empfangen(); streue('reden', R.p, 4); }); if (S.min > S.tag.besuch.um + besuchRegeln.warten) return tu(Freunde.verpasst); }
  if (S.quest) return S.min >= 25 * 60 ? tagesende(true) : undefined; // um eins fallen die Augen auch mitten in einer Quest zu
  if (S.nachspiel.id && S.min >= S.nachspiel.um && !schreit()) return tu(nachspiel);
  if (badMoeglich() && R.drin && !S.sperre.badfrage && S.min - S.letzteQuest >= 30 && !schreit() && !arbeitOffen() && !S.tag.besuch.id) return tu(badFragen);
  if (S.min - S.letzteQuest >= cfg.questAbstand) for (const e of [...S.quests].sort((a, b) => a.ab - b.ab)) {
    const q = alleQuests.get(e.id); if (!q || e.ab > S.min || zuSpaet(q)) continue;
    const wer = kindNr(e.wer || 0), da = q.ohneKind || (q.zweit ? dabei().length > 1 : wer.ort === 'dabei' && !wer.spielt && !(e.wer && wer.imBett));
    if (q.ausloeser === 'meilenstein') { if (wer.ort === 'dabei' && S.min < cfg.bettzeitAb + 45) return quest(q.id); continue; }
    if (q.ausloeser === 'zeit' ? da && (!q.kitaZeit || S.kita === 'dort') && !(alleImBett() && !q.ohneKind) : q.ausloeser === 'abend' && alleImBett() && S.min > S.tag.bettUm + 25) return quest(q.id);
  }
  if (S.min > R.idee && !S.rad && S.min < 22.5 * 60 && idee()) return;
  if (S.min > R.spontan && umDich().length && !S.rad && S.min < 20 * 60 && S.min - S.letzteQuest > spontan.ruheNachQuest && !schreit()) return spontanes();
  if (S.min > R.quatsch && R.drin && !S.rad && S.min < 19.5 * 60 && S.min - S.letzteQuest > spontan.ruheNachQuest && !schreit() && quatschMacher().length) return quatsch();
  if (S.min >= cfg.tagEnde && !(S.quest && S.min < 25 * 60)) return tagesende(true);
}
// Schwimmbad: nur an Schwimmbadtagen, mit Kind und genug Luft bis zur nächsten festen Quest
const badMoeglich = () => { const S = G.S, K = G.kapitel, b = sonder.bad; return S.tag.sonder === 'bad' && !S.sperre.badda && dabei().length === kinder().length && S.min >= minuten(b.von) && S.min <= minuten(b.letzte) && !(K.kita && S.kita === 'zu') && !S.quests.some((q) => K.quests.some((x) => x.id === q.id) && q.ab < S.min + b.vorlauf); };
async function badFragen() {
  const S = G.S, a = ausfluege.find((q) => q.sonder === 'bad'); S.sperre.badfrage = 9999; R.weg = null; ton('quest');
  if (await dialog({ titel: badfrage.titel, text: badfrage.text, icon: 'seepferd', optionen: [{ text: badfrage.ja }, { text: badfrage.nein, zusatz: 'Das Auto wartet bis 17:30 Uhr' }] }) === 0) await fahreZu(a); else melde('info', 'Später', badfrage.spaeter);
}
const nachAktion = async (id, wer = 0) => { const S = G.S, e = S.quests.find((q) => alleQuests.get(q.id)?.ausloeser === 'aktion:' + id && q.ab <= S.min && (q.wer || 0) === wer); if (e && !S.quest) await starteQuest(e.id); };
// ---- Spontane Situationen: zufällig gezogen, zufällige Auswege, jede höchstens einmal pro Spiel
export function spontanZiehen(S = G.S, st = G.kapitel.stufe, drin = R.drin, art = S.eigen) {
  const pool = situationen.filter((q) => q.ab <= st && q.bis >= st && (!q.ort || (q.ort === 'drin') === drin) && !S.fertig.includes('s_' + q.id) && Sonder.passtZumWetter('situationen', q.id)).map((q) => [q, art.includes(q.eigen) ? 4 : 1]); if (!pool.length) return null;
  const [q] = ziehe(pool, 1), wege = [...ziehe(q.wege.map((w) => [w, 1]), 2), wahl(immer.filter((w) => !q.wege.some((v) => v[1] === w[1])))];
  return { q, wege };
}
function spontanes() {
  const S = G.S; R.spontan = S.min + zwischen(spontan.abstand) * (1 + level('radar') * 0.04); if (S.tag.spontan >= spontan.proTag) return; const k = wahl(umDich()), z = spontanZiehen(S, k.stufe, R.drin, k.eigen); if (!z) return;
  return tu(() => mitFokus(k.nr, async () => {
    const { q, wege } = z, a = arten[q.art], titel = wahl(a.titel); S.fertig.push('s_' + q.id); S.tag.spontan++; S.letzteQuest = S.min; R.weg = null; ton(q.art === 'wut' ? 'weinen' : 'hinweis');
    const e = await spieleSzenen({ id: 's_' + q.id, titel, szenen: situationSzenen(q.text, wege, a) }, 'start', a.icon); if (e === 'gut') { herz(4); lerne('entspanntheit', 1); streue('herz', kindPos(), 4); }
  }));
}
// ---- Quatsch: Ein Kind macht Blödsinn, du bleibst ernst oder lachst mit. Inhalte in daten/quatsch.js
const albern = (q) => level(`kind${q.nr}:albern`);
export const quatschMacher = () => umDich().filter((q) => q.stufe >= Quatsch.regeln.abStufe && q.stufe <= Quatsch.regeln.bis);
export const quatschProTag = (l) => l.some((q) => albern(q) >= Quatsch.regeln.proTag[1]) ? 2 : 1;
const quatschPause = () => zwischen(Quatsch.regeln.abstand) * Quatsch.regeln.pause(Math.max(1, ...kinder().filter((q) => q.stufe >= Quatsch.regeln.abStufe).map(albern)));
function quatsch() {
  const S = G.S, r = Quatsch.regeln, l = quatschMacher(); R.quatsch = S.min + quatschPause(); if (S.tag.quatsch >= quatschProTag(l)) return;
  const [q] = ziehe(l.map((x) => [x, albern(x)]), 1), nr = Math.floor(Math.random() * Quatsch.auftritte.length), a = Quatsch.auftritte[nr], f = Quatsch.frage;
  return tu(() => mitFokus(q.nr, async () => {
    S.tag.quatsch++; S.letzteQuest = S.min; R.weg = null; ton('hinweis'); const wer = albern(q);
    const i = await dialog({ titel: wahl(f.titel), text: a.text, icon: a.hut, optionen: [{ text: f.ernst, zusatz: `${f.ernstZusatz}. ${skillName('haltung')} Level ${level('haltung')}` }, { text: f.lachen, zusatz: f.lachenZusatz }] });
    const ernst = !i && await minispiel('Nicht lachen!', { art: 'lachen', auftritt: nr, schwer: wer >= r.schwerAb ? 1 : 0, hinweis: wer >= r.schwerAb ? `${q.name} ist heute besonders albern.` : '' }, level('haltung'), 'haltung'); if (!i) lerne('haltung', ernst ? 2 : 1); vergeht(r.minuten);
    if (ernst) { const c = wirke(r.ernst); herz(3); return dialog({ titel: 'Ernst geblieben', text: wahl(Quatsch.gut), icon: 'krone', chips: c }); }
    lerne(`kind${q.nr}:albern`, 2); herz(r.herz(wer)); S.unordnung = Math.round(klemme(S.unordnung + r.unordnung)); streue('herz', kindPos(q), 8); ton('kuss'); await dialog({ titel: 'Gelacht', text: wahl(Quatsch.schlecht), icon: 'herz', chips: [...wirke(r.lachen), ['Unordnung', false]], optionen: [{ text: 'Das war es wert' }] });
  }));
}
function freude() {
  const S = G.S, k = wahl(dabei()), st = k.stufe; R.freude = S.min + zwischen(regeln.freudeAlle); const f = wahl(freuden.filter((f) => f.ab <= st && f.bis >= st)); if (!f) return;
  sag(wahl(f.texte).replaceAll('{kind}', k.name), kindPos(k), 3.4, 'herz'); streue('herz', kindPos(k), 5); herz(regeln.freude); wirkeStill('ruhe', 2); ton('kuss');
}
const wirkeStill = (b, n) => { G.S.b[b] = klemme(G.S.b[b] + n); };
function passant() {
  const w = R.leute.find((w) => nah(w, R.p, 26)); if (!w) return; R.nochmal = G.S.min + 95; const nett = Math.random() < 0.42; sag(wahl(nett ? sprueche.passantenNett : sprueche.passanten), w, 3.6, nett && 'herz'); w.steht = 3;
  if (nett) { herz(4); wirkeStill('ruhe', 3); } else wirkeStill('ruhe', -2);
}
export function herzmoment() {
  return tu(async () => {
    const S = G.S, st = G.kapitel.stufe, passt = (m) => m.ab <= st && m.bis >= st && (!m.eigen || S.eigen.includes(m.eigen)) && (!m.baby || S.babys.length);
    let m = momente.filter((m) => passt(m) && !S.album.includes(m.id)); const spezial = m.filter((q) => q.eigen || q.baby); m = spezial.length && Math.random() < 0.6 ? wahl(spezial) : m.length ? wahl(m) : wahl(momente.filter(passt));
    if (R.pause) R.pause = null; $('balken').hidden = true;
    musik('nacht'); await filmId('herz_leer');
    await film({ id: 'herz', szenen: [{ dauer: 5.5, buehne: m.buehne, text: m.titel, akteure: m.akteure, dinge: [...(m.dinge || []), { icon: 'herz', x: 30, y: 30, fliegt: true }, { icon: 'herz', x: 72, y: 20, fliegt: true }] }] });
    await filmId('herz_voll'); const neu = !S.album.includes(m.id); if (neu) S.album.push(m.id); S.herz = 100; S.tag.herz = (S.tag.herz || 0) + 1; for (const b in regeln.geschenk) wirkeStill(b, regeln.geschenk[b]);
    for (const q of kinder()) auffuellen(q, 45);
    ton('level'); vibriere(30); await dialog({ titel: m.titel, text: m.text, icon: m.bild, chips: [['Herz wieder voll', true], ...(neu ? [['Neu im Album', true]] : [])], optionen: [{ text: 'Genau dafür' }] }); musik('tag'); streue('herz', R.p, 10); speichern();
  });
}
function zusammenbruch(b) {
  return tu(async () => { const S = G.S, [titel, text] = sprueche.zusammenbruch[b]; R.pause = null; $('balken').hidden = true; S.tag.kollaps++; herz(regeln.zusammenbruch); S.b[b] = 30; vergeht(40); await dialog({ titel, text, icon: BEDARF[b][1], chips: [[`${BEDARF[b][0]} war auf null`, false], ['40 Minuten', false]], optionen: [{ text: 'Kopf hoch. Weiter.' }] }); });
}
function liesBuch() { return tu(async () => { const S = G.S, b = buecher[S.buch.nr]; S.buch = null; S.buecher.push(b.titel); await dialog({ titel: b.titel, text: b.text, icon: 'buch', chips: [[`+${b.xp} Erfahrung`, true]], optionen: [{ text: 'Im Gehen lesen' }] }); lerne(b.skill, b.xp); }); }

// ---- Partner
function partnerTick(dt, h) {
  const S = G.S, Q = R.partner, k = G.karte, fort = unterwegsMitKind(), da = partnerDa() && !fort; if (fort) Q.fort = true;
  if (da !== Q.da) { Q.da = da; if (da && Q.fort) { Q.fort = false; Q.x = 17 * 16; Q.y = 16.4 * 16; Q.weg = []; } else if (da) { Q.x = 17 * 16; Q.y = 16.4 * 16; Q.weg = []; if (S.min > 17 * 60 && !S.tag.frueh) melde('info', '{partner} ist da', dabei().length > 1 ? 'Verstärkung! Sprich {partner} an: Ihr könnt euch die Kinder aufteilen.' : dabei().length ? '„Na, wie war euer Tag?“ Du lachst sehr lange.' : 'Verstärkung! Müde, aber Verstärkung.'); } }
  if (!da) return; Q.geht = false; Q.t -= dt;
  if (Q.weg.length) { const [a, b] = Q.weg[0], l = Math.hypot(a - Q.x, b - Q.y); if (l < 2) Q.weg.shift(); else { const v = 42 * dt; Q.x += (a - Q.x) / l * Math.min(l, v); Q.y += (b - Q.y) / l * Math.min(l, v); Q.geht = true; Q.r = Math.abs(a - Q.x) > Math.abs(b - Q.y) ? (a > Q.x ? 3 : 2) : b > Q.y ? 0 : 1; } }
  else if (Q.t <= 0) { Q.t = 5 + Math.random() * 8; const z = k.orte[wahl(['sofa', 'herd', 'schreibtisch', 'wickeltisch', 'kaffeemaschine', 'kinderbett', 'elternbett'])]; Q.weg = k.weg(Q.x, Q.y, z.x, z.y) || []; }
  const bei = beimPartner(); if (bei.length) { for (const q of bei) for (const b in q.k) q.k[b] = klemme(q.k[b] + 60 * h); return; }
  R.hilfe += h; if (R.hilfe < 0.8 || !R.drin || !umDich().length || S.team.wer.length) return; R.hilfe = 0;
  if (Math.random() < 0.06 + level('partner:sehen') * 0.07) { const [q, b] = umDich().flatMap((q) => Object.keys(q.k).filter((b) => q.k[b] < 45 && q.daten.bedarf[b]).map((b) => [q, b])).sort((x, y) => x[0].k[x[1]] - y[0].k[y[1]])[0] || []; if (b) { q.k[b] = 80; wirkeStill('paar', 6); paarLernen(6); herz(5); lerne('partner:sehen', 1); melde('gut', 'Ungefragt!', partnerTexte.ungefragt[b].replaceAll('{kind}', q.name)); streue('paar', Q, 4); } }
}
const partnerMenue = () => tu(async () => {
  const S = G.S, frei = (k) => (S.sperre[k] || 0) <= S.min, z = pausen.find((p) => p.id === 'zweisam'), date = [...alleQuests.values()].find((q) => q.ausloeser === 'date' && !S.fertig.includes(q.id)); const o = [];
  if (mehrere() && dabei().length) o.push({ text: 'Kinder aufteilen', zusatz: S.team.wer.length ? `{partner} hat gerade ${namen(S.team.wer.map(kindNr))}. Kraft: ${Math.round(S.team.kraft)} %` : `Du das eine, {partner} das andere. Kraft: ${Math.round(S.team.kraft)} %`, f: Team.aufteilen });
  else if (S.kindOrt === 'dabei') o.push({ text: 'Übernimmst du mal {kind}?', zusatz: S.b.paar < 20 ? '„Ich bin auch müde.“ (Partnerschaft zu niedrig)' : frei('hilf') ? 'Kostet etwas Partnerschaft' : 'Gerade erst gefragt', aus: S.b.paar < 20 || !frei('hilf'), f: () => { const l = (level('partner:wickeln') + level('partner:kochen') + level('partner:einschlafen')) / 3; S.kindOrt = 'partner'; S.kindBis = S.min + 50 + l * 14; S.sperre.hilf = S.min + 170; wirkeStill('paar', -7); melde('info', '{partner} übernimmt', `Bis ungefähr ${uhr(S.kindBis)}. Jetzt schnell! Was wolltest du noch gleich?`); } });
  o.push({ text: 'Etwas zeigen, ohne „Nein, so!“ zu sagen', zusatz: frei('zeigen') ? '20 Minuten, trainiert {partner}' : 'Erst mal sacken lassen', aus: !frei('zeigen'), f: async () => { const ids = Object.keys(partnerSkills), i = await dialog({ titel: 'Was zeigst du {partner}?', icon: 'skill', optionen: ids.map((k) => ({ text: partnerSkills[k].name, zusatz: `Level ${level('partner:' + k)}` })) }); vergeht(20); S.sperre.zeigen = S.min + 90; lerne('partner:' + ids[i], 3); await dialog({ titel: partnerSkills[ids[i]].name, text: wahl(partnerTexte.zeigen), icon: 'paar', chips: wirke({ paar: 3 }) }); } });
  { const l = Zwei.gestenListe(), n = l.filter((g) => !g.aus).length; o.push({ text: 'Etwas Schönes für euch zwei', zusatz: n ? `${n} ${n === 1 ? 'Idee' : 'Ideen'}. Mit jedem Level in „Zu zweit bleiben“ mehr` : 'Alles schon gemacht. Lass es wirken', f: async () => { if (await Zwei.gestenMenue()) { herz(4); Team.erholt(raumdeckung.geste); streue('paar', R.partner, 7); } } }); }
  o.push({ text: 'Einfach mal loben', zusatz: frei('loben') ? 'Kostet nichts. Wird trotzdem oft vergessen.' : 'Zu oft wirkt verdächtig', aus: !frei('loben'), f: async () => { S.sperre.loben = S.min + 130; Team.erholt(raumdeckung.loben); lerne('partner:sehen', 2); herz(5); streue('paar', R.partner, 6); await dialog({ titel: 'Team', text: wahl(partnerTexte.loben), icon: 'paar', chips: wirke({ paar: 9 }) }); } });
  o.push({ text: z.name, zusatz: umDich().length ? 'Nicht mit Publikum' : frei(z.id) ? '45 Minuten, falls niemand ruft' : 'Kurz durchatmen', aus: umDich().length > 0 || S.team.wer.length > 0 || !frei(z.id), f: () => { pauseStart(z); } });
  if (G.kapitel.stufe >= 5 && !G.kapitel.fest && date && S.min < 19 * 60) o.push({ text: 'Abendessen zu zweit planen', zusatz: S.flags.date ? 'Steht. 20:15 Uhr.' : 'Heute, 20:15 Uhr. Was soll schon passieren?', aus: !!S.flags.date, f: () => { S.flags.date = S.kap + 1; melde('gut', 'Verabredet!', '20:15 Uhr. {kind} muss dann schlafen. Haha.'); } });
  o.push({ text: 'Nur mal gucken', f: () => {} }); const i = await dialog({ titel: '{partner}', text: S.b.paar < 30 ? 'Ihr habt heute vor allem Uhrzeiten ausgetauscht.' : S.b.paar > 70 ? '{partner} sieht dich an. Mit beiden Augen. Offen!' : '„Hast du an die Dings gedacht?“ „Welche Dings?“ „Na, die Dings.“', icon: 'paar', optionen: o }); await o[i].f();
});

// ---- Pausen für dich
function pauseStart(p) {
  const S = G.S, pech = p.torpedo + (umDich().length ? 0.4 : 0) + Math.min(0.2, 0.1 * Math.max(0, kinder().filter((q) => ['dabei', 'schlaeft'].includes(q.ort)).length - 1)) - level('glueck') * 0.015; R.weg = null;
  R.pause = { p, stand: 0, bombe: Math.random() < pech ? p.minuten * (0.3 + Math.random() * 0.55) : null }; $('balken').hidden = false; $('balken').firstElementChild.textContent = p.name;
}
// Die Pause endet, weil unter den Kindern etwas passiert. Ein Teil der Erholung bleibt
function pauseAus() {
  const q = R.pause; if (!q) return; const S = G.S, f = q.stand / q.p.minuten * 0.7; R.pause = null; $('balken').hidden = true; S.sperre[q.p.id] = S.min + q.p.sperre * 0.5; S.tag.stoer++; for (const [k, v] of Object.entries(q.p.gewinn)) if (v > 0 && k in S.b) S.b[k] = klemme(S.b[k] + v * f);
  melde('schlecht', `${q.p.name}: abgebrochen`, `Nach ${Math.round(q.stand)} Minuten. Es war sehr schön, solange es still war.`);
}
function pauseTick(min) {
  const S = G.S, q = R.pause, p = q.p; q.stand += min; $('balken').querySelector('b').style.width = klemme(q.stand / p.minuten * 100) + '%';
  const gibt = (f) => { if (p.gewinn.paar) { if (f === 1) paarMoment(p.gewinn.paar); paarLernen(p.gewinn.paar * f); } for (const [k, v] of Object.entries(p.gewinn)) S.b[k] = klemme(S.b[k] + v * (v < 0 ? 1 : f)); };
  if (q.bombe && q.stand >= q.bombe) { R.pause = null; $('balken').hidden = true; S.sperre[p.id] = S.min + p.sperre * 0.6; S.tag.stoer++; const kalt = p.id === 'kaffee'; if (kalt) { lerne('zubereiten', 1); if (Math.random() < thermoChance(level('zubereiten'))) { gibt(tasse.thermoFaktor * trankFaktor(level('zubereiten'))); melde('gut', `${p.name}: gerettet`, `${wahl(p.gestoert.slice(1))} ${wahl(tasse.deckel)}`, 0, 'zubereiten'); return; } } gibt(kalt ? (0.35 + level('magen') * 0.06) * trankFaktor(level('zubereiten')) : 0.35); melde('schlecht', `${p.name}: abgebrochen`, kalt ? `${wahl(p.gestoert)} ${wahl(kalterKaffee)}` : wahl(p.gestoert), 0, kalt ? 'magen' : undefined); if (kalt) lerne('magen', 1); }
  else if (q.stand >= p.minuten) { R.pause = null; $('balken').hidden = true; S.sperre[p.id] = S.min + p.sperre; const trank = p.id === 'kaffee'; gibt(trank ? trankFaktor(level('zubereiten')) : 1); herz(5); streue(p.id === 'zweisam' ? 'paar' : 'stern', R.p, 5); if (p.id === 'nickerchen') lerne('sekundenschlaf', 1); if (p.id !== 'arbeiten') lerne('entspanntheit', p.ohneKind ? 2 : 1); if (trank) { const k = kunstwerk(); lerne('zubereiten', 2); melde('gut', k ? 'Ein kleines Kunstwerk' : p.name, k || wahl(p.fertig), 0, 'zubereiten'); } else melde('gut', p.name, wahl(p.fertig)); }
}

// Manchmal gelingt eine Tasse besonders gut. Liefert den Satz dazu oder ''
function kunstwerk() {
  const l = level('zubereiten'); if (Math.random() >= l * tasse.kunst) return ''; for (const [b, v] of Object.entries(tasse.kunstGewinn)) wirkeStill(b, v); herz(3);
  return wahl(tasse.kunstwerke.filter((k) => k.level <= l).at(-1).texte);
}

// ---- Alltagskniffe: neue Aktionen durch höhere Level. Inhalte in daten/kniffe.js
const kniffDa = (k, st) => { const S = G.S; return k.ab <= st && k.bis >= st && bekannt(k.skill) && level(k.skill) >= k.level && (S.sperre['k_' + k.id] || 0) <= S.min && (k.kind !== 'dabei' || dabei().length) && (!k.partner || R.partner.da) && (!k.braucht || S.k[k.braucht] < 80) && (!(k.effekt.essen < 0) || S.inv.essen >= -k.effekt.essen); };
const kniff = (k) => tu(async () => {
  const { kunst, chips } = Zwei.kniffAnwenden(k); G.S.rad = false; herz(4); streue(k.partner ? 'paar' : 'stern', R.p, 5); ton('gut');
  await dialog({ titel: kunst ? `Meisterstück: ${k.name}` : k.name, text: wahl(k.texte), icon: k.partner ? 'paar' : 'stern', chips, optionen: [{ text: 'Schön' }] });
});

// ---- Tagesquest: alle paar Tage ein großes kleines Vorhaben. Inhalte in daten/tagesquests.js
const tqEtappe = (q) => q.schritte[G.S.tq.schritt], tqVon = (q) => minuten(tqEtappe(q).von || q.von || '06:00');
const tqOrt = (q) => { const o = tqEtappe(q).ort || q.ort; return o === 'partner' ? R.partner.da ? R.partner : G.karte.orte.sofa : G.karte.orte[o]; };
// Je höher die passenden Level, desto eher kommt die Quest
export function tqZiehen(S = G.S, st = G.kapitel.stufe) {
  return ziehe(tagesquests.filter((q) => q.ab <= st && q.bis >= st && !S.fertig.includes('t_' + q.id)).map((q) => [q, q.skills.reduce((n, k) => n + level(k), 0) / q.skills.length]), 1)[0] || null;
}
async function tqMorgen() {
  const S = G.S, K = G.kapitel; if (S.kap < S.tqAb || K.fest || K.stufe > 12 && !K.spaeter) return false; const q = tqZiehen(S, Math.min(12, K.stufe)); if (!q) return false;
  S.tqAb = S.kap + Math.round(zwischen(tqr.abstand)); S.fertig.push('t_' + q.id); await erstesMal('tagesquest'); ton('aufstieg'); vibriere([30, 40, 60]);
  const i = await grosseFeier({ titel: ruf.titel, icon: q.icon, gross: q.titel, spruch: wahl(q.sprueche), klein: `${q.idee} Zeit bis ${q.frist} Uhr. Belohnung: dicke Erholung und je ein Level für ${q.belohnung.skills.map(skillName).join(' und ')}.`, optionen: [{ text: ruf.knopf }, { text: ruf.ablehnen }] });
  if (i === 0) S.tq = { ...tqLeer(), id: q.id }; return true;
}
async function tqSchritt() {
  const S = G.S, q = tqAktiv(); R.weg = null; S.rad = false; ton('quest');
  for (let start = tqOrt(q); S.tq.id && tqOrt(q) === start && S.min >= tqVon(q);) {
    const fo = familienOrt(), stoer = fo === 'dabei' ? Bande.stoerung(umDich()[0].nr) : null, topf = fo === 'dabei' ? null : tqOhne[fo === 'schlaeft' ? 'schlaeft' : 'weg'].filter((x) => x !== R.tqZuletzt), e = topf ? { ...(R.tqZuletzt = wahl(topf)), min: tqEtappe(q).min } : tqEtappe(q), lage = fo === 'dabei' ? 1 + (stoer?.schwer || 0) : fo === 'schlaeft' ? 0 : -1, plus = lage - Math.min(tqr.hoechstens, S.tq.pannen) * tqr.leichter;
    const r = await spieleSzenen({ id: 'tagesquest', titel: q.titel, szenen: situationSzenen(stoer ? `${e.text} ${stoer.text}` : e.text, e.wege.map(([t, k, w, ...x]) => [t, k, klemme(w + plus, 1, 10), ...x]), { gut: { zeit: e.min }, schlecht: tqr.panne }) }, 'start', q.icon);
    if (r !== 'gut') {
      S.tq.pannen++; S.tq.ab = S.min + tqr.pauseNachPanne; S.b.ruhe = klemme(S.b.ruhe);
      if (fo === 'dabei') { const k = umDich()[0]; k.k.naehe = Math.min(k.k.naehe, 30); ton('weinen'); sag('Uäääääh!', kindPos(k), 2); } else for (const k of schlaefer().slice(0, 1)) if (!k.imBett) k.bis = 0;
      melde('schlecht', wahl(ruf.unterbrochen), `Etappe ${S.tq.schritt + 1} von ${q.schritte.length}. Nächster Anlauf ab ${uhr(S.tq.ab)}, dann etwas leichter.`, 5000); return;
    }
    herz(3); if (S.tq.schritt + 1 >= q.schritte.length) return tqSieg(q); S.tq.schritt++; S.tq.ab = 0;
  }
  melde('gut', 'Etappe geschafft', `Weiter mit Etappe ${S.tq.schritt + 1} von ${q.schritte.length}${S.min < tqVon(q) ? `, ab ${uhr(tqVon(q))}` : ''}.`);
}
async function tqSieg(q) {
  const S = G.S; S.siege[q.id] = { stufe: G.kapitel.stufe, pannen: S.tq.pannen }; S.tag.tq = q.id; S.tq = tqLeer(); S.fertig.push('tg_' + q.id); S.tag.gut++; S.gesamt.quests++; herz(20); streue('stern', R.p, 12); ton('aufstieg'); vibriere([40, 60, 40, 60, 120]);
  // Zwei Fähigkeiten steigen um genau ein Level. Wer dort schon Legende ist, bekommt eine andere
  const hoch = [...q.belohnung.skills.filter((k) => level(k) < 10), ...ziehe(Object.keys(skills).filter((k) => !q.belohnung.skills.includes(k) && level(k) < 10).map((k) => [k, 1]), 2)].slice(0, 2);
  const chips = wirke(q.belohnung.effekt); for (const k of hoch) { const s = skillStand(k); lerne(k, s.braucht - s.hat); }
  await grosseFeier({ titel: 'Tagesquest geschafft!', icon: q.icon, gross: q.sieg.gross, was: `Neuer Titel: ${q.sieg.titel}`, spruch: q.sieg.spruch, klein: `Neu im Album: „${q.album.titel}“. ${chips.filter(([, g]) => g).map(([t]) => t).join(', ')}. ${hoch.map((k) => `${skillName(k)}: +1 Level`).join(', ')}.`, optionen: [{ text: 'Verbeugen' }] });
}
export async function zeigeTq() {
  const S = G.S, q = tqAktiv(); if (!q || G.halt) return; G.halt++; const n = q.schritte.length, ab = Math.max(tqVon(q), S.tq.ab);
  const i = await dialog({ titel: q.titel, icon: q.icon, text: q.idee, chips: [[`Etappe ${S.tq.schritt + 1} von ${n}`, true], [`bis ${q.frist} Uhr`, false], ...(S.min < ab ? [[`weiter ab ${uhr(ab)}`, false]] : [])], optionen: [{ text: S.tq.zeigen ? 'Pfeil dorthin: an' : 'Pfeil dorthin: aus', zusatz: 'Antippen zum Umschalten' }, { text: 'Weiter im Chaos' }] }); if (i === 0) S.tq.zeigen = S.tq.zeigen ? 0 : 1; G.halt--;
}

// ---- Tee: muss fünf Minuten ziehen. Theoretisch. Texte und Werte in daten/getraenke.js
const teeTyp = () => G.S.ich.trinkt === 'tee', teeZeit = () => Math.max(1, Math.round(G.S.min - G.S.tee));
function teeAngebot(frei) {
  const S = G.S; if (S.tee) return { text: `${tee.trinken} (${teeZeit()} Min.)`, not: 45, tu: () => tu(teeTrinken) };
  return frei('kaffee') ? { text: tee.aufsetzen, not: 30, tu: () => tu(teeAufsetzen) } : { text: tee.aufsetzen, matt: true, not: 2, tu: () => melde('info', 'Der Beutel ruht noch', `Hattest du heute schon. Wieder ab ${uhr(S.sperre.kaffee)}.`) };
}
async function teeAufsetzen() {
  const S = G.S, fo = familienOrt(), dabei = fo === 'dabei', p = tee.ablenkung[fo] ?? tee.ablenkung.sonst; S.tee = S.min; ton('klick');
  if (Math.random() >= p - level('glueck') * 0.015) { vergeht(tee.zieht); return teeTrinken(); }
  const [lockt, war] = wahl(dabei ? tee.mitKind : tee.ohneKind), zeit = Math.round(zwischen(tee.dauer));
  const e = await spieleSzenen({ id: 'tee', titel: 'Der Tee zieht. Fünf Minuten.', szenen: {
    start: { text: `Der Beutel ist im Wasser. Du stellst dich daneben. Nichts kann passieren. ${lockt}`, optionen: [{ text: 'Nur ganz kurz. Der Tee hat ja Zeit', dann: 'weg' }, { text: 'Erst der TEE. Danach die Welt', probe: [dabei ? 'verhandeln' : 'haltung', 5], dann: 'bleibt', sonst: 'weg' }] },
    weg: { text: `${war} Moment. War da nicht was? Der TEE.`, effekt: { zeit, ...(dabei ? { naehe: 18 } : {}) }, ende: 'schlecht' },
    bleibt: { text: 'Du bleibst. Du schaust in die Tasse wie in eine Zukunft. Vier Minuten, fünf. Alle warten. Es ist ein historischer Moment.', effekt: { zeit: tee.zieht }, ende: 'gut' } } }, 'start', 'kaffee');
  if (e === 'gut') await teeTrinken();
}
async function teeTrinken() {
  let t = tee.stufen.find((q) => teeZeit() <= q.bis); const S = G.S, n = teeZeit(), rekord = n > 20 && n > S.teeRekord; S.tee = 0; S.sperre.kaffee = S.min + tee.sperre;
  const deckel = !!t.bitter && Math.random() < thermoChance(level('zubereiten')), kunst = t.perfekt ? kunstwerk() : ''; if (deckel) t = { faktor: tasse.thermoFaktor, text: wahl(tasse.deckel) };
  const mag = !t.bitter || Math.random() < chance(['magen', t.bitter]), f = t.bitter ? (0.35 + level('magen') * 0.06) * (mag ? 1.2 : 0.5) : t.faktor, e = Object.fromEntries(Object.entries(tee.gewinn).map(([k, v]) => [k, v * f * trankFaktor(level('zubereiten'))]));
  if (t.bitter && !mag) { e.schlaf = 14; e.ruhe = -4; } if (rekord) S.teeRekord = n;
  const chips = wirke(e); lerne('zubereiten', t.perfekt ? 2 : 1); if (t.bitter) lerne('magen', mag ? 2 : 1); if (t.perfekt) { herz(5); streue('stern', R.p, 5); }
  await dialog({ titel: `Der ${n}-Minuten-Tee`, icon: 'kaffee', text: `${t.text || (mag ? t.gut : t.schlecht)}${kunst ? ' ' + kunst : ''}${rekord ? ' Persönlicher Rekord!' : ''}`, chips, optionen: [{ text: t.perfekt ? 'Aaaaah' : t.bitter ? 'Runter damit' : 'Immerhin' }] });
}

// ---- Alltagsaufgaben
// wer: Nummer des Kindes. Alles darin ({kind}, kind:-Skills, Minispielfigur) bezieht sich dann auf dieses Kind
const erledige = (a, wer = dabei()[0]?.nr ?? 0) => mitFokus(wer, () => aufgabe(a, kindNr(wer)));
async function aufgabe(a, k) {
  const S = G.S, st = k.stufe, b = k.k, andere = umDich().filter((q) => q.nr !== k.nr), name = mehrere() && a.braucht ? `${a.name}: ${k.name}` : a.name;
  if (a.verbrauch) for (const [v, n] of Object.entries(a.verbrauch)) if (S.inv[v] < n) { await dialog({ titel: v === 'essen' ? 'Der Kühlschrank ist leer' : v === 'windeln' ? 'Keine Windeln mehr' : 'Keine Feuchttücher mehr', text: v === 'essen' ? 'Eine Tube Senf und eine Batterie. Daraus kocht nicht einmal {partner}.' : 'Du greifst in die Packung. Die Packung greift ins Leere. Die Stille danach ist einzigartig.', icon: v === 'essen' ? 'topf' : v === 'windeln' ? 'windel' : 'tuch', optionen: [{ text: 'Auf zum Supermarkt' }] }); return; }
  if (a.id === 'spielplatz' && st >= 5) await erstesMal('spielplatz');
  if (a.schauplatz && S.tag.schau.includes(a.schauplatz) && dabei().length) {
    S.tag.schau = S.tag.schau.filter((x) => x !== a.schauplatz); await schau.starte(a.schauplatz); if (a.braucht) for (const q of dabei()) q.k[a.braucht] = 100; S.tag.taten++; S.gesamt.taten[a.id] = (S.gesamt.taten[a.id] || 0) + 1; if (!G.folge) await nachAktion(a.id, k.nr); return;
  }
  let gericht = null, satt = 95, ok = true; const l = level(a.skill);
  if (a.id === 'kochen' && st >= 5) { const i = await dialog({ titel: 'Was kommt auf den Tisch?', icon: 'topf', optionen: speisekarte.map((g) => ({ text: g.name, zusatz: g.text + (g.probe ? ` (${Math.round(chance(g.probe) * 100)} %)` : '') })) }); gericht = speisekarte[i]; }
  const alt = a.spielAlternative, anders = alt && st >= alt.ab && st <= alt.bis && Math.random() < alt.chance, stoer = a.id === 'schlafen' || a.einkauf && !dabei().length ? null : Bande.stoerung(k.nr), grund = anders ? null : erschwernis(a, st, k.merkmale), hart = stoer ? { schwer: (grund?.schwer || 0) + stoer.schwer, wandert: grund?.wandert, text: stoer.text } : grund, hilfe = a.braucht ? Bande.helfer(k) : null, spiel = anders ? { art: alt.art, ...(stoer && { schwer: stoer.schwer, hinweis: stoer.text }) } : hart ? { ...a.spiel, schwer: (a.spiel.schwer || 0) + hart.schwer, wandert: hart.wandert, hinweis: hart.text } : a.spiel;
  if (a.id === 'schlafen' && abend() && st >= 4) { const z = await minispiel('Zähne putzen', { art: 'zaehne' }, level('verhandeln'), 'verhandeln'); lerne('verhandeln', z ? 2 : 1); lerne('kind:geduld', 1); vergeht(z ? 8 : 18); if (z) herz(regeln.aufgabeGut); else melde('schlecht', 'Zähne: ungefähr geputzt', 'Die vorderen. Statistisch gesehen fallen die eh raus.'); }
  const erzaehlt = a.id === 'schlafen' && abend() && await gutenachtgeschichte(k);
  if (!(l >= 7 && !hart?.wandert && Math.random() < 0.3)) ok = await minispiel(name, spiel, Math.min(10, l + (hilfe ? 1 : 0) + (erzaehlt ? Erzaehlt.regeln.leichter : 0)), a.skill); else melde('info', 'Im Halbschlaf erledigt', `${a.name} auf Level ${l}. Du hast nicht mal hingesehen.`);
  if (a.verbrauch) for (const [v, n] of Object.entries(a.verbrauch)) S.inv[v] -= n;
  S.tag.taten++; S.gesamt.taten[a.id] = (S.gesamt.taten[a.id] || 0) + 1; lerne(a.skill, ok ? 2 : 1);
  if (a.id === 'schlafen') return schlafGelegt(a, k, ok);
  const arm = dabei().length > 0 && !a.einkauf; if (arm && Math.random() < 0.3) lerne('einhand', 1);
  vergeht(a.minuten * (ok ? 1 : 1.5) * (arm ? 1 - level('einhand') * 0.03 : 1) * (hilfe ? 1 - bund.helfer.schneller : 1));
  if (a.einkauf) { for (const v in cfg.vorratEinkauf) S.inv[v] = Math.min(20, S.inv[v] + cfg.vorratEinkauf[v]); }
  let text = wahl(ok ? a.gut : a.schlecht);
  if (gericht) { satt = gericht.satt; if (gericht.probe) { const c = Math.random() < chance(gericht.probe); satt = c ? gericht.satt : gericht.sattSonst; text = c ? gericht.gut : gericht.schlecht; } if (gericht.kxp) for (const k in gericht.kxp) lerne('kind:' + k, gericht.kxp[k]); }
  if (a.braucht && b) b[a.braucht] = klemme(Math.max(b[a.braucht], ok ? satt : Math.min(satt, 58)));
  if (a.nebenbei) for (const x in a.nebenbei) b[x] = klemme(b[x] + a.nebenbei[x]);
  // Ein Aufwasch: Gekocht wird für alle am Tisch, geschaukelt werden auch alle, und ab Einhändigkeit 4 passen zwei in den Arm
  const mit = a.id === 'kochen' ? andere.filter((q) => q.stufe >= 3) : a.id === 'spielplatz' ? andere.filter((q) => q.stufe >= 2) : a.id === 'troesten' && level('einhand') >= 4 ? andere.slice(0, 1) : [];
  for (const q of mit) { const f = a.id === 'troesten' ? 0.5 : 0.9; q.k[a.braucht] = klemme(Math.max(q.k[a.braucht], (ok ? satt : Math.min(satt, 58)) * f)); if (a.id === 'kochen' && S.inv.essen > 0) S.inv.essen--; }
  if (ok) { herz(regeln.aufgabeGut); streue('herz', kindPos(), 3); }
  if (hilfe) text += ' ' + fuelle(Bande.halfMit(hilfe, k)); G.paar = null; if (mit.length) text += ` ${namen(mit)}: auch versorgt.`;
  melde(ok ? 'gut' : 'schlecht', name, text, 0, a.skill); await nachAktion(a.id, k.nr);
  if (ok && ['wickeln', 'fuettern'].includes(a.id) && kinder().some((q) => q.kita === 'dort')) await Bande.verleihe('front', kinder().find((q) => q.kita === 'dort'), k);
}
const abend = () => G.S.min >= cfg.bettzeitAb;
const festOffen = () => G.S.quest || G.kapitel.quests.some((q) => G.S.quests.some((x) => x.id === q.id && alleQuests.get(x.id).ausloeser === 'zeit'));
// Ab und zu will das Kind vor dem Einschlafen eine neue Geschichte. Gelingt sie, wird es müder und das Rausschleichen leichter
async function gutenachtgeschichte(k) {
  const S = G.S, r = Erzaehlt.regeln, t = Erzaehlt.abend; if (k.stufe < r.abStufe || S.tag.geschichte || Math.random() >= r.chance) return false; S.tag.geschichte = 1;
  if (await dialog({ titel: t.titel, text: t.text, icon: 'buch', optionen: [{ text: t.ja, zusatz: `${t.jaZusatz}. ${skillName('erzaehlen')} Level ${level('erzaehlen')}` }, { text: t.nein, zusatz: t.neinZusatz }] })) return false;
  const ok = await minispiel('Und dann?', { art: 'unddann' }, level('erzaehlen'), 'erzaehlen'); lerne('erzaehlen', ok ? 3 : 1); vergeht(r.minuten[ok ? 0 : 1]); if (ok) { k.k.muede = klemme(k.k.muede - r.muede); k.k.naehe = klemme(k.k.naehe + 12); herz(regeln.aufgabeGut); }
  await dialog({ titel: ok ? 'z z z' : 'Hellwach', text: wahl(ok ? t.gut : t.schlecht), icon: ok ? 'mond' : 'ausruf' }); return ok;
}
async function schlafGelegt(a, k, ok) {
  const S = G.S; if (!ok) { vergeht(25); melde('schlecht', 'Fehlstart', wahl(a.schlecht), 0, a.skill); wirkeStill('ruhe', -4); return; }
  vergeht(a.minuten); herz(regeln.aufgabeGut + 2); melde('gut', mehrere() ? `${k.name} schläft` : 'Es schläft', wahl(a.gut), 0, a.skill);
  if (abend()) { vergeht(preis('kette')); insBett(k); if (alleImBett()) await alleSchlafen(); } else { k.ort = 'schlaeft'; k.bis = S.min + klemme(125 - k.stufe * 9, 30, 120) + Math.random() * 30; }
}
// Das letzte Kind liegt. Jetzt beginnt der Abend
async function alleSchlafen() {
  const S = G.S, l = kinder(), satt = l.every((q) => q.k.naehe >= 50); S.tag.bettUm ||= Math.round(S.min); musik('nacht'); for (const q of l) if (q.nr) Object.assign(q.k, { hunger: 90, windel: 90, muede: 100, naehe: Math.max(q.k.naehe, 80) });
  if (mehrere()) { if (S.min <= 20.5 * 60) await Bande.verleihe('nacht'); if (satt) await Bande.verleihe('gerecht'); }
}
// Mutig: alle zugleich. Spart viel Zeit, kann aber in Gekicher enden
const kicherChance = () => klemme(0.12 + preis('bett') + level('bande:harmonie') * bund.kichern.harmonie + (level('bande:unfug') - 1) * bund.kichern.unfug, 0, bund.kichern.max);
const alleInsBett = (l) => tu(async () => {
  const S = G.S, a = alltag.find((x) => x.id === 'schlafen'), lvl = level('einschlafen'); G.paar = [l[0].nr, l.at(-1).nr]; S.tag.taten++;
  const ok = await minispiel(`Ins Bett: ${namen(l)}`, { art: 'schleichen', schwer: 2, hinweis: `${l.length} Kinder, ${l.length * 2} Ohren.` }, lvl, a.skill); lerne(a.skill, ok ? 3 : 1); vergeht(ok ? 30 : 40);
  if (!ok) { wirkeStill('ruhe', -6); melde('schlecht', 'Fehlstart, mehrfach', wahl(a.schlecht), 0, a.skill); return; }
  if (Math.random() < kicherChance()) { const k = l.at(-1); insBett(k); vergeht(15); wirkeStill('ruhe', -4); lerne('bande:harmonie', 1); herz(4); await dialog({ titel: 'Kicher', text: wahl(kichern), icon: 'mond', optionen: [{ text: `${k.name} schläft. Der Rest nicht` }] }); return; }
  for (const k of l) insBett(k); herz(regeln.aufgabeGut + 5); melde('gut', 'ALLE schlafen', 'Gleichzeitig. Du stehst im Flur und hältst die Türklinke, als wäre sie aus Glas.', 5000, a.skill); await alleSchlafen();
});
// Kita und Schule: Was zusammen hingehört, geht zusammen
const bringbar = (art) => dabei().filter((q) => q.einrichtung === art && q.kita === 'zu'), abholbar = (art) => kinder().filter((q) => q.einrichtung === art && q.kita === 'dort');
const bringen = (art) => tu(async () => {
  const S = G.S, l = bringbar(art); brichSpielAb(); if (art === 'kita') { if (S.tag.schau.includes('garderobe') && Math.random() < 0.5) await mitFokus(l[0].nr, () => schau.starte('garderobe')); S.tag.schau = S.tag.schau.filter((x) => x !== 'garderobe'); }
  if (art === 'kita') await mitFokus(l[0].nr, () => erstesMal('kita'));
  for (const q of l) { q.ort = 'kita'; q.kita = 'dort'; } vergeht(12 + (l.length - 1) * 6); herz(2); melde('info', l.length > 1 ? `Abgegeben: ${namen(l)}` : 'Abgegeben', art === 'schule' ? 'Ranzen auf, Kuss verweigert, Kuss heimlich doch. Dann sind sie weg, in einem Strom aus Ranzen.' : wahl(sprueche.kitaGebracht).replaceAll('{kind}', l[0].name));
  if (art === 'kita') for (const q of l) await nachAktion('kita', q.nr); const alle = kinder().filter((q) => q.ort === 'kita' && q.kita === 'dort'); if (alle.length > 1) await Bande.verleihe('abgabe');
});
function holeKind(q, spaet) { q.kita = 'fertig'; q.ort = 'dabei'; zuDir(q); Object.assign(q.k, { hunger: 48, windel: 55, muede: 52, naehe: spaet ? 28 : 45, luft: 60 }); }
const abholen = (art) => tu(async () => {
  const S = G.S, l = abholbar(art), z = zeiten(art), spaet = S.min > z.abholenBis, warten = dabei(); if (art === 'kita' && S.tag.schau.includes('garderobe')) { S.tag.schau = S.tag.schau.filter((x) => x !== 'garderobe'); l[0].ort = 'dabei'; await mitFokus(l[0].nr, () => schau.starte('garderobe')); }
  for (const q of l) holeKind(q, spaet); vergeht((l.length - 1) * 6); if (!spaet) { herz(8); streue('herz', R.p, 8); sag('„{w:MAMA|PAPA}!“', koerper(l[0].nr), 2.6, 'herz'); } else wirkeStill('ruhe', -5);
  const da = [...warten, ...l], geschwister = mehrere() && da.length > 1 && !spaet; if (geschwister) { G.paar = [da[0].nr, da.at(-1).nr].sort(); for (const q of da) q.k.naehe = klemme(q.k.naehe + 6); }
  melde(spaet ? 'schlecht' : 'gut', spaet ? 'Zu spät' : 'Abgeholt', geschwister && Math.random() < 0.6 ? wahl(wiedersehen) : wahl(spaet ? sprueche.kitaZuSpaet : sprueche.kitaGeholt).replaceAll('{kind}', l[0].name)); G.paar = null;
});
const ausflug = () => tu(async () => {
  const S = G.S, st = G.kapitel.stufe, l = ausfluege.filter((a) => a.ab <= st && ausflugFrei(a) && (!a.sonder || badMoeglich()) && !(a.sommer && Sonder.schneit())), o = l.map((a) => { const schon = S.sperre['a_' + a.name.length]; return { text: a.name, zusatz: schon ? 'Heute schon gemacht' : '', aus: schon }; });
  const i = await dialog({ titel: 'Das Familienauto', text: 'Unter den Sitzen lagern genug Brezelreste für eine Kleinfamilie. Wohin?', icon: 'auto', optionen: [...o, { text: 'Doch zu Hause bleiben' }] }); if (i >= l.length) return; await fahreZu(l[i]);
});
async function fahreZu(a) {
  const S = G.S; brichSpielAb(); if (a.sonder) S.sperre.badda = 9999; S.sperre['a_' + a.name.length] = 1;
  if (a.anfahrt && (await schau.starte(a.anfahrt)) !== 'gut') melde('info', 'Trotzdem angekommen', 'Alle leben. Einer riecht nach Reiswaffel.');
  const e = await schau.starte(a.schauplatz); if (a.schlaf && e === 'gut') { for (const q of dabei()) { q.ort = 'schlaeft'; q.bis = S.min + 70 + Math.random() * 25; } melde('gut', mehrere() ? 'Sie schlafen!' : 'Es schläft!', 'Du trägst es hoch wie ein rohes Ei mit Meinung.'); G.teleport('haustuer'); R.p.y -= 48; R.drin = true; } else { for (const q of dabei()) { q.k.luft = 100; q.k.naehe = klemme(q.k.naehe + 30); } herz(8); }
}

// ---- Was der gelbe Knopf gerade kann
function angebote() {
  const S = G.S, K = G.kapitel, st = K.stufe, P = R.p, o = G.karte.orte, l = [], da = dabei().length > 0, um = umDich(), frei = (k) => (S.sperre[k] || 0) <= S.min, bei = (n, r) => o[n] && nah(P, o[n], r);
  if (R.pause) return [{ text: 'Aufhören', tu: () => { R.pause = null; $('balken').hidden = true; } }];
  for (const n of S.alarm.wer) if (S.alarm.art === 'nacht' ? bei('kinderbett', 30) : true) l.push({ text: `${kindNr(n).name} beruhigen`, zusatz: !mehrere() ? 'Wut. Große Wut' : S.alarm.wer.length < kinder().length ? `Sonst steckt es an, gegen ${uhr(S.alarm.um)}` : 'Jetzt sind es alle', not: 140, tu: () => tu(() => Bande.beruhige(n)) });
  const z = questZiel(); if (z && bei(z.gehe, 24)) return [{ text: 'Quest!', icon: 'ausruf', tu: () => tu(ankunft) }];
  { const q = tqAktiv(); if (q && nah(P, tqOrt(q), 24)) { const von = tqVon(q); l.push(S.min < Math.max(von, S.tq.ab) ? { text: q.titel, matt: true, not: 1, tu: () => melde('info', q.titel, S.min < von ? `Geht erst ab ${uhr(von)}.` : `Kurz durchatmen. Nächster Anlauf ab ${uhr(S.tq.ab)}.`) } : { text: `Tagesquest: ${q.titel}`, not: 58, tu: () => tu(tqSchritt) }); } }
  for (const a of alltag) {
    const drin = a.ab <= st && a.bis >= st, ueberall = a.ort === 'ueberall'; if (!ueberall && !a.ort.some((n) => bei(n))) continue;
    if (a.einkauf) { if (drin && !schlaefer().length || partnerDa()) l.push({ text: a.name, not: Math.min(...Object.values(S.inv)) < 3 ? 60 : 10, tu: () => tu(() => erledige(a)) }); continue; }
    const passt = dabei().filter((q) => !q.betreut && !q.alarm && a.ab <= q.stufe && a.bis >= q.stufe), n = (q) => mehrere() ? `${a.name}: ${q.name}` : a.name; if (!passt.length) continue;
    if (a.id === 'schlafen') {
      const nachts = abend(), m = passt.filter((q) => q.k.muede < 62); if (nachts && festOffen()) { l.push({ text: 'Noch nicht', matt: true, not: 5, tu: () => melde('info', 'Heute passiert noch was', '{kind} spürt das und schläft vorher garantiert nicht.') }); continue; }
      for (const q of nachts ? passt : m) l.push({ text: mehrere() ? `${nachts ? 'Ins Bett' : 'Schlafen legen'}: ${q.name}` : nachts ? 'Ins Bett bringen' : 'Schlafen legen', not: nachts ? 99 - q.stufe / 10 : 100 - q.k.muede, tu: () => tu(() => erledige(a, q.nr)) });
      if (nachts && passt.length > 1) l.push({ text: 'Alle auf einmal ins Bett', zusatz: `Spart viel Zeit. Kichergefahr: ${Math.round(kicherChance() * 100)} %`, not: 97, tu: () => alleInsBett(passt) });
      if (!nachts && !m.length) l.push({ text: 'Nicht müde', matt: true, not: 0, tu: () => melde('info', 'Nicht müde', `${namen(passt)} ${passt.length > 1 ? 'sind' : 'ist'} wacher als du. Das ist keine Kunst.`) }); continue;
    }
    const braucht = passt.filter((q) => q.k[a.braucht] < (ueberall ? 60 : 80)).sort((x, y) => x.k[a.braucht] - y.k[a.braucht]), viele = ['kochen', 'spielplatz'].includes(a.id) && braucht.length > 1;
    if (viele) l.push({ text: `${a.name}: für alle`, zusatz: namen(braucht), not: 100 - braucht[0].k[a.braucht], tu: () => tu(() => erledige(a, braucht[0].nr)) });
    else for (const q of braucht) l.push({ text: n(q), not: 100 - q.k[a.braucht] - (ueberall ? 12 : 0), tu: () => tu(() => erledige(a, q.nr)) });
    if (!braucht.length && !ueberall) l.push({ text: a.name, matt: true, not: 0, tu: () => melde('info', a.name, 'Gerade nicht nötig. Genieß es. Es dauert keine zwei Stunden.') });
  }
  for (const art of ['kita', 'schule']) if (bei(art, 26)) {
    const hin = bringbar(art), ab = abholbar(art), z = zeiten(art), wer = (q) => mehrere() ? `: ${namen(q)}` : ''; if (hin.length && S.min >= z.bringenAb) l.push({ text: 'Abgeben' + wer(hin), not: 90, tu: () => bringen(art) }); if (hin.length && S.min < z.bringenAb) l.push({ text: 'Noch zu', matt: true, not: 1, tu: () => melde('info', 'Noch zu', `Ab ${uhr(z.bringenAb)} Uhr. Du bist zu früh. Das glaubt dir niemand.`) });
    if (ab.length && (S.min >= z.abholenAb || S.tag.anruf)) l.push({ text: 'Abholen' + wer(ab), not: 95, tu: () => abholen(art) });
  }
  if (mehrere() && (bei('teppich') || !R.drin && bei('spielplatz')) && dabei().length) l.push({ text: 'Geschwisterzeit', zusatz: 'Fördern, teilen, Regeln aufstellen', not: 36, tu: () => tu(Bande.geschwisterzeit) });
  if (arbeitOffen() && S.min >= job.beginnAb && !kinder().some((q) => q.kita === 'zu' && q.einrichtung) && bei(S.arbeit === 'heim' ? 'schreibtisch' : 'buero', 26)) l.push({ text: 'Arbeiten', not: 88, tu: arbeiten });
  if (bei('kinderbett')) for (const q of schlaefer()) if (!q.imBett) l.push({ text: mehrere() ? `Wecken: ${q.name}` : 'Wecken', not: 6, tu: () => { q.bis = 0; q.k.muede = Math.max(q.k.muede, 55); wirkeStill('ruhe', -3); } });
  if (R.gast && nah(P, R.gast, 24)) l.push({ text: hausgast().name, not: 33, tu: () => tu(Gast.menue) });
  if (R.partner.da && nah(P, R.partner, 24)) l.push({ text: S.partner.name, not: 34, tu: partnerMenue });
  for (const p of pausen) if (p.ort !== 'partner' && bei(p.ort) && p.id === 'kaffee' && teeTyp()) l.push(teeAngebot(frei)); else if (p.ort !== 'partner' && bei(p.ort)) { const geht = !(p.ohneKind && um.length); l.push({ text: p.name, matt: !geht || !frei(p.id), not: geht && frei(p.id) ? 30 : 2, tu: () => !geht ? melde('info', p.name, `Mit ${namen(um)} im Schlepptau? Süße Idee.`) : !frei(p.id) ? melde('info', p.name, `Hattest du heute schon. Wieder ab ${uhr(S.sperre[p.id])}.`) : pauseStart(p) }); }
  for (const k of kniffe) if (bei(k.ort) && kniffDa(k, st)) l.push({ text: k.name, zusatz: `${skillName(k.skill)} Level ${level(k.skill)}, ${k.minuten} Minuten`, not: 16, tu: () => kniff(k) });
  for (const t of Freunde.aktionen()) if (bei(t.ort) && Freunde.darf(t)) l.push({ text: t.name, zusatz: t.haken || (t.minuten ? `${t.minuten} Minuten` : 'Schauplatz: Hier wird es ernst'), not: t.haken ? 20 : 31, tu: () => tu(async () => { R.weg = null; if (t.schauplatz) { S.sperre['m_' + t.id] = S.min + t.sperre; await schau.starte(t.schauplatz); return; } if (await Freunde.triff(t) === 'gut') streue(t.icon, R.p, 6); }) });
  if (bei('sofa') && mehrere() && !partnerDa() && da && S.kap >= S.team.notruf) l.push({ text: 'Notruf an {partner}', zusatz: `„Kannst du früher kommen?“ ${Math.round(Team.notrufChance() * 100)} %`, not: 27, tu: () => tu(Team.notruf) });
  if (bei('sofa')) { l.push({ text: 'Freunde anrufen', zusatz: 'Oder Besuch einladen', not: 26, tu: () => tu(Freunde.telefonMenue) }); if (S.unordnung >= unordnung.sichtbarAb) l.push({ text: 'Aufräumen', zusatz: 'Spielzeug bis zur Decke', not: 42, tu: () => tu(Freunde.aufraeumen) }); }
  if (bei('elternbett') && !S.alarm.art && (alleImBett() || S.min > 21.5 * 60) && !S.quest) l.push({ text: 'Schlafen gehen', not: 50, tu: () => tagesende(false) });
  if (bei('rad') && !S.rad) l.push({ text: 'Lastenrad', not: 28, tu: () => { S.rad = true; ton('klick'); melde('info', 'Lastenrad', 'Schneller als das Auto. Und niemand sagt „Sind wir da?“, weil der Fahrtwind es verschluckt.', 2600); } });
  if (bei('auto') && da && st >= 2) l.push({ text: 'Ausflug', not: 27, tu: ausflug });
  return l.sort((a, b) => b.not - a.not);
}
function druecke() {
  if (performance.now() < sperreKlick || G.halt) return; sperreKlick = performance.now() + 220; ton('klick');
  if (G.schau) { schau.aktion()?.tu(); return; }
  const l = angebote(); if (!l.length) return; const echt = l.filter((a) => !a.matt); if (echt.length < 2) return (echt[0] || l[0]).tu();
  const top = echt.slice(0, mehrere() ? 8 : 6); G.halt++; dialog({ titel: 'Was zuerst?', icon: 'frage', optionen: [...top.map((a) => ({ text: a.text, zusatz: a.zusatz })), { text: 'Nichts davon' }] }).then((i) => { G.halt--; top[i]?.tu(); });
}
function knopf() {
  const k = $('aktion'), a = G.halt ? null : G.schau ? schau.aktion() : (() => { const l = angebote(), e = l.filter((q) => !q.matt); return e.length > 1 ? { text: e[0].not > 55 ? `${e[0].text} …` : 'Auswahl …' } : e[0] || l[0]; })();
  k.hidden = !a; if (!a) return; const t = fuelle(a.text); if (k._t !== t) { k._t = t; k.firstElementChild.textContent = t; } k.classList.toggle('matt', !!(a.matt || a.aus));
}
function hinweise() { // wohin als Nächstes: Pfeil, Text und kleine Bilder über den Stationen
  const S = G.S, K = G.kapitel, o = G.karte.orte, st = K.stufe; R.hinweise = []; R.ziel = null; if (R.pause) return; const warte1 = S.spiel.id && !umDich().length;
  const setz = (ort, icon, text) => { const p = o[ort]; if (p) R.ziel ||= { x: p.x, y: p.y, ort, icon, text }; }, stat = (b, wer) => alltag.find((a) => a.braucht === b && a.ort !== 'ueberall' && a.ab <= kindNr(wer).stufe && a.bis >= kindNr(wer).stufe);
  const not = umDich().flatMap((q) => Object.keys(q.k).filter((b) => q.daten.bedarf[b]).map((b) => [b, q.k[b], q.nr])).sort((a, b) => a[1] - b[1]);
  for (const [b, v, w] of not) if (v < 50) { const a = stat(b, w); if (a && R.hinweise.length < 4 && !R.hinweise.some(([q]) => q === a.ort[0])) R.hinweise.push([a.ort[0], KINDBEDARF[b][1]]); }
  if (Sonder.schneit()) for (const t of Freunde.aktionen()) if (!t.haken && R.hinweise.length < 5 && Freunde.darf(t) && !R.hinweise.some(([q]) => q === t.ort)) R.hinweise.push([t.ort, t.icon]);
  const zeig = ([b, v, w]) => { const n = kindNr(w).name; if (b === 'naehe') { R.ziel ||= { x: R.p.x, y: R.p.y - 14, icon: 'herz', text: `${n} braucht dich: Trösten` }; return; } const a = stat(b, w); if (!a) return; if (a.verbrauch && Object.entries(a.verbrauch).some(([q, m]) => S.inv[q] < m)) return setz('supermarkt', 'moehre', 'Vorräte alle: Supermarkt'); setz(a.ort[0], KINDBEDARF[b][1], `${n}: ${a.name}`); };
  if (S.alarm.art) { const k = kindNr(S.alarm.wer[0]), wo = S.alarm.art === 'nacht' ? o.kinderbett : kindPos(k); R.ziel = { x: wo.x, y: wo.y, icon: 'alarm', text: `${namen(S.alarm.wer.map(kindNr))} beruhigen${mehrere() && S.alarm.wer.length < kinder().length ? `, bis ${uhr(S.alarm.um)}` : ''}` }; }
  const q = questZiel(); if (q) setz(q.gehe, 'ausruf', fuelle(q.hinweis));
  if (!R.ziel && not[0]?.[1] < 14) zeig(not[0]);
  const heute = tqAktiv(); if (!R.ziel && heute && S.tq.zeigen && S.min >= Math.max(tqVon(heute), S.tq.ab) && (!not[0] || not[0][1] >= 25)) { const p = tqOrt(heute); R.ziel = { x: p.x, y: p.y, icon: 'stern', text: '', still: true }; }
  if (!R.ziel && S.tag.besuch.id && !R.drin && S.tag.besuch.um - S.min < 45) setz('haustuer', 'reden', `Besuch gegen ${uhr(S.tag.besuch.um)}: nach Hause`);
  if (!R.ziel && S.tee && (!umDich().length || not[0]?.[1] >= 25)) setz('kaffeemaschine', 'kaffee', `Dein Tee zieht seit ${teeZeit()} Minuten`);
  for (const art of ['kita', 'schule']) if (!R.ziel) { const hin = bringbar(art), ab = abholbar(art), z = zeiten(art), n = EINRICHTUNG[art], wo = o[art] ? art : 'kita'; if (hin.length && S.min > z.bringenAb - 15) setz(wo, art, `${mehrere() ? namen(hin) + ' zur' : 'Zur'} ${n}, bis ${uhr(z.bringenBis)}`); else if (ab.length && (S.min > z.abholenAb - 20 || S.tag.anruf)) setz(wo, art, S.tag.anruf && S.min < z.abholenAb ? `${namen(ab)} sofort abholen!` : `${namen(ab)} abholen, bis ${uhr(z.abholenBis)}`); }
  if (!R.ziel && arbeitOffen() && S.min > job.beginnAb - 20 && !kinder().some((q) => q.kita === 'zu' && q.einrichtung)) setz(S.arbeit === 'heim' ? 'schreibtisch' : 'buero', 'laptop', `${S.arbeit === 'heim' ? 'Homeoffice: Schreibtisch' : 'Ins Büro'}, bis ${uhr(job.schlussStart)}`);
  if (!R.ziel && S.min > cfg.bettzeitAb && umDich().length && !festOffen()) setz('kinderbett', 'mond', `${namen(umDich())} ins Bett bringen`);
  if (!R.ziel && not[0]?.[1] < 48) zeig(not[0]);
  if (!R.ziel && Math.min(...Object.values(S.inv)) < 2 && S.min < 19 * 60 && !schlaefer().length) setz('supermarkt', 'moehre', 'Vorräte knapp: Supermarkt');
  if (!R.ziel && R.drin && S.unordnung >= unordnung.sichtbarAb) setz('sofa', 'besen', 'Aufräumen. Oder drübersteigen');
  if (!R.ziel && alleImBett() && S.min > 21 * 60) setz('elternbett', 'bett', 'Feierabend. Schlaf, solange es geht');
  if (!R.ziel && warte1) { const q = Math.round(S.spiel.bis - S.min); if (q > 0 && R.drin) { const [b] = Object.entries(S.b).sort((a, c) => a[1] - c[1])[0], p = pausen.find((p) => p.gewinn[b] > 8 && ['sofa', 'kaffeemaschine', 'badewanne', 'schreibtisch'].includes(p.ort) && (S.sperre[p.id] || 0) <= S.min); return setz(p?.ort || 'sofa', 'stern', `Sie spielen! Noch etwa ${q} Minuten für dich`); } }
  if (!R.ziel && !umDich().length) { const [b] = Object.entries(S.b).sort((a, c) => a[1] - c[1])[0]; if (b === 'freunde' && (S.sperre.telefon || 0) <= S.min && S.min > 8 * 60 && S.min < 22 * 60) return setz('sofa', 'telefon', 'Endlich du: Freunde anrufen'); const p = pausen.find((p) => p.gewinn[b] > 8 && (S.sperre[p.id] || 0) <= S.min && (p.ort !== 'partner' || partnerDa()) && ((!schlaefer().length || partnerDa()) && !dabei().length || !['cafe', 'teich'].includes(p.ort))); if (p) { if (p.ort === 'partner') R.ziel = { x: R.partner.x, y: R.partner.y, icon: 'paar', text: `Zeit für euch: ${S.partner.name}` }; else setz(p.ort, BEDARF[b][1], `Endlich du: ${p.id === 'kaffee' && teeTyp() ? 'Tee' : p.name}`); } }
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
  return [[t.schrei < 0.8, 'Wenig Geschrei'], [t.bettUm && t.bettUm <= 20.75 * 60, S.babys.length ? 'Alle Kinder vor 20:45 Uhr im Bett' : 'Kind vor 20:45 Uhr im Bett'], [t.gut > 0, 'Eine Quest gemeistert'], [!t.kollaps, 'Kein eigener Zusammenbruch'], [mittel >= 45, 'An dich selbst gedacht']];
}
// Wer liegt heute schon im Elternbett? Nach einem nächtlichen Alarm sicher, sonst ab und zu. flags.querbett = letzter Tag, an dem es so war
export function querWer(S = G.S, z = Math.random) {
  const r = Quer.regeln, l = kinder().filter((q) => q.stufe >= r.abStufe); if (S.alarm.art === 'nacht') return l.filter((q) => q.alarm).map((q) => q.nr);
  const da = l.filter((q) => q.imBett), zuletzt = S.flags.querbett; if (!da.length || S.alarm.art || zuletzt !== undefined && Math.abs(S.kap - zuletzt) < r.abstand || z() >= (zuletzt === undefined ? r.erstes : r.sonst)) return [];
  const erst = Math.floor(z() * da.length); return da.filter((_, i) => i === erst || z() < r.mit).map((q) => q.nr);
}
async function querImBett(wer) {
  const S = G.S, t = Quer.texte, w = Quer.wirkung, l = wer.map(kindNr), setz = (s) => wahl(s).replaceAll('WER', namen(l)).replaceAll('LIEGT', l.length > 1 ? 'liegen' : 'liegt'); S.flags.querbett = S.kap;
  const i = await dialog({ titel: t.titel, text: setz(t.anfang), icon: 'bett', optionen: [{ text: t.sortieren, zusatz: t.sortierenZusatz }, { text: t.sofa, zusatz: t.sofaZusatz }] }); let art = 'sofa';
  if (!i) { const o = { art: 'querbett', kinder: wer, schwer: l.length - 1, hinweis: l.length > 1 ? `${l.length} Kinder, ein Bett.` : '' }; art = await minispiel(t.spiel, o, level('logistik'), 'logistik') ? 'gut' : o.aufgegeben ? 'sofa' : 'schlecht'; lerne('logistik', art === 'gut' ? 3 : 1); }
  for (const [b, v] of Object.entries(w[art])) wirkeStill(b, v); if (art === 'gut') { herz(6); S.gesamt.taten.querbett = (S.gesamt.taten.querbett || 0) + 1; } if (art === 'schlecht') vergeht(w.minuten);
  await dialog({ titel: art === 'gut' ? 'Alle drin' : art === 'sofa' ? 'Das Sofa' : 'Wach', text: setz(art === 'gut' ? t.gut : art === 'sofa' ? t.sofaText : t.schlecht), icon: art === 'gut' ? 'herz' : art === 'sofa' ? 'mond' : 'alarm', chips: Object.entries(w[art]).map(([b, v]) => [`${BEDARF[b][0]} ${v > 0 ? '+' : '−'}${Math.abs(v)}`, v > 0]), optionen: [{ text: 'Gute Nacht' }] });
}
function tagesende(erzwungen) {
  return tu(async () => {
    const S = G.S, K = G.kapitel; R.pause = null; $('balken').hidden = true; if (S.quest) { S.quest = null; melde('schlecht', 'Quest vertagt', 'Morgen ist auch noch ein Tag. Leider.'); }
    if (S.nachspiel.id) await nachspiel();
    if (Gast.gastDa()) await Gast.verabschiedet(false);
    const quer = querWer();
    if (S.alarm.art === 'nacht') { wirkeStill('schlaf', -8 * S.alarm.wer.length); melde('schlecht', 'Besetztes Bett', `${namen(S.alarm.wer.map(kindNr))} ${S.alarm.wer.length > 1 ? 'liegen' : 'liegt'} jetzt bei euch. Quer.`, 6000); } S.alarm = alarmLeer(); S.spiel = spielLeer(); if (quer.length) await querImBett(quer);
    const l = sterne(), n = l.filter(([ok]) => ok).length; S.gesamt.sterne += n; S.gesamt.herz = (S.gesamt.herz || 0) + (S.tag.herz || 0);
    if (S.b.paar >= cfg.zweites.partnerschaft) S.paarAbende++; else S.paarAbende = 0;
    const heute = momente.find((m) => m.id === S.album.at(-1)), warHerz = S.tag.herz && heute, tat = tqGeschafft().find((q) => q.id === S.tag.tq);
    await blende(erzwungen ? '23:00 Uhr' : 'Feierabend', erzwungen ? 'Die Augen fallen zu. Ohne Rückfrage.' : 'Du liegst. Du liegst tatsächlich.', 2000);
    await dialog({ titel: `${K.titel}: geschafft`, text: sprueche.tagesurteil[n], icon: 'mond', inhalt: el('div', { class: 'bilanz' }, el('div', { class: 'sterne', role: 'img', 'aria-label': `${n} von 5 Sternen` }, l.map((_, i) => { const e = iconEl('stern', 40); if (i >= n) e.classList.add('leer'); return e; })), l.map(([ok, t]) => el('div', { class: ok ? '' : 'nein' }, iconEl(ok ? 'stern' : 'ausruf', 22), el('span', {}, t))), tat ? el('p', { class: 'schoen tat' }, fuelle(`Heute Geschichte geschrieben: ${tat.album.titel}.`)) : null, el('p', { class: 'schoen' }, fuelle(warHerz ? `Das Schönste heute: ${heute.titel}` : wahl(['Das Schönste heute: der warme Kopf an deiner Schulter.', 'Das Schönste heute: wie {kind} gelacht hat, wegen gar nichts.', 'Das Schönste heute: diese kleine Hand in deiner.', 'Das Schönste heute: „Noch mal!“, und du hast es noch mal gemacht.'])))), optionen: [{ text: 'Noch einmal ins Kinderzimmer gucken' }] });
    const letzter = S.kap >= S.plan.length - 1, mehr = letzter ? spaetereTage() : []; if (!letzter) await rueckblick(K.titel);
    const stunden = Math.max(0, 23 * 60 - S.min) / 60;
    for (const [b, v] of Object.entries({ schlaf: 30 + stunden * 9, ruhe: 18, ich: 10, paar: 8, freunde: 5 })) wirkeStill(b, v); if (mehrere()) { Team.nacht(); wirkeStill('schlaf', -preis('rat') - bund.nachts * S.babys.filter((_, i) => kindNr(i + 1).monat < 4).length); }
    if (schulkind(S) >= 0 && S.babys[schulkind(S)].fertig.includes('g_schule')) await Bande.verleihe('schule2', kindNr(schulkind(S)), kindNr(schulkind(S) + 1));
    if (letzter) { if (await finale(mehr) !== 'weiter') { R.fertig = true; return; } S.plan.push(...mehr); await rueckblick(K.titel); }
    const nk = wahl(kinder()), q = [...alleQuests.values()].filter((q) => q.ausloeser === 'nacht' && q.ab <= nk.stufe && q.bis >= nk.stufe && !S.fertig.includes(q.id)); if (q.length && Math.random() < 0.8) { nk.ort = 'dabei'; await starteQuest(wahl(q).id, 'start', nk.nr); S.tag.gut = 0; }
    S.kap++; S.x = S.y = 0; await tagAnfang(false);
  });
}
// mehr: Tage, die für die jüngeren Kinder noch kommen. Liefert 'weiter', wenn es damit weitergeht
async function finale(mehr = []) {
  const S = G.S, spaet = G.kapitel.spaeter, alleNamen = namen(kinder()), t = S.gesamt.taten, urteil = S.album.length >= 9 ? 'Die Tage waren absurd. Die Jahre waren wunderbar. Du würdest es sofort noch mal machen. Nach einem Nickerchen.' : S.gesamt.sterne >= 45 ? 'Du hattest es im Griff. Jedenfalls sah es von außen so aus, und innen war es warm.' : 'Du hast improvisiert, geflucht, gesungen und keinen einzigen Tag aufgehört, da zu sein. Genau das war der Job.';
  await blende(spaet ? 'Alle groß' : 'Sechs Jahre', spaet ? 'Und alle kennen nur ein Wort dafür: Zuhause.' : 'Und dieses Kind kennt nur ein Wort dafür: Zuhause.', 3600, 'warm');
  await film({ id: 'ende', szenen: [{ dauer: 5, buehne: 'strasse', text: '„Bis zum Mond?“ „Und dann links.“', akteure: [{ wer: 'ich', von: 10, nach: 56 }, { wer: 'kind', von: 18, nach: 64, huepft: true }, { wer: 'partner', von: 26, nach: 72 }], dinge: [{ icon: 'herz', x: 40, y: 55, fliegt: true }, { icon: 'herz', x: 62, y: 65, fliegt: true }] }] });
  await rueckblick('Von der Geburt bis zur Schule', true);
  const z = (a, b) => el('tr', {}, el('td', {}, a), el('td', {}, String(b)));
  const zeugnis = () => dialog({ titel: 'Zeugnis für {ich}', text: urteil, icon: 'schere', inhalt: el('table', { class: 'zeugnis' }, el('tbody', {}, z('Gewickelt', t.wickeln || 0), z('Gekocht', (t.kochen || 0) + (t.fuettern || 0)), z('Getröstet', t.troesten || 0), t.querbett ? z('Das eigene Bett zurückerobert', t.querbett) : null, z('Quests', S.gesamt.quests), S.absurd.length ? z('Absurde Situationen', S.absurd.length) : null, z('Spontane Ausnahmezustände', S.fertig.filter((q) => q.startsWith('s_')).length), z('Ausflüge ins Chaos', S.gesamt.schau), z('Nächte im Knast', S.gesamt.knast), z('Sterne', `${S.gesamt.sterne} von ${S.plan.length * 5}`), z('Herzmomente', S.album.length), S.gesamt.schnee ? z('Schneetage', S.gesamt.schnee) : null, S.gesamt.besuch ? z('Besuch überstanden', S.gesamt.besuch) : null, S.gast.stand === 2 ? z('Einen ganzen Tag ausgehalten', hausgast().name) : null, ...tagesquests.filter((q) => S.fertig.includes('tg_' + q.id)).map((q) => z('Titel', q.sieg.titel)), Object.keys(S.ueber).length ? z(`Überraschungen von ${S.partner.name}`, Object.values(S.ueber).reduce((a, b) => a + b, 0)) : null, S.teeRekord ? z('Am längsten gezogener Tee', `${S.teeRekord} Minuten`) : null, S.orden.length ? z('Familienorden', S.orden.length) : null, S.gesamt.spiele ? z('Zusammen gespielt', S.gesamt.spiele) : null, S.gesamt.frieden ? z('Streits geschlichtet', `${S.gesamt.frieden} von ${S.gesamt.streit}`) : null, S.gesamt.komplott ? z('Streiche überlebt', S.gesamt.komplott) : null, z('Kinder', `${kinder().length} (${alleNamen})`), z('Wert', 'unbezahlbar'))), optionen: [{ text: 'Zurück' }] });
  const dasAlbum = () => dialog({ titel: 'Dein Album', text: S.album.length || tqGeschafft().length ? 'Das bleibt. Nicht die Wäsche, nicht die Formulare. Das hier.' : 'Dein Herz war nie leer. Kein einziges Mal. Wie hast du das gemacht?', icon: 'herz', inhalt: album(), optionen: [{ text: 'Zurück' }] });
  ton('aufstieg');
  for (;;) {
    const i = await grosseFeier({ titel: 'Herzlichen Glückwunsch!', icon: 'schule', gross: `Du hast ${spaet ? alleNamen : '{kind}'} erfolgreich bis in die Schule geführt.`, spruch: 'Da kann ja jetzt nichts Stressiges mehr passieren. Punkt.',
      klein: S.babys.length && mehr.length ? S.babys.length > 1 ? '{mittel} und {baby} fragen, wann sie dran sind.' : '{baby} fragt, wann es selbst dran ist.' : '',
      optionen: [...(mehr.length ? [{ text: `Weiter mit ${namen(kinder().slice(1))}`, zusatz: 'Auch sie wollen in die Schule. Irgendwann' }] : []), { text: 'Album ansehen', zusatz: `${tqGeschafft().length} ${tqGeschafft().length === 1 ? 'Heldentat' : 'Heldentaten'}, ${S.album.length} ${S.album.length === 1 ? 'Herzmoment' : 'Herzmomente'}` }, { text: 'Zeugnis ansehen' }, { text: 'Noch mal von vorn', zusatz: 'Anderes Kind, anderes Chaos' }] });
    if (mehr.length && !i) return 'weiter'; const w = i - (mehr.length ? 1 : 0); if (w === 0) await dasAlbum(); else if (w === 1) await zeugnis(); else break;
  }
  S.flags.ende = true; laeuft = false; $('hud').hidden = true; $('seite').hidden = true; document.body.classList.remove('imSpiel'); $('aktion').hidden = true; musik(null); ende('ende');
}
