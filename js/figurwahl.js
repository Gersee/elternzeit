// Figuren auslosen und umstellen, für den Editor und das Titelbild.
import { kindernamen } from '../daten/charaktere.js';
import { wahl } from './zustand.js';

export const HAUT = ['#f9dcc0', '#f2c49b', '#d9a071', '#b57b50', '#8d5a3b', '#5f3b28'], HAAR = ['#e8c069', '#c9873f', '#a63f24', '#6b4226', '#2b2230', '#b9bec4', '#d66a9c'], OBEN = ['#3d7ea6', '#4d8f35', '#d63f45', '#ffc93c', '#9277c9', '#f58b3c', '#4fb3bf', '#3a3a48'], HOSE = ['#3b4a63', '#5a4a3a', '#2f5147', '#6d5a78', '#22262e'];
export const FRISUR = { kurz: 'Kurz', lang: 'Lang', dutt: 'Dutt', locken: 'Locken', glatze: 'Glatze' }, NAMEN = [['Anna', 'Lena', 'Aylin', 'Sofia', 'Marie', 'Jana'], ['Tom', 'Jonas', 'Emre', 'Paul', 'David', 'Felix']];
export const zufallsFigur = (w) => ({ trinkt: wahl(['kaffee', 'tee']), name: wahl(NAMEN[w ? 0 : 1]), w, haut: wahl(HAUT), haar: wahl(HAAR.slice(0, 5)), frisur: w ? wahl(['lang', 'dutt', 'locken', 'kurz']) : wahl(['kurz', 'locken', 'kurz', 'glatze']), oben: wahl(OBEN), hose: wahl(HOSE), bart: !w && Math.random() < 0.45 });
export const zufallsKind = (a, b) => ({ name: wahl(kindernamen), w: Math.random() < 0.5, haut: wahl([a, b]).haut, haar: wahl([a, b]).haar, frisur: wahl(['kurz', 'lang', 'locken']), oben: wahl(OBEN.slice(0, 7)), hose: wahl(HOSE), bart: false });
// Mama oder Papa umstellen. Selbst eingetippte Namen und das Aussehen bleiben
function umstellen(f, w) { f.w = w; if (NAMEN.flat().includes(f.name)) f.name = wahl(NAMEN[w ? 0 : 1]); if (w) f.bart = false; }
// D = Zustand des Editors: ich, partner, partnerGesehen (Seite war schon offen), partnerFest (Geschlecht selbst gewählt).
// Der Partner hat von sich aus das andere Geschlecht, bis man es selbst festlegt
export function stelleUm(D, wer, w) {
  umstellen(D[wer], w); if (wer === 'partner') { D.partnerFest = true; return; }
  if (D.partnerFest || D.partner.w !== w) return;
  if (D.partnerGesehen) umstellen(D.partner, !w); else D.partner = zufallsFigur(!w);
}
