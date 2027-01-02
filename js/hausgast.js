// Ein Tag Besuch: auslosen, vorstellen, in der Wohnung herumlaufen und dazwischenreden, helfen, verabschieden. Wer kommt und was gesagt wird, steht in daten/hausgast.js.
import gaeste, { regeln as r, texte } from '../daten/hausgast.js';
import { G, klemme, wahl, wirke, lerne, vergeht, herz, hausgast, gastLeer, speichern, fuelle } from './zustand.js';
import { dabei } from './kinder.js';
import { dialog, el } from './ui.js';
import { konfetti } from './anzeigen.js';
import { malen } from './figureditor.js';
import { gastWeg } from './film.js';
import { iconEl } from './icons.js';
import { ton, vibriere, musik } from './ton.js';

const wirkeStill = (b, n) => { G.S.b[b] = klemme(G.S.b[b] + n); }, zwischen = ([a, b]) => a + Math.random() * (b - a);
export const gastDa = () => G.S?.gast?.stand === 1 && G.kapitel?.fest === 'hausgast';
// Am Morgen des Besuchstags, vor tagDaten
export function auslosen(S = G.S) { if (S.plan[S.kap] === 'hausgast' && !S.gast.stand) S.gast = { ...gastLeer(), id: (hausgast(S) || wahl(gaeste)).id, stand: 1 }; }
export const wutMal = () => gastDa() ? r.wut : 1, streitPlus = () => gastDa() ? r.streit : 0;

// Die Karte: erst nur ein Schatten in der Tür, dann steht er da
export function karte(g, fest = false) {
  const v = g.vorstellung, c = el('canvas', { width: 24, height: 32, class: 'gastbild', role: 'img', 'aria-label': g.name }); malen(c, g.figur);
  return el('div', { class: 'gastkarte' + (fest ? ' fest' : '') }, fest ? null : konfetti(40), el('div', { class: 'buehne' }, el('div', { class: 'strahlen', 'aria-hidden': 'true' }), c),
    el('div', { class: 'gastname' }, el('h3', {}, g.name), el('p', {}, v.art)), el('blockquote', {}, fuelle(`„${v.spruch}“`)),
    el('div', { class: 'gastwerte' }, v.werte.map(([n, w]) => { const b = el('b'); b.style.width = Math.min(10, w) * 10 + '%'; return el('div', {}, el('span', {}, n), el('em', {}, `${w}/10`), el('i', { class: 'xp', 'aria-hidden': 'true' }, b)); })),
    el('div', { class: 'gastbilanz' }, [['herz', texte.bringt, v.bringt], ['ausruf', texte.kostet, v.kostet]].map(([i, t, s]) => el('p', {}, iconEl(i, 28), el('span', {}, el('b', {}, t + ': '), s)))));
}
export async function stelleVor() { const g = hausgast(); if (!g) return; ton('tusch'); vibriere([40, 60, 120]); await dialog({ titel: texte.karte, icon: 'glocke', art: 'feier', inhalt: el('div', {}, karte(g), el('p', { class: 'gastbleibt' }, texte.bleibt)), optionen: [{ text: texte.knopf }] }); }

// Läuft durch die Wohnung wie der Partner und redet. R und sag kommen aus spiel.js
export function beginne(R, k) { const o = k.orte.sofa; R.gast = { x: o.x, y: o.y + 8, weg: [], t: 4, r: 0, geht: false, um: G.S.min + zwischen(r.redet) }; }
export function tick(dt, R, k, sag) {
  if (!gastDa()) { R.gast = null; return; } if (!R.gast) beginne(R, k); const Q = R.gast, S = G.S; Q.geht = false; Q.t -= dt;
  if (Q.weg.length) { const [a, b] = Q.weg[0], l = Math.hypot(a - Q.x, b - Q.y); if (l < 2) Q.weg.shift(); else { const v = 36 * dt; Q.x += (a - Q.x) / l * Math.min(l, v); Q.y += (b - Q.y) / l * Math.min(l, v); Q.geht = true; Q.r = Math.abs(a - Q.x) > Math.abs(b - Q.y) ? (a > Q.x ? 3 : 2) : b > Q.y ? 0 : 1; } }
  else if (Q.t <= 0) { Q.t = 7 + Math.random() * 10; const z = k.orte[wahl(['sofa', 'sofa', 'herd', 'kaffeemaschine', 'schreibtisch', 'kinderbett'])]; Q.weg = k.weg(Q.x, Q.y, z.x, z.y) || []; }
  if (S.min < Q.um) return; Q.um = S.min + zwischen(r.redet); if (!R.drin || R.pause || S.alarm.art) return;
  sag(wahl(hausgast().saetze), Q, 4.2); wirkeStill('ruhe', r.ruhe); wirkeStill('freunde', r.freunde);
}
export async function menue() {
  const S = G.S, g = hausgast(), frei = (k) => (S.sperre[k] || 0) <= S.min, hilfeZu = !frei('gast_hilfe') ? texte.schonGeholfen : g.hilfe.mitKind && !dabei().length ? '{kind} ist gerade nicht da' : '';
  const i = await dialog({ titel: g.name, text: texte.menue, icon: g.icon, optionen: [{ text: texte.zuhoeren, zusatz: frei('gast_reden') ? `${r.reden.minuten} Minuten` : texte.schonGeredet, aus: !frei('gast_reden') }, { text: g.hilfe.text, zusatz: hilfeZu || 'Einmal heute', aus: !!hilfeZu }, { text: texte.gehen }] });
  if (i === 0) { S.sperre.gast_reden = S.min + r.reden.sperre; const t = g.reden[S.flags.gast_geredet ? 1 : 0]; S.flags.gast_geredet = true; vergeht(r.reden.minuten); lerne('haltung', 1); await dialog({ titel: g.name, text: t, icon: 'reden', chips: wirke(r.reden.effekt) }); }
  else if (i === 1) { S.sperre.gast_hilfe = 9999; ton('gut'); await dialog({ titel: g.name, text: g.hilfe.gut, icon: g.icon, chips: wirke(g.hilfe.effekt) }); }
  speichern();
}
// Nach jedem Auftritt. Nach dem Abschied ist die Tür zu, und ihr seid wieder unter euch
export async function nachAuftritt(id, e) { if (!gastDa()) return; if (id.endsWith('_abschied')) return verabschiedet(); if (e === 'gut') G.S.gast.gut = klemme(G.S.gast.gut + 1, 0, 4); }
export async function verabschiedet(wach = true) {
  const S = G.S, g = hausgast(); if (!gastDa()) return; S.gast.stand = 2; S.quests = S.quests.filter((q) => !q.id.startsWith('hg_')); if (!wach) await dialog({ titel: texte.leise[0], text: texte.leise[1], icon: g.icon });
  await gastWeg(); musik('tag'); ton('aufstieg'); const s = r.ende.find((x) => S.gast.gut >= x.ab); herz(s.herz);
  await dialog({ titel: 'Klack', text: s.text, icon: 'paar', chips: wirke(s.effekt), optionen: [{ text: r.knopf }] });
  if (wach) await dialog({ titel: 'Und dann', text: `{kind} steht im Flur, legt den Kopf schief und sagt: ${g.nachher}`, icon: 'herz', optionen: [{ text: '{partner} ansehen. Lachen. Viel zu laut lachen' }] });
}
