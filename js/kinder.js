// Alle Kinder der Familie, gleichberechtigt: jedes mit eigenem Alter, Ort, Bedürfnissen, Bett, Kita und Schule.
// Das erste Kind steht im Spielstand aus historischen Gründen direkt in S (S.kind, S.k, S.kindOrt ...), die anderen in S.babys.
// Kind ist die gemeinsame Sicht auf beide. Wer mit "einem Kind" arbeitet, nimmt diese Klasse und nicht S direkt.
import cfg from '../daten/einstellungen.js';
import kapitel, { festtage } from '../daten/kapitel.js';
import { eigenschaften } from '../daten/charaktere.js';
import { phasen, wandel } from '../daten/geschwister.js';
import { G, faktor } from './zustand.js';
import { entlastung } from './familienwerte.js';

// ---- Alter
// Wie viele Monate das erste Kind an Tag i des Plans alt ist. 'm84' = Tag nach seiner Einschulung, mit 84 Monaten
export function monatAn(i, S = G.S) {
  const id = S.plan[i]; if (/^m\d+$/.test(id)) return Number(id.slice(1)); if (/^\d+$/.test(id)) return kapitel[Number(id) - 1].monat;
  return festtage[id]?.monat ?? monatAn(i - 1, S);
}
const GEBURT = kapitel[0].monat;
// Ein Geschwisterkind kommt so alt zur Welt, wie das erste an Tag 1 war
export const alterVon = (b, S = G.S) => Math.max(0, monatAn(S.kap, S) - monatAn(Math.min(b.seit, S.kap), S)) + GEBURT;
// Alter in Monaten -> Kapitelstufe 1 bis 13
export const stufeBei = (monat) => Math.max(1, kapitel.findLastIndex((k) => k.monat <= monat) + 1);
export function alterText(m) {
  if (m < 1.5) return '14 Tage'; if (m < 12) return `${Math.floor(m)} Monate`; const j = Math.floor(m / 12); return `${j}${m % 12 >= 5.5 ? '½' : ''} ${j === 1 && m % 12 < 5.5 ? 'Jahr' : 'Jahre'}`;
}

export class Kind {
  constructor(nr) { this.nr = nr; } // 0 = das erste, 1 und 2 = Geschwister
  get b() { return this.nr ? G.S.babys[this.nr - 1] : null; }
  get figur() { return this.b || G.S.kind; }
  get name() { return this.figur.name; }
  get k() { return (this.b || G.S).k; } set k(v) { (this.b || G.S).k = v; }
  get ort() { return this.b ? this.b.ort : G.S.kindOrt; } set ort(v) { if (this.b) this.b.ort = v; else G.S.kindOrt = v; }
  get bis() { return this.b ? this.b.bis : G.S.kindBis; } set bis(v) { if (this.b) this.b.bis = v; else G.S.kindBis = v; }
  get imBett() { return this.b ? this.b.imBett : G.S.imBett; } set imBett(v) { (this.b || G.S).imBett = v; }
  get kita() { return (this.b || G.S).kita; } set kita(v) { (this.b || G.S).kita = v; }
  get kxp() { return (this.b || G.S).kxp; }
  get monat() { return this.b ? alterVon(this.b) : G.kapitel.monat; }
  get stufe() { return this.b ? stufeBei(this.monat) : G.kapitel.stufe; }
  get daten() { return this.b ? kapitel[this.stufe - 1] : G.kapitel; }
  get alter() { return this.b ? alterText(this.monat) : G.kapitel.alter; }
  get laeuft() { return this.daten.kind === 'laeuft'; }
  get eigen() { return this.b ? this.b.eigen || [] : G.S.eigen; }
  bedarf(k) { return this.b ? bedarfVon(this.b, k) : G.kapitel.bedarf[k] * faktor('bedarf', k) * last(); }
  // Was der Alltag als "schon passiert" kennt (daten/alltag.js, erschwert.wenn). Beim ersten Kind kommt das aus seinen Quests
  get merkmale() { return this.nr ? { liegestreik: this.stufe >= 4 } : G.S.flags; }
  // Passt es gerade auf sich selbst auf, weil es mit Geschwistern spielt?
  get spielt() { const s = G.S.spiel; return this.ort === 'dabei' && !!s?.id && s.wer.includes(this.nr); }
  // Hat {partner} es gerade übernommen? Siehe js/team.js
  get betreut() { return this.ort === 'dabei' && !!G.S.team?.wer.includes(this.nr) && G.partnerDa(); }
  get alarm() { return !!G.S.alarm?.wer.includes(this.nr); } // schreit gerade und steckt andere an, siehe js/geschwister.js
  get schreit() { return this.ort === 'dabei' && !this.betreut && Object.entries(this.k).some(([k, v]) => v <= 5 && this.daten.bedarf[k]); }
  // Wohin geht es heute? 'kita' | 'schule' | '' = nirgends
  get einrichtung() {
    const K = G.kapitel; if (!K.kita) return ''; if (!this.nr) return K.schule ? 'schule' : 'kita';
    const st = this.stufe; return st >= 13 ? this.monat > kapitel[12].monat + 1 ? 'schule' : '' : st >= 5 ? 'kita' : '';
  }
}
const SICHT = [0, 1, 2, 3].map((n) => new Kind(n));
export const kindNr = (n) => SICHT[n];
export const kinder = (S = G.S) => SICHT.slice(0, 1 + (S.babys?.length || 0));
// Mehrere Kinder brauchen zusammen viel mehr als eines, aber nicht ganz doppelt so viel: Manches macht man in einem Aufwasch
// Ein starkes Familienband federt ab (js/familienwerte.js)
export const last = (S = G.S) => cfg.zweites.last[S.babys.length] * (S.babys.length ? entlastung() * lage().last : 1);
// Es wird nie besser, nur anders: Was gerade leichter und was schwerer ist, hängt an den beiden Jüngsten
export const familienPhase = () => { const l = kinder(); return l.length < 2 ? 0 : Math.max(1, phase(l.at(-2), l.at(-1))); };
export const lage = () => wandel[Math.max(0, familienPhase() - 1)];
export const bedarfVon = (b, k) => (kapitel[stufeBei(alterVon(b)) - 1].bedarf[k] || 0) * (b.eigen || []).reduce((f, e) => f * (eigenschaften[e].bedarf?.[k] ?? 1), 1) * last();

// ---- Wer ist wo?
export const dabei = () => kinder().filter((q) => q.ort === 'dabei');
export const umDich = () => dabei().filter((q) => !q.spielt && !q.betreut); // brauchen dich wirklich: spielen nicht gerade zusammen und sind nicht bei {partner}
export const alleImBett = () => kinder().every((q) => q.imBett);
export const schlaefer = () => kinder().filter((q) => q.ort === 'schlaeft');
// Die Lage der ganzen Familie in einem Wort, mit denselben Werten wie kindOrt. 'spielt' = alle, die da sind, sind beschäftigt oder bei {partner}
export function familienOrt() {
  const o = kinder().map((q) => q.ort); if (umDich().length) return 'dabei'; if (o.includes('dabei')) return 'spielt';
  return o.includes('schlaeft') ? 'schlaeft' : o.includes('partner') ? 'partner' : 'kita';
}
// In welcher Phase stecken zwei Geschwister? 1 bis 5 nach dem Alter des Kleinen, 0 = das Große ist selbst noch zu klein
export const phase = (a, b) => phasen.findLastIndex((p) => b.monat >= p.ab && a.monat >= p.gross) + 1;
// Alle Paare [großes, kleines] unter diesen Kindern
export const paare = (l = kinder()) => l.flatMap((a, i) => l.slice(i + 1).map((b) => [a, b]));
// Abends im Bett. Die Bettzeit der Familie zählt ab dem letzten Kind
export function insBett(q) { const S = G.S; q.ort = 'schlaeft'; q.imBett = true; q.bis = 9999; if (alleImBett()) S.tag.bettUm ||= Math.round(S.min); }

// ---- Im Blick: um welches Kind geht es gerade? Bestimmt {kind} in Texten, kind:-Skills und wohin Wirkungen gehen.
// G.fokus = Nummer des Kindes oder 'alle' (alle, die gerade dabei sind). Ohne Angabe das erste Kind
export const fokusKind = () => { const l = kinder(), f = G.fokus; return typeof f === 'number' && l[f] ? l[f] : f === 'alle' ? umDich()[0] || dabei()[0] || l[0] : l[0]; };
export const fokusKinder = () => { if (G.fokus !== 'alle') return [fokusKind()]; const l = dabei(); return l.length ? l : [kindNr(0)]; };
export async function mitFokus(f, tu) { const alt = G.fokus; G.fokus = f; try { return await tu(); } finally { G.fokus = alt; } }
// Die zwei, um die es unter Geschwistern geht: [großes, kleines]. G.paar setzt js/geschwister.js
export function paar() {
  const l = kinder(), p = G.paar; if (l.length < 2) return [l[0], l[0]]; if (p && l[p[0]] && l[p[1]]) return [l[p[0]], l[p[1]]];
  const f = typeof G.fokus === 'number' ? G.fokus : 0; return f && l[f] ? [l[f - 1], l[f]] : [l[0], l.at(-1)];
}

// ---- Nach der Einschulung des ersten Kindes: Tage, an denen für die Kleinen Großes ansteht
const MEILEN = [12, 24, 36, 60];
export function spaetereTage(S = G.S) {
  const ende = monatAn(S.plan.length - 1, S), schule = [], rest = [];
  for (const b of S.babys) { const g = monatAn(b.seit, S); schule.push(Math.ceil(g + 72)); for (const m of MEILEN) rest.push(Math.ceil(g + m)); }
  const aus = [...new Set(schule)].filter((m) => m > ende); for (const m of rest) if (m > ende + 3 && aus.every((x) => Math.abs(x - m) >= 6)) aus.push(m);
  return aus.sort((a, b) => a - b).map((m) => 'm' + m);
}
// Kommt an diesem Tag ein Geschwisterkind in die Schule?
export const schulkind = (S, i = S.kap) => S.babys.findIndex((b) => { const g = monatAn(b.seit, S); return monatAn(i, S) >= g + 72 && monatAn(i - 1, S) < g + 72; });
