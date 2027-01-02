// Spielstand, Skills und Wirkungen. Alles in G.S ist reines JSON und wird im Browser gespeichert.
import { sorten } from '../daten/getraenke.js';
import tagesquests, { regeln as tqRegeln } from '../daten/tagesquests.js';
import cfg from '../daten/einstellungen.js';
import skills from '../daten/skills.js';
import { motto as familie } from '../daten/familienwerte.js';
import { typen, eigenschaften } from '../daten/charaktere.js';
import kapitel, { festtage } from '../daten/kapitel.js';
import { regeln } from '../daten/herz.js';
import { kind as kindSkills, partner as partnerSkills } from '../daten/familie.js';
import quests from '../daten/quests/index.js';
import { ueberraschungen, regeln as zwei } from '../daten/beziehung.js';
import buecher from '../daten/buecher.js';
import { gaeste } from '../daten/freunde.js';
import hausgaeste, { regeln as gastRegeln } from '../daten/hausgast.js';
import version from '../daten/version.js';
import { kinder, kindNr, fokusKind, fokusKinder, paar, dabei, insBett, alterVon, stufeBei, bedarfVon, monatAn, schulkind } from './kinder.js';
import { erste } from '../daten/kurzfilme.js';
import { bande, spiele, orden, spaeter } from '../daten/geschwister.js';

// halt: Zähler, solange Dialoge oder Szenen laufen. pausiert: Pause-Knopf, hält wirklich alles an (js/pause.js)
// fokus: um welches Kind es gerade geht, paar: um welche zwei (js/kinder.js)
export const G = { S: null, fokus: 0, paar: null, halt: 0, pausiert: false, partnerDa: () => false, schau: null, karte: null, folge: null, aufstiege: [], melde: () => {}, teleport: () => {} };
const KEY = 'elternzeit-spielstand', OPT = 'elternzeit-optionen', SICHERUNG = 'elternzeit-sicherung';
export const BEDARF = { schlaf: ['Schlaf', 'bett'], ruhe: ['Ruhe', 'ruhe'], ich: ['Me-Time', 'stern'], paar: ['Partnerschaft', 'paar'], freunde: ['Freunde', 'reden'] };
export const HERZ = ['Herz', 'herz'];
export const KINDBEDARF = { hunger: ['Hunger', 'flasche'], windel: ['Windel', 'windel'], muede: ['Müdigkeit', 'mond'], naehe: ['Nähe', 'herz'], luft: ['Abwechslung', 'baum'] };
export const VORRAT = { windeln: ['Windeln', 'windel'], tuecher: ['Feuchttücher', 'tuch'], essen: ['Essen', 'moehre'] };

export const klemme = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export const wahl = (a) => a[Math.floor(Math.random() * a.length)];
export const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export const opt = { ton: true, musik: true, tempo: 'normal', wackeln: true };
const lies = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const schreib = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export function optionenLaden() {
  const o = lies(OPT);
  if (!o || typeof o !== 'object') return;
  for (const k of ['ton', 'musik', 'wackeln']) if (typeof o[k] === 'boolean') opt[k] = o[k];
  if (Object.hasOwn(cfg.tempo, o.tempo)) opt.tempo = o.tempo;
}
export const optionenSpeichern = () => schreib(OPT, opt);

const auslosen = () => { const a = Object.keys(eigenschaften), e = wahl(a), rest = a.filter((x) => x !== e && eigenschaften[e].nicht !== x && eigenschaften[x].nicht !== e); return [e, wahl(rest)]; };
export const eigen = () => G.S.eigen.map((e) => eigenschaften[e]);
export const faktor = (feld, k) => eigen().reduce((f, e) => f * (k ? e[feld]?.[k] ?? 1 : e[feld] ?? 1), 1);
export const verlustFaktor = (k) => (typen[G.S.typ]?.verlust?.[k] ?? 1) * (k === 'schlaf' ? 1 - level('sekundenschlaf') * 0.025 : 1);

// Reihenfolge der Tage: '1' bis '13', dazwischen die Festtage an ausgeloster Stelle
export function planen() {
  const p = kapitel.map((_, i) => String(i + 1));
  for (const id in festtage) p.splice(p.indexOf(String(wahl(festtage[id].nach))) + 1, 0, id);
  return p;
}
// Der heutige Tag mit allen Werten. stufe = Kapitelnummer 1-13, auf die sich ab / bis überall beziehen
export function tagDaten(S = G.S) {
  const id = S.plan[S.kap]; if (/^m\d+$/.test(id)) return spaeterTag(S, Number(id.slice(1))); let i = S.kap; while (!/^\d+$/.test(S.plan[i])) i--;
  const stufe = Number(S.plan[i]), basis = kapitel[stufe - 1];
  return Object.hasOwn(festtage, id) ? { ...basis, quests: [], ...festtage[id], ...(id === 'hausgast' && gastTag(S)), stufe } : { ...basis, stufe };
}
// Der Besuch zum Besuchstag: gast = { id, stand: 0 = war noch nicht da, 1 = ist gerade da, 2 = ist wieder weg, gut: Zahl der gut gelösten Auftritte }
export const gastLeer = () => ({ id: '', stand: 0, gut: 0 });
export const hausgast = (S = G.S) => hausgaeste.find((g) => g.id === S.gast?.id) || null;
function gastTag(S) { const g = hausgast(S); return g ? { titel: `Besuch: ${g.name}`, motto: g.motto, ...g.tag, quests: Object.entries(gastRegeln.zeiten).map(([a, ab]) => ({ id: `hg_${g.id}_${a}`, ab })) } : {}; }
// Ein Tag nach der Einschulung des ersten Kindes. Es geht jetzt selbst zur Schule, für die Kleinen steht Großes an
function spaeterTag(S, monat) {
  const n = schulkind(S), s = n >= 0 ? spaeter.schule : { titel: spaeter.titel, motto: spaeter.motto[S.kap % spaeter.motto.length] };
  return { ...kapitel.at(-1), stufe: kapitel.length, spaeter: true, schule: n < 0, kita: n < 0, quests: [], extra: 2, monat, alter: `${Math.floor(monat / 12)}${monat % 12 >= 5.5 ? '½' : ''} Jahre`, ...s };
}
export const herz = (n) => { G.S.herz = klemme(G.S.herz + n); };

// start = { typ: Elterntyp aus charaktere.js, punkte: { wickeln: 1, ... } }
// Absurde Situationen: absurd = schon erlebte IDs (zählt für die Obergrenze), ausgang = ID → [Endszene, Kind-Nummer], nachspiel = die Folge, die heute noch kommt
export const nachspielLeer = () => ({ id: '', um: 0 });
export function neu(ich, partner, kind, start = {}) {
  const typ = Object.hasOwn(typen, start.typ) ? start.typ : wahl(Object.keys(typen)), eigenArt = auslosen();
  const xp = {}, kxp = {}, pxp = {};
  for (const [id, s] of Object.entries(skills)) xp[id] = cfg.levelXp[klemme((typen[typ].skills[id] ?? zufall(...s.start)) + (start.punkte?.[id] || 0), 1, 6) - 1];
  for (const id in kindSkills) { const fest = eigenArt.map((e) => eigenschaften[e].kind?.[id]).filter(Boolean); kxp[id] = cfg.levelXp[(fest.length ? Math.round(fest.reduce((a, b) => a + b) / fest.length) : zufall(1, 3)) - 1]; }
  for (const id in partnerSkills) pxp[id] = cfg.levelXp[zufall(1, 2) - 1];
  G.S = { v: 1, version, kurve: KURVE, ich, partner, kind, typ, eigen: eigenArt, eigenBekannt: 1, gewicht: { supermarkt: 0.4 + Math.random() * 1.2, spielplatz: 0.4 + Math.random() * 1.2, garderobe: 0.4 + Math.random() * 1.2 }, plan: planen(), kap: 0, herz: regeln.start, album: [], min: cfg.tagBeginn, geld: cfg.startgeld,
    b: { schlaf: 55, ruhe: 70, ich: 60, paar: 75, freunde: 70 }, k: { hunger: 60, windel: 55, muede: 90, naehe: 80, luft: 100 },
    kindOrt: 'dabei', kindBis: 0, kita: 'zu', imBett: false, inv: { ...cfg.vorratStart }, xp, kxp, pxp,
    bekannt: Object.keys(skills).filter((k) => skills[k].sichtbar), vorher: null, beginn: null, x: 0, y: 0, rad: false, quest: null, fertig: [], quests: [], letzteQuest: 0,
    flags: {}, sperre: {}, tag: tagLeer(), gesamt: { taten: {}, quests: 0, knast: 0, sterne: 0, schau: 0, schnee: 0, bad: 0, besuch: 0, spiele: 0, streit: 0, frieden: 0, komplott: 0, helfer: 0, gerettet: 0 }, buch: null, buecher: [], partnerBis: 0, paarAbende: 0, babyAb: 0, babySeit: 0, paarNull: 0, tee: 0, teeRekord: 0, tq: tqLeer(), tqAb: zufall(...tqRegeln.erste), arbeit: '', arbeitGefragt: 0, babys: [], filme: [], siege: {}, nachklang: 0, ueber: {}, auszeit: auszeitLeer(), unordnung: 0, gxp: Object.fromEntries(Object.keys(bande).map((k) => [k, 0])), spiel: spielLeer(), alarm: alarmLeer(), orden: [], team: { wer: [], kraft: 100, um: 0, notruf: 0 }, motto: '', absurd: [], ausgang: {}, nachspiel: nachspielLeer(), gast: gastLeer() };
  G.S.vorher = abzug(G.S); G.S.beginn = abzug(G.S); G.aufstiege = [];
  return G.S;
}
// Skill-Stand zu Beginn eines Abschnitts, für den Rückblick am Abend
export const abzug = (s) => ({ xp: { ...s.xp }, kxp: { ...s.kxp }, pxp: { ...s.pxp }, gxp: { ...s.gxp }, bekannt: [...s.bekannt] });
// Gerade spielen Geschwister zusammen: id aus daten/geschwister.js, wer = Nummern der Kinder, bis = Uhrzeit. id leer = nein
export const spielLeer = () => ({ id: '', wer: [], bis: 0 });
// Ein Kind schreit und steckt die anderen an: art 'nacht' | 'wut' | '' = niemand, wer = Nummern, von = Beginn, um = dann springt es auf das nächste über
export const alarmLeer = () => ({ art: '', wer: [], von: 0, um: 0 });
// Ein Geschwisterkind im Spielstand. figur wie beim ersten Kind, seit = Tag der Geburt im Plan, fertig = eigene Meilensteine, gestaltet: false = Name und Aussehen sind noch ausgelost
export const geschwisterkind = (figur, seit) => { const kxp = Object.fromEntries(Object.keys(kindSkills).map((k) => [k, cfg.levelXp[zufall(1, 3) - 1]])); return { ...saubereFigur(figur), seit, k: { hunger: 70, windel: 70, muede: 80, naehe: 80, luft: 100 }, ort: 'dabei', bis: 0, imBett: false, kita: 'fertig', kxp, vorher: { ...kxp }, eigen: [wahl(Object.keys(eigenschaften))], fertig: [], gestaltet: true }; };
// Laufende Tagesquest: id leer = heute keine
export const tqLeer = () => ({ id: '', schritt: 0, pannen: 0, ab: 0, zeigen: 1 });
export const tqAktiv = () => tagesquests.find((q) => q.id === G.S.tq.id) || null;
// Geschaffte Tagesquests fürs Album, in der Reihenfolge, in der sie gelungen sind. siege: wie alt das Kind war (Kapitel) und wie oft du unterbrochen wurdest
export const tqGeschafft = (s = G.S) => [...new Set(s.fertig)].filter((f) => f.startsWith('tg_')).map((f) => tagesquests.find((q) => 'tg_' + q.id === f)).filter(Boolean);
// {partner} ist mit dem Kind beschäftigt (Überraschung): id aus daten/beziehung.js, anruf = Uhrzeit, zu der das Telefon klingelt. 0 = heute nicht
export const auszeitLeer = () => ({ id: '', anruf: 0 });
// Eingeladener Besuch: id aus daten/freunde.js, um = Uhrzeit. id leer = niemand
export const besuchLeer = () => ({ id: '', um: 0 });
// sonder: '' | 'schnee' | 'bad' (daten/besonders.js) | paarXp: Punkte, die {partner} heute durch Paarmomente gelernt hat | ueber: Überraschungen heute, frueh: 1 = {partner} ist heute früher zu Hause | wach, wut: nächtliches Aufwachen und Wutanfälle heute | quatsch, geschichte: „Nicht lachen!“ und „Und dann?“ heute | helfer, regeln: 1 = heute am Spielteppich so entschieden
// film: 1 = heute lief schon ein Kurzfilm (daten/kurzfilme.js)
export const tagLeer = () => ({ schrei: 0, taten: 0, gut: 0, kollaps: 0, bettUm: 0, stoer: 0, spontan: 0, arbeit: 0, anruf: 0, tq: '', ueber: 0, frueh: 0, paarXp: 0, wach: 0, wut: 0, quatsch: 0, geschichte: 0, helfer: 0, regeln: 0, film: 0, schau: [], sonder: '', besuch: besuchLeer() });

// ---- Speichern, ohne fremde oder alte Stände zu verlieren
// Bevor ein Stand überschrieben wird, den diese Version nicht selbst geschrieben hat (ältere oder neuere Version, unlesbar),
// wandert er unverändert in die Sicherungen. Klappt das nicht, wird auch nicht überschrieben.
const MAX_SICHERUNGEN = 5;
const rohLesen = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const rohSchreiben = (t) => { try { localStorage.setItem(KEY, t); return true; } catch { return false; } };
const json = (t) => { try { return JSON.parse(t); } catch { return null; } };
let eigener = null; // zuletzt selbst geschriebener Text, damit nicht jedes Speichern neu geprüft wird
const sicherungsListe = () => { const l = lies(SICHERUNG); return Array.isArray(l) ? l.filter((x) => x && typeof x.stand === 'string') : []; };
function sichere(roh) {
  const l = sicherungsListe(); if (l[0]?.stand === roh) return true;
  const v = json(roh)?.version, neueste = { version: typeof v === 'string' ? v.slice(0, 20) : '', zeit: Date.now(), stand: roh };
  return schreib(SICHERUNG, [neueste, ...l.filter((x) => x.stand !== roh)].slice(0, MAX_SICHERUNGEN)) || schreib(SICHERUNG, [neueste]);
}
export function speichern() {
  if (!G.S) return false;
  const text = JSON.stringify(G.S), roh = rohLesen();
  if (roh && roh !== eigener && (json(roh)?.version !== version || !deute(roh))) { // erst prüfen, ob der neue Stand lesbar ist, dann sichern, dann schreiben
    if (!deute(text) || !sichere(roh)) return false;
  }
  if (!rohSchreiben(text)) return false;
  eigener = text; return true;
}
// Löscht das laufende Spiel. alles = auch die Sicherungen, nur auf ausdrücklichen Wunsch
export const loeschen = (alles = false) => { try { localStorage.removeItem(KEY); if (alles) localStorage.removeItem(SICHERUNG); } catch { /* kein Speicher */ } };
// Lesbare Sicherungen, die neueste zuerst: { version, zeit, stand, S }
export const sicherungen = () => sicherungsListe().map((x) => ({ ...x, S: deute(x.stand) })).filter((x) => x.S);
// Holt eine Sicherung zurück. Der jetzige Stand wird dafür selbst zur Sicherung, es geht also nichts verloren.
export function zurueckholen(stand) { const roh = rohLesen(); return !!deute(stand) && (!roh || roh === stand || sichere(roh)) && rohSchreiben(stand); }
export const unlesbar = () => { const roh = rohLesen(); return !!roh && !deute(roh); };
// Ist der Stand unlesbar, springt die neueste lesbare Sicherung ein. Ohne Stand (Spiel beendet oder gelöscht) gibt es nichts zu laden.
export function laden() { const roh = rohLesen(); return roh ? deute(roh) ?? sicherungen()[0]?.S ?? null : null; }

// Passt ein Tagesplan nicht mehr zu kapitel.js (Tage kamen dazu oder fielen weg), bleibt so viel wie möglich erhalten: Das Kind wird nicht jünger und nicht älter.
// Liefert den Plan und um(i): wohin ein Tag aus dem alten Plan gewandert ist. null = Plan unbrauchbar
function planAnpassen(alt, kap) {
  const ist = (x) => /^\d+$/.test(x), da = (x) => ist(x) ? Number(x) >= 1 && Number(x) <= kapitel.length : Object.hasOwn(festtage, x), nr = alt.filter(ist).map(Number);
  if (alt[0] !== '1' || new Set(alt).size !== alt.length || nr.some((n, i) => i && n <= nr[i - 1])) return null;
  const tage = alt.map((id, i) => ({ id, i })).filter((t) => da(t.id)), heute = Math.max(0, tage.findLastIndex((t) => t.i <= kap));
  const rein = (id, hinter) => tage.splice(tage.findIndex((t) => t.id === String(hinter)) + 1, 0, { id, i: -1 }), heuteTag = tage[heute];
  for (let n = 2; n <= kapitel.length; n++) if (!tage.some((t) => t.id === String(n))) { let p = tage.findIndex((t) => t.id === String(n - 1)) + 1; while (p < tage.length && !ist(tage[p].id)) p++; tage.splice(p, 0, { id: String(n), i: -1 }); }
  // Neue Festtage nur, wenn sie noch kommen können. Verpasste werden nicht nachgeholt
  for (const id in festtage) if (!tage.some((t) => t.id === id)) { const jetzt = tage.indexOf(heuteTag), geht = festtage[id].nach.filter((n) => tage.findIndex((t) => t.id === String(n)) >= jetzt); if (geht.length) rein(id, wahl(geht)); }
  return { plan: tage.map((t) => t.id), um: (i) => { let z = 0; tage.forEach((t, p) => { if (t.i >= 0 && t.i <= i) z = p; }); return z; } };
}

// Der Spielstand kommt aus dem Browser und kann verändert sein: nur bekannte Felder mit passendem Typ übernehmen. null = nicht lesbar
function deute(roh) {
  const alt = G.S, auf = G.aufstiege;
  try { return uebernimm(json(roh)); } catch { return null; } finally { G.S = alt; G.aufstiege = auf; }
}
// Stände von vor 1.18.0 (ohne kurve) haben Punkte nach der alten Levelkurve. Umgerechnet bleiben Level und Fortschritt im Level gleich, niemand fällt zurück
const KURVE = 2;
export function punkteUmrechnen(xp, alt, neu = cfg.levelXp) {
  if (!Number.isFinite(xp) || xp <= 0) return xp; if (xp >= alt[9]) return neu[9] + xp - alt[9];
  const l = alt.findLastIndex((x) => xp >= x); return neu[l] + Math.round((xp - alt[l]) / (alt[l + 1] - alt[l]) * (neu[l + 1] - neu[l]));
}
function kurveAnpassen(d) {
  const alt = cfg.levelXpFrueher[Number.isInteger(d.kurve) ? d.kurve : 1]; if (!alt) return d; const ist = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const topf = (o) => ist(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, punkteUmrechnen(v, alt)])) : o;
  const alle = (o) => ist(o) ? { ...o, ...Object.fromEntries(['xp', 'kxp', 'pxp', 'gxp'].filter((t) => Object.hasOwn(o, t)).map((t) => [t, topf(o[t])])) } : o;
  return { ...alle(d), ...(d.vorher && { vorher: alle(d.vorher) }), ...(d.beginn && { beginn: alle(d.beginn) }), ...(Array.isArray(d.babys) && { babys: d.babys.map((b) => ist(b) ? { ...b, ...(b.kxp && { kxp: topf(b.kxp) }), ...(b.vorher && { vorher: topf(b.vorher) }) } : b) }) };
}
function schonErlebt(id, s) {
  const st = tagDaten(s).stufe, fertig = (t) => s.fertig.some((f) => f.startsWith(t));
  return { tagesquest: fertig('t_') || fertig('tg_') || !!s.tq.id, kita: st > 5 || st === 5 && s.kita !== 'zu', spielplatz: st > 5 || (s.gesamt.taten.spielplatz || 0) > 0, wut: st > 6 || s.tag.wut > 0, date: fertig('date_') }[id];
}
function uebernimm(d) {
  if (!d || d.v !== 1 || !Number.isInteger(d.kap) || d.kap < 0 || d.kap > 40 || !d.ich || !d.partner || !d.kind) return null;
  d = kurveAnpassen(d); const s = neu(saubereFigur(d.ich), saubereFigur(d.partner), saubereFigur(d.kind));
  const misch = (z, q) => {
    for (const k of Object.keys(z)) {
      if (!q || !Object.hasOwn(q, k) || k === 'ich' && z === s) continue;
      const a = z[k], b = q[k];
      if (a && typeof a === 'object' && !Array.isArray(a)) misch(a, b);
      else if (typeof a === 'number' ? Number.isFinite(b) : typeof a === typeof b && Array.isArray(a) === Array.isArray(b) && a !== null) z[k] = b;
    }
  };
  const { ich, partner, kind } = s;
  misch(s, d);
  Object.assign(s, { ich, partner, kind, version, kurve: KURVE });
  const texte = (a) => Array.isArray(a) ? a.filter((x) => typeof x === 'string').slice(0, 2000) : [];
  const TOEPFE = ['xp', 'kxp', 'pxp', 'gxp'];
  for (const t of TOEPFE) for (const k in s[t]) s[t][k] = klemme(Math.round(s[t][k]), 0, 9999);
  s.fertig = texte(d.fertig); s.bekannt = texte(d.bekannt).filter((k) => Object.hasOwn(skills, k)); s.buecher = texte(d.buecher);
  for (const v of ['vorher', 'beginn']) if (d[v] && typeof d[v] === 'object') { s[v].bekannt = texte(d[v].bekannt).filter((k) => Object.hasOwn(skills, k)); for (const t of TOEPFE) for (const k in s[t]) s[v][t][k] = klemme(s[v][t][k], 0, s[t][k]); } else s[v] = abzug(s);
  const gibts = (id) => quests.find((q) => q.id === id);
  s.quests = Array.isArray(d.quests) ? d.quests.filter((q) => q && gibts(q.id) && Number.isFinite(q.ab)).map((q) => ({ id: q.id, ab: q.ab })) : [];
  { const q = d.quest && gibts(d.quest.id), sz = q && typeof d.quest.szene === 'string' && Object.hasOwn(q.szenen, d.quest.szene) && q.szenen[d.quest.szene]; s.quest = sz?.gehe ? { id: q.id, szene: d.quest.szene } : null;
    if (q && !s.quest && !s.quests.some((x) => x.id === q.id)) s.quests.push({ id: q.id, ab: 0 }); } // Szene gibt es nicht mehr: Quest von vorn
  s.buch = d.buch && Number.isInteger(d.buch.nr) && buecher[d.buch.nr] && Number.isFinite(d.buch.x) && Number.isFinite(d.buch.y) ? { nr: d.buch.nr, x: d.buch.x, y: d.buch.y } : null;
  // Tage nach der Einschulung ('m84') hängen hinten am Plan und werden getrennt vom festen Teil geprüft
  s.album = texte(d.album); const ganz = texte(d.plan), spaet = ganz.filter((x, i) => /^m\d{2,3}$/.test(x) && ganz.indexOf(x) === i), plan = ganz.filter((x) => !/^m\d{2,3}$/.test(x)); const soll = planen(); s.plan = [...plan].sort().join() === [...soll].sort().join() && plan[0] === '1' ? plan : soll;
  let um = (i) => i; if (s.plan === soll) { const neuer = planAnpassen(plan, d.kap); if (neuer) { s.plan = neuer.plan; um = neuer.um; s.tqAb = Math.max(0, s.tqAb + um(d.kap) - d.kap); s.kap = um(d.kap); if (s.babyAb) s.babyAb = Math.max(s.kap + 1, um(s.babyAb)); s.babySeit = um(s.babySeit); } }
  { const alt = um, n = s.plan.length, m = plan.length; if (s.plan === soll && d.kap >= m && spaet.length) s.kap = n + d.kap - m; um = (i) => i >= m && spaet.length ? n + i - m : alt(i); s.plan = [...s.plan, ...spaet]; }
  s.kap = Math.min(s.kap, s.plan.length - 1); s.herz = klemme(s.herz);
  s.tag.schau = texte(d.tag?.schau);
  s.eigen = texte(d.eigen).filter((e) => Object.hasOwn(eigenschaften, e)).slice(0, 2); if (s.eigen.length < 2) s.eigen = auslosen();
  if (!Object.hasOwn(typen, s.typ)) s.typ = 'ruhepol';
  const zahlen = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => /^[a-z_]{1,30}$/.test(k) && (Number.isFinite(v) || v === true)));
  // Früher gab es höchstens ein Geschwisterkind (baby), jetzt eine Liste
  { const q = tagesquests.find((q) => q.id === s.tq.id); if (!q || !Number.isInteger(s.tq.schritt) || s.tq.schritt < 0 || s.tq.schritt >= q.schritte.length) s.tq = tqLeer(); s.tq.pannen = klemme(s.tq.pannen, 0, 99); s.tqAb = klemme(Math.round(s.tqAb), 0, 20); }
  s.siege = Object.fromEntries(tqGeschafft(s).map((q) => [q.id, d.siege?.[q.id]]).filter(([, v]) => v && Number.isInteger(v.stufe) && v.stufe >= 1 && v.stufe <= 13 && Number.isInteger(v.pannen)).map(([id, v]) => [id, { stufe: v.stufe, pannen: klemme(v.pannen, 0, 99) }]));
  s.tee = klemme(s.tee, 0, s.min); s.teeRekord = klemme(Math.round(s.teeRekord), 0, 1440); s.arbeit = ['heim', 'buero'].includes(d.arbeit) ? d.arbeit : ''; s.babyAb = klemme(Math.round(s.babyAb), 0, s.plan.length - 1); s.babySeit = klemme(s.babySeit, 0, s.kap);
  const babys = Array.isArray(d.babys) ? d.babys : d.baby ? [d.baby] : [], wahr = (q, e) => Number.isFinite(Number(q)) ? klemme(Number(q)) : e;
  s.babys = babys.filter((b) => b && typeof b === 'object' && b.k && typeof b.k === 'object').slice(0, cfg.zweites.max).map((b, i) => geschwisterLaden(b, i));
  // Vor 1.10.0 hatten Geschwister nur Name, Geburtstag und drei Bedürfnisse und liefen immer mit: Der Rest wird fest ergänzt, ohne Zufall. Ausgesehen haben sie wie das erste Kind mit anderem Oberteil
  function geschwisterLaden(b, i) {
    const neu = !b.haut, seit = Number.isInteger(b.seit) ? klemme(um(b.seit), 0, s.kap) : s.kap, zahl = (o, e) => Object.fromEntries(Object.keys(kindSkills).map((k) => [k, Number.isFinite(o?.[k]) ? klemme(Math.round(o[k]), 0, 9999) : e]));
    const kxp = zahl(b.kxp, cfg.levelXp[1]), ort = ['dabei', 'schlaeft', 'kita', 'partner'].includes(b.ort) ? b.ort : s.kindOrt === 'partner' ? 'partner' : s.imBett ? 'schlaeft' : 'dabei', imBett = typeof b.imBett === 'boolean' ? b.imBett : s.imBett;
    const figur = saubereFigur(neu ? { ...s.kind, name: b.name, oben: ['#ffc93c', '#9277c9'][i] } : b), eigen = texte(b.eigen).filter((e) => Object.hasOwn(eigenschaften, e)).slice(0, 1);
    return { ...figur, seit, k: Object.fromEntries(Object.keys(KINDBEDARF).map((k) => [k, wahr(b.k[k] ?? (['muede', 'luft'].includes(k) ? 75 : 0), 0)])), ort, bis: Number.isFinite(b.bis) ? b.bis : imBett ? 9999 : s.kindBis, imBett: imBett && ort === 'schlaeft',
      kita: ['zu', 'dort', 'fertig'].includes(b.kita) ? b.kita : 'fertig', kxp, vorher: Object.fromEntries(Object.entries(zahl(b.vorher, 0)).map(([k, v]) => [k, neu || !Number.isFinite(b.kxp?.[k]) ? kxp[k] : Math.min(v, kxp[k])])), eigen: eigen.length ? eigen : [Object.keys(eigenschaften)[(figur.name.length * 5 + i) % Object.keys(eigenschaften).length]], fertig: texte(b.fertig), gestaltet: !neu && b.gestaltet !== false };
  }
  s.team.wer = (Array.isArray(d.team?.wer) ? d.team.wer : []).filter((n, i, a) => Number.isInteger(n) && n >= 0 && n <= s.babys.length && a.indexOf(n) === i).slice(0, 2); s.team.kraft = klemme(s.team.kraft); // team: welche Kinder {partner} gerade nimmt und wie viel Kraft noch da ist
  s.motto = Object.hasOwn(bande, d.motto) ? d.motto : '';
  s.orden = texte(d.orden).filter((o, i, a) => orden.some((q) => q.id === o) && a.indexOf(o) === i);
  { const q = d.spiel, wer = Array.isArray(q?.wer) ? q.wer.filter((n) => Number.isInteger(n) && n >= 0 && n <= s.babys.length) : []; s.spiel = q && spiele.some((x) => x.id === q.id) && Number.isFinite(q.bis) && wer.length > 1 ? { id: q.id, wer, bis: q.bis } : spielLeer(); }
  { const q = d.alarm, wer = Array.isArray(q?.wer) ? q.wer.filter((n) => Number.isInteger(n) && n >= 0 && n <= s.babys.length) : []; s.alarm = q && ['nacht', 'wut'].includes(q.art) && wer.length && Number.isFinite(q.um) && Number.isFinite(q.von) ? { art: q.art, wer, von: q.von, um: q.um } : alarmLeer(); }
  // Quests der Geschwister merken sich, um wen es geht
  for (const [z, q] of [[s.quest, d.quest], ...s.quests.map((x) => [x, (d.quests || []).find((y) => y?.id === x.id)])]) if (z && Number.isInteger(q?.wer) && q.wer > 0 && q.wer <= s.babys.length) z.wer = q.wer;
  // Vor 1.7.0 gab es "Zu zweit bleiben" noch nicht: Was ihr miteinander schon geübt habt, zählt als Startlevel
  if (!Number.isFinite(d.xp?.beziehung)) { s.xp.beziehung = cfg.levelXp[klemme(Math.round(['wickeln', 'kochen', 'einschlafen', 'sehen'].reduce((n, k) => n + levelAus(s.pxp[k]), 0) / 4), 1, 5) - 1]; s.vorher.xp.beziehung = s.xp.beziehung; }
  // Vor 1.8.0 gab es "Entspanntheit" noch nicht: Startlevel aus Nerven und Beruhigen, fest berechnet, damit kein Zufall hineinspielt
  if (!Number.isFinite(d.xp?.entspanntheit)) { s.xp.entspanntheit = cfg.levelXp[klemme(Math.round((levelAus(s.xp.nerven) + levelAus(s.xp.beruhigen)) / 4), 1, 4) - 1]; s.vorher.xp.entspanntheit = s.xp.entspanntheit; s.beginn.xp.entspanntheit = 0; }
  // Vor 1.13.0 gab es "Deeskalation" und "Albernheit" noch nicht: wieder fest berechnet. Geschwister bekommen ihren Wert in geschwisterLaden
  if (!Number.isFinite(d.xp?.deeskalation)) { s.xp.deeskalation = cfg.levelXp[klemme(Math.round(levelAus(s.xp.beruhigen) / 2), 1, 4) - 1]; for (const v of [s.vorher, s.beginn]) v.xp.deeskalation = s.xp.deeskalation; }
  if (!Number.isFinite(d.kxp?.albern)) { s.kxp.albern = cfg.levelXp[1]; for (const v of [s.vorher, s.beginn]) v.kxp.albern = s.kxp.albern; }
  s.unordnung = klemme(Math.round(s.unordnung)); if (!['', 'schnee', 'bad'].includes(s.tag.sonder)) s.tag.sonder = ''; if (!gaeste.some((g) => g.id === s.tag.besuch.id)) s.tag.besuch = besuchLeer();
  // Kurzfilme zu ersten Malen (daten/kurzfilme.js). Vor 1.17.0 gab es sie nicht: Was schon hinter euch liegt, wird nicht nachgeholt
  s.filme = Array.isArray(d.filme) ? texte(d.filme).filter((x, i, a) => Object.hasOwn(erste, x) && a.indexOf(x) === i) : Object.keys(erste).filter((x) => schonErlebt(x, s));
  // Absurde Situationen. Ältere Stände kennen die Liste nicht: Was schon geschafft ist oder gerade läuft, zählt mit. Ist die Obergrenze erreicht, wird keine ausgeloste mehr nachgeschoben
  const absurd = (id) => !!gibts(id)?.unmoeglich; s.absurd = [...new Set([...texte(d.absurd), ...s.fertig, ...(s.quest ? [s.quest.id] : [])])].filter(absurd);
  if (!Array.isArray(d.absurd) && s.absurd.length >= cfg.absurd.max) s.quests = s.quests.filter((q) => !absurd(q.id) || !gibts(q.id).vorrat);
  s.ausgang = Object.fromEntries(s.absurd.filter((id) => { const a = d.ausgang && Object.hasOwn(d.ausgang, id) && d.ausgang[id]; return Array.isArray(a) && typeof a[0] === 'string' && Object.hasOwn(gibts(id).szenen, a[0]) && gibts(id).szenen[a[0]].ende && Number.isInteger(a[1]); }).map((id) => [id, [d.ausgang[id][0], klemme(d.ausgang[id][1], 0, 2)]]));
  if (!Object.hasOwn(s.ausgang, s.nachspiel.id)) s.nachspiel = nachspielLeer();
  for (const k of ['schnee', 'bad', 'besuch', 'spiele', 'streit', 'frieden', 'komplott', 'helfer', 'gerettet']) s.gesamt[k] = klemme(Math.round(s.gesamt[k]), 0, 999);
  s.nachklang = klemme(s.nachklang); s.ueber = Object.fromEntries(ueberraschungen.filter((u) => Number.isInteger(d.ueber?.[u.id]) && d.ueber[u.id] > 0).map((u) => [u.id, Math.min(d.ueber[u.id], 999)]));
  if (s.kindOrt !== 'partner' || !ueberraschungen.some((u) => u.id === s.auszeit.id && u.art === 'auszeit')) s.auszeit = auszeitLeer();
  s.flags = zahlen(d.flags); if (s.flags.date) s.flags.date = s.kap + 1; // gilt immer für heute
  s.gast = hausgaeste.some((g) => g.id === d.gast?.id) ? { id: d.gast.id, stand: klemme(Math.round(s.gast.stand), 0, 2), gut: klemme(Math.round(s.gast.gut), 0, 4) } : gastLeer();
  s.sperre = zahlen(d.sperre); s.gesamt.taten = zahlen(d.gesamt?.taten);
  return s;
}
const farbe = (f, e) => /^#[0-9a-f]{6}$/i.test(f) ? f : e;
export function saubereFigur(f) {
  return { name: String(f.name || '').replace(/[^\p{L}\p{M}\p{N} .'-]/gu, '').trim().slice(0, 14) || 'Alex', w: !!f.w, haut: farbe(f.haut, '#f2c49b'), haar: farbe(f.haar, '#6b4226'),
    frisur: ['kurz', 'lang', 'dutt', 'locken', 'glatze'].includes(f.frisur) ? f.frisur : 'kurz', oben: farbe(f.oben, '#3d7ea6'), hose: farbe(f.hose, '#3b4a63'), bart: !!f.bart, trinkt: f.trinkt === 'tee' ? 'tee' : 'kaffee' };
}

// ---- Texte: {ich} {kind} {partner} {w:Mama|Papa} {p:sie|er}
export function fuelle(t) {
  const s = G.S;
  return String(t).replace(/\{w:([^|}]*)\|([^}]*)\}/g, (_, a, b) => s.ich.w ? a : b).replace(/\{p:([^|}]*)\|([^}]*)\}/g, (_, a, b) => s.partner.w ? a : b)
    .replace(/\{([gk]):([^|}]*)\|([^}]*)\}/g, (_, k, a, b) => paar()[k === 'g' ? 0 : 1].figur.w ? a : b)
    .replace(/\{(ich|kind|partner|baby|mittel|gross|klein|p?trank)\}/g, (_, k) => k === 'kind' ? fokusKind().name : k === 'gross' ? paar()[0].name : k === 'klein' ? paar()[1].name : k === 'ptrank' ? sorten[s.partner.trinkt]?.name || 'Kaffee' : k === 'trank' ? sorten[s.ich.trinkt]?.name || 'Kaffee' : (k === 'baby' ? s.babys.at(-1) : k === 'mittel' ? s.babys[0] : s[k])?.name || 'das Baby');
}

// Gewichtetes Auslosen ohne Zurücklegen: liste = [[Eintrag, Gewicht], ...]
export function ziehe(liste, n) {
  const a = liste.filter(([, g]) => g > 0), aus = [];
  while (a.length && aus.length < n) { let z = Math.random() * a.reduce((s, [, g]) => s + g, 0), i = 0; while (i < a.length - 1 && (z -= a[i][1]) > 0) i++; aus.push(a.splice(i, 1)[0][0]); }
  return aus;
}

// ---- Skills
// 'kind:mut' meint das Kind, um das es gerade geht, 'kind1:mut' immer das zweite. Liefert [Punkte, Schlüssel, Beschreibungen, Kind]
const topf = (id, s = G.S) => {
  const m = /^kind(\d?):(.+)$/.exec(id); if (m) { const q = m[1] ? kindNr(Number(m[1])) : fokusKind(); return [q.nr ? s === G.S ? q.kxp : q.b.vorher : s.kxp, m[2], kindSkills, q]; }
  return id.startsWith('partner:') ? [s.pxp, id.slice(8), partnerSkills] : id.startsWith('bande:') ? [s.gxp || {}, id.slice(6), bande] : [s.xp, id, skills];
};
// Fest auf ein Kind bezogen, damit die Feier zum Aufstieg später noch das richtige nennt. Beim ersten Kind bleibt es 'kind:'
const fest = (id) => { const q = /^kind\d?:/.test(id) && topf(id)[3]; return q ? id.replace(/^kind\d?:/, q.nr ? `kind${q.nr}:` : 'kind:') : id; };
export const skillName = (id) => { const [, k, d, q] = topf(id); return (q ? q.name + ': ' : id.startsWith('partner:') ? G.S.partner.name + ': ' : '') + d[k].name; };
export const levelAus = (xp) => { let l = 0; while (l < 10 && xp >= cfg.levelXp[l]) l++; return Math.max(1, l); };
export const level = (id) => { const [t, k] = topf(id); return levelAus(t[k] || 0); };
// Wo steht ein Punktestand? hat / braucht = Punkte innerhalb des Levels, anteil 0-1
export function stand(xp) {
  const l = levelAus(xp); if (l >= 10) return { l, hat: 0, braucht: 0, anteil: 1 };
  const hat = xp - cfg.levelXp[l - 1], braucht = cfg.levelXp[l] - cfg.levelXp[l - 1]; return { l, hat, braucht, anteil: hat / braucht };
}
export const xpVon = (id, s = G.S) => { const [t, k] = topf(id, s); return t[k] || 0; };
export const skillStand = (id) => stand(xpVon(id));
export const bekannt = (id) => id.includes(':') || G.S.bekannt.includes(id);
// Ausflüge aus daten/ausfluege.js: erst wählbar, wenn der verlangte Skill entdeckt und hoch genug ist
export const ausflugFrei = ({ braucht: [s, n] }) => n <= 1 || bekannt(s) && level(s) >= n;
export const skillDaten = (id) => topf(id)[2][topf(id)[1]];
// Punkte gutschreiben. Ein Gewinn hebt höchstens um ein Level: Nach 3 kommt immer 4.
// Jeder Aufstieg landet in G.aufstiege und wird gezeigt, sobald kein Dialog mehr offen ist.
export function lerne(id, n) {
  if (!(n > 0) || id.startsWith('bande:') && !G.S.babys.length) return; if (id === 'bande:' + G.S.motto) n *= familie.doppelt;
  const [t, k] = topf(id), von = level(id), neu = !bekannt(id);
  t[k] = Math.min(xpVon(id) + n, von <= 8 ? cfg.levelXp[von + 1] - 1 : Infinity);
  const nach = level(id); id = fest(id); if (neu) G.S.bekannt.push(k);
  if (!neu && nach === von) return;
  const alt = G.aufstiege.find((a) => a.id === id); if (alt) alt.nach = nach; else G.aufstiege.push({ id, von, nach, neu });
  if (G.schau) G.melde('level', neu ? `Neuer Skill: ${skillName(id)}` : `${skillName(id)}: Level ${nach}`);
}
export const chance = ([id, wert]) => klemme(cfg.probe.basis + (level(id) - wert) * cfg.probe.proLevel, cfg.probe.min, cfg.probe.max);

// ---- Wirkungen anwenden. Gibt eine Liste für die Anzeige zurück: [text, gut?]
export function wirke(e = {}) {
  const S = G.S, aus = []; let gemeinsam = [];
  const zeig = (n, v, einheit = '') => { const r = Math.round(v); if (r) aus.push([`${n} ${r > 0 ? '+' : '−'}${Math.abs(r)}${einheit}`, r > 0]); };
  for (const [k, v] of Object.entries(e)) {
    if (k === 'paar') { paarMoment(v); gemeinsam = paarLernen(v); }
    if (BEDARF[k]) { S.b[k] = klemme(S.b[k] + v); zeig(BEDARF[k][0], v); }
    else if (KINDBEDARF[k]) { for (const q of fokusKinder()) q.k[k] = klemme(q.k[k] + v); }
    else if (VORRAT[k]) { const a = S.inv[k]; S.inv[k] = klemme(a + v, 0, 20); zeig(VORRAT[k][0], S.inv[k] - a); }
    else if (k === 'zeit') { if (!G.schau) { vergeht(v); aus.push([`${v} Minuten`, false]); } }
    else if (k === 'xp') for (const [i, n] of Object.entries(v)) lerne(i, n);
    else if (k === 'kxp') for (const [i, n] of Object.entries(v)) for (const q of fokusKinder()) { lerne(q.nr ? `kind${q.nr}:${i}` : 'kind0:' + i, n); aus.push([`${q.name}: ${kindSkills[i].name} +${n}`, true]); }
    else if (k === 'pxp') for (const [i, n] of Object.entries(v)) { lerne('partner:' + i, n); aus.push([`${S.partner.name}: ${partnerSkills[i].name} +${n}`, true]); }
    else if (k === 'merke') S.flags[v] = true;
    else if (k === 'film') G.film = v;
    else if (k === 'teleport') { G.teleport(v); if (v === 'zelle') S.gesamt.knast++; }
    else if (k === 'kind' && v === 'kita') { for (const q of kinder()) if (q.einrichtung === 'kita' && q.kita === 'zu' && q.ort === 'dabei') { q.ort = 'kita'; q.kita = 'dort'; } }
    else if (k === 'kind') { const q = fokusKind(); q.ort = v; if (v === 'dabei' && q.kita === 'dort') q.kita = 'fertig'; if (v === 'partner') q.bis = S.min + 180; if (v === 'schlaeft') insBett(q); }
    else if (k === 'chaos' && G.schau) { G.schau.chaos = klemme(G.schau.chaos + v); aus.push([`Chaos ${v > 0 ? '+' : '−'}${Math.abs(v)}`, v < 0]); }
    else if (k === 'sek' && G.schau) { G.schau.rest += v; aus.push([`${v} Sekunden`, v > 0]); }
  }
  return [...aus, ...gemeinsam];
}
// Jeder Paarmoment trainiert euch beide und klingt nach. Regeln in daten/beziehung.js. Liefert Zeilen für die Anzeige
export function paarLernen(v) {
  const S = G.S, m = zwei.moment; if (!(v >= m.ab)) return []; const punkte = (l) => l.find(([ab]) => v >= ab)[1], du = punkte(m.du), er = Math.min(punkte(m.er), Math.max(0, m.erProTag - S.tag.paarXp));
  S.nachklang = klemme(S.nachklang + v * m.nachklang); lerne('beziehung', du); const aus = [[`${skills.beziehung.name} +${du}`, true]];
  if (er) { S.tag.paarXp += er; lerne('partner:aufmerksam', er); aus.push([`${S.partner.name}: ${partnerSkills.aufmerksam.name} +${er}`, true]); } return aus;
}
// ---- Geschwister. Alles über einzelne Kinder steht in js/kinder.js
export const babyAlter = (b, S = G.S) => Math.max(0, S.kap - b.seit);
export const babyLaeuft = (b) => stufeBei(alterVon(b)) >= 5;
export const babyBedarf = bedarfVon;
// Erster Tag, der mindestens neun Monate entfernt ist. 0 = vor der Einschulung wird das nichts mehr
export function geburtKap(S = G.S) {
  const m = (i) => tagDaten({ ...S, kap: i }).monat, ziel = m(S.kap) + cfg.zweites.monate; for (let i = S.kap + 1; i < S.plan.length; i++) if (m(i) >= ziel && !tagDaten({ ...S, kap: i }).fest) return i; return 0;
}
// Kann gerade ein weiteres Kind unterwegs sein?
export function platzFuerKind(S = G.S, K = G.kapitel) {
  const z = cfg.zweites; return S.babys.length < z.max && !S.babyAb && K.stufe >= z.abKapitel && K.stufe <= z.bisKapitel && geburtKap(S) > 0 && S.babys.every((b) => babyAlter(b, S) >= z.abstand);
}
// Ein Moment zu zweit nach langer Durststrecke: Manchmal reicht einer.
export function paarMoment(v) {
  const S = G.S, d = cfg.zweites.durst; if (v < d.moment) return false; const lang = S.paarNull >= d.stunden; S.paarNull = 0;
  if (!lang || !G.kapitel || !platzFuerKind() || Math.random() >= d.chance) return false; S.flags.funke = true; return true;
}
// Übersprungene Zeit kostet halb so viel wie erlebte
export function vergeht(min, kapitel = G.kapitel) {
  const S = G.S, h = min / 60;
  S.min += min;
  if (kapitel) for (const q of dabei()) for (const k in q.k) q.k[k] = klemme(q.k[k] - q.bedarf(k) * h * 0.5);
  for (const k in S.b) S.b[k] = klemme(S.b[k] - cfg.verlust[k] * verlustFaktor(k) * h * 0.5);
}
export const uhr = (m) => { m = Math.floor(m) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0'); };
export const minuten = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
