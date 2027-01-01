// Besondere Tage: wird es heute Schnee oder Schwimmbad? Inhalte und Stellschrauben in daten/besonders.js.
import { regeln as r, sommerlich, schneemorgen, badmorgen } from '../daten/besonders.js';
import { G, klemme, level } from './zustand.js';
import { dialog, melde } from './ui.js';
import { ton } from './ton.js';

export function schneeChance(S = G.S, K = G.kapitel) {
  const q = r.schnee, n = S.gesamt.schnee; if (K.stufe < q.ab || K.stufe > q.bis || n >= q.hoechstens) return 0;
  if (K.fest) return K.fest === 'weihnachten' ? n ? q.nochmal : 1 : 0; // weiße Weihnacht, falls es bis dahin nie geschneit hat
  return n ? q.nochmal : K.stufe >= q.spaetAb ? q.spaet : q.chance;
}
// Nur wer mutig, organisiert oder entspannt genug ist, kommt auf die Idee
export function badChance(S = G.S, K = G.kapitel) {
  const q = r.bad, l = q.skills.map((k) => level(k)); if (K.fest || K.stufe < q.ab || K.stufe > q.bis || S.gesamt.bad >= q.hoechstens || Math.max(...l) < q.level) return 0;
  return klemme(q.chance + l.reduce((n, x) => n + Math.max(0, x - q.level), 0) * q.proLevel, 0, q.max);
}
export function auslosen() { const S = G.S, art = Math.random() < schneeChance() ? 'schnee' : Math.random() < badChance() ? 'bad' : ''; S.tag.sonder = art; if (art) S.gesamt[art]++; return art; }
export const schneit = (S = G.S) => S?.tag?.sonder === 'schnee';
export const passtZumWetter = (art, id) => !schneit() || !sommerlich[art].includes(id);
export async function morgen() {
  const S = G.S; if (!S.tag.sonder) return; const d = schneit() ? schneemorgen : badmorgen; ton('aufstieg');
  await dialog({ titel: d.titel, text: d.text || (G.kapitel.stufe < 5 ? d.baby : d.gross), icon: schneit() ? 'flocke' : 'seepferd', optionen: [{ text: d.knopf }] }); melde('info', d.titel, d.tipp, 6000);
}
