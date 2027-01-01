// Der Haufen im Suchspiel, ohne Bild und Ton, damit Tests prüfen können: Das Gesuchte ist anfangs verdeckt, aber immer zu finden.
// teile = [{ i: Icon, x, y, g: Größe, ziel? }], das Oberste zuletzt. Maße in Spielpixeln (170 x 132).
import { iconDeckt } from './icons.js';
export const regeln = { verdeckt: 0.08, sichtbarGenug: 0.3, finger: 2.5, abstandWurf: 18 }; // Was die Spürnase leichter macht, steht in js/wirkung.js
const zelle = (q, x, y) => [Math.floor((x - q.x) / q.g + 5), Math.floor((y - q.y) / q.g + 5)];
export const trifft = (q, x, y) => iconDeckt(q.i, ...zelle(q, x, y));
// Welche Punkte des Gesuchten liegen gerade frei?
export function freiePunkte(teile) {
  const n = teile.findIndex((q) => q.ziel), z = teile[n], alle = []; for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) if (iconDeckt(z.i, i, j)) alle.push([z.x + (i - 4.5) * z.g, z.y + (j - 4.5) * z.g]);
  const frei = alle.filter(([x, y]) => !teile.some((q, k) => k > n && trifft(q, x, y))); return { frei, anteil: frei.length / alle.length };
}
const rund = (r, zufall) => { const w = zufall() * 6.3, d = Math.sqrt(zufall()) * r; return [83 + Math.cos(w) * d * 1.45, 74 + Math.sin(w) * d]; };
export function haufen(ziel, kram, alles, zufall = Math.random) {
  const nimm = () => alles[Math.floor(zufall() * alles.length)], [x, y] = rund(24, zufall), teile = [{ i: ziel, x, y, g: 1.5, ziel: true }];
  const deckel = () => teile.push({ i: nimm(), x: x - 5 + zufall() * 10, y: y - 5 + zufall() * 10, g: 2.5 });
  for (let i = 0; i < 4; i++) deckel(); // deckt das Gesuchte zu
  while (teile.length < kram) { const [a, b] = rund(38, zufall); teile.push({ i: nimm(), x: a, y: b, g: 2 + zufall() * 0.7 }); }
  for (let n = 0; n < 12 && freiePunkte(teile).anteil > regeln.verdeckt; n++) deckel(); // manche Dinge haben Löcher
  return teile;
}
// Was liegt unter dem Finger? Schaut das Gesuchte weit genug heraus, zählt auch knapp daneben. null = nichts
export function greife(teile, x, y, finger = regeln.finger) {
  const { frei, anteil } = freiePunkte(teile), ziel = teile.find((q) => q.ziel), oben = teile.findLast((q) => trifft(q, x, y));
  if (oben === ziel || (anteil >= regeln.sichtbarGenug && frei.some(([a, b]) => Math.hypot(a - x, b - y) <= finger + 1))) return ziel;
  return oben || teile.findLast((q) => !q.ziel && Math.abs(q.x - x) < q.g * 4.4 && Math.abs(q.y - y) < q.g * 4.4) || null;
}
// Wohin das Kind etwas dazuwirft: überallhin, nur nicht wieder auf das Gesuchte
export function wurf(teile, zufall = Math.random) { const z = teile.find((q) => q.ziel); let p; do p = rund(38, zufall); while (Math.hypot(p[0] - z.x, p[1] - z.y) < regeln.abstandWurf); return p; }
