// Spielt Quest-Szenen ab. Wird für Sonderquests und für Ereignisse auf den Schauplätzen benutzt.
import quests from '../daten/quests/index.js';
import { G, level, bekannt, skillName, chance, lerne, wirke, fuelle, herz } from './zustand.js';
import { dialog, blende, melde } from './ui.js';
import { regeln } from '../daten/herz.js';
import { filmId } from './film.js';
import { minispiel } from './minispiele.js';
import { ton } from './ton.js';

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
  const szenen = { start: { text, optionen: wege.map(([t, skill, wert], i) => ({ text: t, probe: [skill, wert], dann: 'ja' + i, sonst: 'nein' + i })) } };
  wege.forEach(([, , , ja, nein], i) => { szenen['ja' + i] = { text: ja, effekt: w.gut, ende: 'gut' }; szenen['nein' + i] = { text: nein, effekt: w.schlecht, ende: 'schlecht' }; }); return szenen;
}
// Führt eine Option aus und liefert die nächste Szene
export async function waehle(o) {
  if (o.effekt) wirke(o.effekt);
  let ok = true;
  if (o.probe) {
    const c = chance(o.probe), neu = !bekannt(o.probe[0]); ok = Math.random() < c;
    lerne(o.probe[0], ok ? 2 : 1); if (!neu) ton(ok ? 'gut' : 'schlecht');
  } else if (o.spiel) { const l = o.skill ? level(o.skill) : 1; ok = await minispiel(fuelle(o.text), o.spiel, l, o.skill); if (o.skill) lerne(o.skill, ok ? 3 : 1); }
  else if (o.schauplatz) ok = (await haken.schauplatz(o.schauplatz)) === 'gut';
  return ok ? o.dann : o.sonst;
}
// Rückgabe: Wert von ende oder 'offen', wenn erst ein Ort erreicht werden muss
export async function spieleSzenen(q, id, icon = 'ausruf') {
  let zuletzt = null;
  for (let schutz = 0; id && schutz < 60; schutz++) {
    const sz = q.szenen[id], chips = sz.effekt ? wirke(sz.effekt) : [];
    if (G.film) { const f = G.film; G.film = null; await filmId(f); }
    if (sz.gehe) { G.S.quest = { id: q.id, szene: id }; return 'offen'; }
    if (sz.banner) { ton('schlecht'); await blende(sz.banner, null, 1900, 'alarm'); }
    if (sz.ende) { await dialog({ titel: q.titel, text: sz.text, chips, icon }); return sz.ende; }
    const o = sz.optionen, i = await dialog({ titel: q.titel, text: sz.text, chips, icon, optionen: o.map((x) => ({ text: x.text, ...beschriftung(x) })) });
    zuletzt = id; id = await waehle(o[i]);
  }
  return zuletzt;
}
export async function starteQuest(id, szene = 'start') {
  const q = alleQuests.get(id), S = G.S; if (!q) return;
  G.halt++;
  try {
    if (szene === 'start') { ton('quest'); S.letzteQuest = S.min; S.quests = S.quests.filter((x) => x.id !== id); }
    S.quest = null;
    const e = await spieleSzenen(q, szene);
    if (e === 'offen') { const sz = q.szenen[S.quest.szene]; melde('quest', 'Neues Ziel', sz.hinweis); return e; }
    if (!S.fertig.includes(id)) S.fertig.push(id);
    S.letzteQuest = S.min; S.gesamt.quests++;
    if (e === 'gut') { S.tag.gut++; herz(regeln.questGut); melde('gut', 'Quest erfüllt', q.titel); } else if (e === 'schlecht') melde('schlecht', 'Ging schief', `${q.titel}. Aber du hast was gelernt.`);
    return e;
  } finally { G.halt--; }
}
export const questZiel = () => { const q = G.S.quest && alleQuests.get(G.S.quest.id), s = q?.szenen[G.S.quest.szene]; return s?.gehe ? s : null; };
export const ankunft = () => { const s = questZiel(); return starteQuest(G.S.quest.id, s.dann); };
