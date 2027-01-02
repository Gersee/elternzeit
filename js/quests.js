// Spielt Quest-Szenen ab. Wird für Sonderquests und für Ereignisse auf den Schauplätzen benutzt.
import { nachAuftritt } from './hausgast.js';
import quests from '../daten/quests/index.js';
import { G, nachspielLeer, zufall, level, bekannt, skillName, chance, lerne, wirke, fuelle, herz } from './zustand.js';
import { dialog, blende, melde } from './ui.js';
import { regeln } from '../daten/herz.js';
import { filmId, film, absurdFilm } from './film.js';
import { minispiel } from './minispiele.js';
import { ton } from './ton.js';
import { mitFokus, kinder } from './kinder.js';
import nachspiele, { regeln as nachRegeln } from '../daten/nachspiele.js';

export const alleQuests = new Map(quests.map((q) => [q.id, q]));
const haken = { schauplatz: null };
export const setzeSchauplatz = (f) => { haken.schauplatz = f; };

function beschriftung(o) {
  if (o.probe) {
    if (!bekannt(o.probe[0])) return { zusatz: '??? Unbekannter Skill' };
    const c = Math.round(chance(o.probe) * 100);
    return { zusatz: `${skillName(o.probe[0])} Level ${level(o.probe[0])}, ${c} %`, zusatzArt: c < 40 ? 'riskant' : c > 69 ? 'sicher' : '' };
  }
  if (o.spiel) return { zusatz: `Geschicklichkeit${o.skill && bekannt(o.skill) ? `, ${skillName(o.skill)} Level ${level(o.skill)}` : ''}` };
  if (o.schauplatz) return { zusatz: 'Schauplatz: Hier wird es ernst' };
  return {};
}
// Baut aus [Antwort, Skill, Wert, klappt, klappt nicht] spielbare Szenen
export function situationSzenen(text, wege, w) {
  const szenen = { start: { text, optionen: wege.map(([t, skill, wert], i) => ({ text: t, ...(wert?.art ? { spiel: wert, skill } : { probe: [skill, wert] }), dann: 'ja' + i, sonst: 'nein' + i })) } };
  wege.forEach(([, , , ja, nein, extra], i) => { szenen['ja' + i] = { text: ja, effekt: extra ? { ...w.gut, ...extra } : w.gut, ende: 'gut' }; szenen['nein' + i] = { text: nein, effekt: w.schlecht, ende: 'schlecht' }; }); return szenen;
}
// Führt eine Option aus und liefert die nächste Szene
export async function waehle(o) {
  if (o.effekt) wirke(o.effekt);
  let ok = true;
  if (o.probe) {
    const c = chance(o.probe), neu = !bekannt(o.probe[0]); ok = Math.random() < c;
    lerne(o.probe[0], ok ? 2 : 1); if (!neu) ton(ok ? 'gut' : 'schlecht');
  } else if (o.spiel) { const l = o.skill ? level(o.skill) : 1; ok = await minispiel(fuelle(o.text), o.spiel, l, o.skill); if (o.skill) lerne(o.skill, (o.punkte || [3, 1])[ok ? 0 : 1]); }
  else if (o.schauplatz) ok = (await haken.schauplatz(o.schauplatz)) === 'gut';
  return ok ? o.dann : o.sonst;
}
let letzteSzene = ''; // die Endszene, mit der die Quest gerade ausgegangen ist
// Rückgabe: Wert von ende oder 'offen', wenn erst ein Ort erreicht werden muss
export async function spieleSzenen(q, id, icon = 'ausruf') {
  let zuletzt = null; letzteSzene = '';
  for (let schutz = 0; id && schutz < 60; schutz++) {
    const sz = q.szenen[id], chips = sz.effekt ? wirke(sz.effekt) : [];
    if (G.film) { const f = G.film; G.film = null; await filmId(f); }
    if (sz.gehe) { G.S.quest = { id: q.id, szene: id }; return 'offen'; }
    if (sz.banner) { ton('schlecht'); await blende(sz.banner, null, 1900, 'alarm'); }
    if (sz.ende) { letzteSzene = id; await dialog({ titel: q.titel, text: sz.text, chips, icon }); return sz.ende; }
    const o = sz.optionen, i = await dialog({ titel: q.titel, text: sz.text, chips, icon, optionen: o.map((x) => ({ text: x.text, ...beschriftung(x) })) });
    zuletzt = id; id = await waehle(o[i]);
  }
  return zuletzt;
}
// wer: Nummer des Kindes, um das es geht (js/kinder.js). Ohne Angabe das aus dem Tagesplan, sonst das erste
export async function starteQuest(id, szene = 'start', wer = G.S.quests.find((x) => x.id === id)?.wer ?? 0) {
  const q = alleQuests.get(id), S = G.S; if (!q) return; if (!kinder()[wer]) wer = 0;
  const paar = G.paar; G.paar = wer ? [wer - 1, wer] : null; try { return await mitFokus(wer, () => ablauf(q, id, szene, wer)); } finally { G.paar = paar; }
}
async function ablauf(q, id, szene, wer) {
  const S = G.S; G.halt++;
  try {
    if (szene === 'start') { ton('quest'); S.letzteQuest = S.min; S.quests = S.quests.filter((x) => x.id !== id); }
    if (q.unmoeglich && !S.absurd.includes(id)) S.absurd.push(id);
    if (q.unmoeglich && szene === 'start') {
      const f = absurdFilm(id); if (!f) await blende('Absurde Situation', ['Für andere absurd, für Eltern normal', q.satz], 3800, 'absurd');
      else { S.tag.film = 1; if (!await film(f)) { ton('tusch'); await blende('Absurde Situation', 'Für andere absurd, für Eltern normal', 2000, 'absurd knall'); } }
    }
    S.quest = null;
    const e = await spieleSzenen(q, szene, q.icon);
    if (e === 'offen') { if (wer) S.quest.wer = wer; const sz = q.szenen[S.quest.szene]; melde('quest', 'Neues Ziel', sz.hinweis); return e; }
    const l = wer && /^g_/.test(id) ? S.babys[wer - 1].fertig : S.fertig; if (!l.includes(id)) l.push(id); // eigene Meilensteine zählen für jedes Kind einzeln
    if (q.unmoeglich && letzteSzene) { S.ausgang[id] = [letzteSzene, wer]; S.nachspiel = { id, um: S.min + zufall(...nachRegeln.nach) }; }
    S.letzteQuest = S.min; S.gesamt.quests++;
    if (e === 'gut') { S.tag.gut++; herz(regeln.questGut); melde('gut', 'Quest erfüllt', q.titel); } else if (e === 'schlecht') melde('schlecht', 'Ging schief', `${q.titel}. Aber du hast was gelernt.`);
    if (q.gast) await nachAuftritt(id, e);
    return e;
  } finally { G.halt--; }
}
// Das Nachspiel einer absurden Situation: [Text, Wirkung] zur Endszene, und der Auftritt später am Tag
export const folgeVon = (id, szene) => nachspiele[id]?.[szene] || nachspiele[id]?.sonst;
export async function nachspiel() {
  const S = G.S, id = S.nachspiel.id, [szene, wer] = S.ausgang[id] || []; S.nachspiel = nachspielLeer(); const f = folgeVon(id, szene); if (!f) return;
  await mitFokus(kinder()[wer] ? wer : 0, async () => { ton('quest'); await dialog({ titel: nachRegeln.titel, text: f[0], chips: wirke(f[1]), icon: alleQuests.get(id).icon }); }); S.letzteQuest = S.min;
}
export const questZiel = () => { const q = G.S.quest && alleQuests.get(G.S.quest.id), s = q?.szenen[G.S.quest.szene]; return s?.gehe ? s : null; };
export const ankunft = () => { const s = questZiel(); return starteQuest(G.S.quest.id, s.dann, G.S.quest.wer || 0); };
