// Ein Tag Besuch: Aus den Auftritten in daten/hausgast.js werden hier Quests, fünf je Gast. Texte und Regeln stehen dort.
// Eine Quest heißt hg_<gast>_<auftritt>. gast: true = gehört zum Besuchstag und kommt nie aus dem Vorrat
import gaeste from '../hausgast.js';
const szenen = ({ text, wege }) => {
  const s = { start: { text, optionen: wege.map((w, i) => w.length === 4 ? { text: w[0], dann: 'ja' + i } : { text: w[0], ...(w[2].art ? { spiel: w[2], skill: w[1] } : { probe: [w[1], w[2]] }), dann: 'ja' + i, sonst: 'nein' + i }) } };
  wege.forEach((w, i) => {
    if (w.length === 4) s['ja' + i] = { text: w[1], effekt: w[2], ende: w[3] };
    else { s['ja' + i] = { text: w[3], effekt: w[5], ende: 'gut' }; s['nein' + i] = { text: w[4], effekt: w[6], ende: 'schlecht' }; }
  }); return s;
};
export default gaeste.flatMap((g) => Object.entries(g.szenen).map(([auftritt, a]) => ({ id: `hg_${g.id}_${auftritt}`, titel: a.titel, icon: g.icon, ausloeser: 'zeit', gast: true, ...(auftritt === 'vormittag' && { ohneKind: true }), szenen: szenen(a) })));
