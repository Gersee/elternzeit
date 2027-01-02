// Zeichnet Szenen mit Zeitplan (daten/kurzfilme.js): Dinge brechen ab, fallen und rollen, Gesichter entgleisen, das Bild zoomt und bebt.
// Maße: x = Pixel neben der Bildmitte (-90 bis 90), h = Pixel über dem Boden. Alles hängt nur an t, dieselbe Sekunde sieht also immer gleich aus.
import { G, fuelle } from './zustand.js';
import { fokusKind } from './kinder.js';
import { figur, augen } from './figuren.js';
import { iconCanvas } from './icons.js';
import andere from '../daten/kinder.js';

// Dinge, für die ein Icon zu klein ist. Ursprung = Boden in der Mitte, v = Wert aus wert: [[t, v], ...]
const T = '#22313a';
const kasten = (p, a, b, w, h, f) => { p(a - 1, b - 1, w + 2, h + 2, T); p(a, b, w, h, f); };
export const FORMEN = {
  tisch: (p) => { kasten(p, -24, -20, 48, 4, '#a8714a'); kasten(p, -21, -15, 3, 15, '#6b4226'); kasten(p, 18, -15, 3, 15, '#6b4226'); },
  stuhl: (p) => { kasten(p, -13, -46, 3, 46, '#a8714a'); kasten(p, 10, -24, 3, 24, '#a8714a'); kasten(p, -10, -24, 20, 4, '#e5706b'); },
  sofa: (p) => { kasten(p, -46, -40, 92, 26, '#4f7fa8'); kasten(p, -46, -18, 92, 15, '#7da7c9'); kasten(p, -52, -28, 8, 26, '#4f7fa8'); kasten(p, 44, -28, 8, 26, '#4f7fa8'); },
  kerze: (p, v, t) => { kasten(p, -2, -14, 4, 14, '#fff6dc'); p(-1, -20 - Math.floor(t * 9) % 2, 2, 5, '#ffc93c'); },
  loch: (p) => { p(-20, -2, 40, 8, '#6b4226'); p(-17, -1, 34, 6, '#2b1d14'); },
  lochrand: (p) => { p(-20, 3, 40, 4, '#8a5a38'); p(-20, 3, 40, 1, '#a8714a'); },
  haufen: (p, v) => { const h = Math.round(v); if (h > 0) { p(-h - 1, -h, h * 2 + 2, h, '#8a5a38'); p(-h + 2, -h - 3, h * 2 - 4, 3, '#a8714a'); } },
  leiter: (p, v) => { const h = Math.round(v); kasten(p, -8, -h, 2, h, '#a8714a'); kasten(p, 6, -h, 2, h, '#a8714a'); for (let i = 6; i < h; i += 9) p(-6, -i, 12, 2, '#a8714a'); },
  toilette: (p, v) => { kasten(p, 4, -46, 14, 26, '#fff'); p(7, -42, 5, 3, '#93a4ab'); kasten(p, -14, -22, 26, 5, '#dfe6e8'); kasten(p, -11, -16, 18, 16, '#fff'); if (v) p(-10, -24, 18, 3, '#4f9fd8'); },
  becken: (p, v) => { kasten(p, -40, -13, 80, 13, '#e5706b'); p(-40, -9, 80, 3, '#ffc93c'); p(-38, -13 - v, 76, 3 + v, '#5cb3dc'); p(-38, -13 - v, 76, 1, '#fff'); },
  flut: (p, v) => { if (v > 0) { p(-200, -v, 400, v + 200, '#5cb3dccc'); for (let i = -200; i < 200; i += 12) p(i, -v - 2, 6, 2, '#fff'); } },
  // Käsescheibe vor dem Gesicht. Durchs große Loch schaut ein Auge: v = Blick von -2 bis 2, 9 = zu, 5 = niemand da
  kaese: (p, v) => { kasten(p, -17, -26, 34, 26, '#ffc93c'); p(-17, -3, 34, 3, '#f58b3c'); for (const [a, b, g] of [[-13, -23, 5], [8, -12, 6], [-12, -10, 4], [9, -23, 4]]) { p(a, b, g, g, '#d99a1c'); p(a + 1, b + 1, g - 1, g - 1, '#b97b10'); } p(-6, -21, 12, 11, '#b97b10'); p(-5, -20, 10, 9, v === 5 ? '#8f5d0a' : v === 9 ? '#f2c49b' : '#fff'); if (v === 5) return; if (v === 9) p(-5, -16, 10, 1, T); else p(-2 + Math.round(v), -18, 4, 5, T); },
  eisblock: (p, v) => { if (v <= 0) return; p(-19, -56, 38, 57, '#9fe0e699'); p(-19, -56, 38, 2, '#fff'); p(-19, -56, 2, 57, '#fff'); p(-12, -48, 3, 14, '#ffffffcc'); p(8, -30, 3, 20, '#ffffffcc'); if (v > 1) { for (const [a, b] of [[-2, -56], [1, -49], [-3, -42], [2, -35], [-1, -28], [3, -21], [-2, -14]]) p(a, b, 2, 8, T); } },
  // Der Mond hat ein Gesicht und tut unschuldig. v = Blick
  mond: (p, v) => { const g = '#ffe9a0'; p(-13, -26, 26, 26, g); p(-16, -23, 32, 20, g); p(-9, -29, 18, 32, g); p(6, -22, 5, 4, '#e8cd78'); p(-12, -9, 4, 3, '#e8cd78'); for (const a of [-6, 4]) { p(a - 1, -17, 5, 5, '#fff'); p(a + 1 + Math.round(v), -15, 2, 3, T); } p(-1, -8, 3, 2, T); },
  // Die Herzanzeige in groß: v = wie voll, 0 bis 1
  herz: (p, v) => {
    const Z = ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...'], g = 5, voll = Math.round(v * 35); Z.forEach((z, j) => [...z].forEach((c, i) => { if (c === '#') p(-21 + i * g, j * g - 36, g + 2, g + 2, T); }));
    Z.forEach((z, j) => [...z].forEach((c, i) => { if (c !== '#') return; const oben = Math.max(0, Math.min(g, 35 - voll - j * g)); const b = g + (z[i + 1] === '#' ? 1 : 0), h = g + (Z[j + 1]?.[i] === '#' ? 1 : 0); p(-20 + i * g, j * g - 35, b, h, '#8b7f9a'); if (oben < g) p(-20 + i * g, j * g - 35 + oben, b, h - oben, '#e5484d'); })); p(-12, -28, 5, 5, v > 0.8 ? '#ffb3bd' : '#a79cb5');
  },
  haeufchen: (p, v) => { kasten(p, -7, -5, 14, 5, '#8a5a38'); kasten(p, -5, -9, 10, 4, '#a8714a'); p(-3, -12, 6, 3, '#a8714a'); p(0, -14, 2, 2, '#a8714a'); p(-3, -7, 2, 2, '#fff'); p(2, -7, 2, 2, '#fff'); if (v) { p(8, -12, 2, 6, '#8a5a38'); p(9, -15, 2, 3, '#a8714a'); } },
  // Der Zettel rollt sich ab: v = Länge
  zettel: (p, v) => { const h = Math.round(v); kasten(p, -12, 0, 24, h, '#fff6dc'); for (let i = 5; i < h - 3; i += 6) { kasten(p, -9, i, 2, 2, '#fff'); p(-4, i, 8 + (i * 5) % 6, 2, '#93a4ab'); } kasten(p, -13, h, 26, 4, '#f0d9a0'); },
  // Die Kita mit Tür und Fenster. v = wie weit die Tür offen ist, 0 bis 1
  kitahaus: (p, v) => { kasten(p, -44, -78, 88, 78, '#ffe08a'); kasten(p, -50, -88, 100, 11, '#e5706b'); for (const [i, f] of ['#e5484d', '#4f9fd8', '#6bb04a', '#9277c9'].entries()) kasten(p, -33 + i * 18, -74, 10, 7, f); kasten(p, -36, -50, 24, 20, '#9fe0e6'); kasten(p, 0, -52, 30, 52, '#5a4636'); const w = Math.round(30 * (1 - v)); if (w > 1) { kasten(p, 30 - w, -52, w, 52, '#4f9fd8'); if (w > 8) p(33 - w, -28, 3, 3, '#ffc93c'); } },
  fensterrahmen: (p) => { p(-37, -31, 26, 4, '#a8714a'); },
  rutsche: (p) => { kasten(p, -30, -58, 4, 58, '#93a4ab'); kasten(p, -16, -58, 4, 58, '#93a4ab'); for (let i = 8; i < 56; i += 9) p(-26, -i, 10, 2, '#93a4ab'); for (let i = 0; i < 46; i++) kasten(p, -12 + i, -56 + i * 1.15, 3, 5, '#e5484d'); kasten(p, -34, -62, 26, 4, '#ffc93c'); },
  schaukel: (p, v) => { kasten(p, -24, -62, 48, 4, '#a8714a'); kasten(p, -24, -58, 3, 58, '#a8714a'); kasten(p, 21, -58, 3, 58, '#a8714a'); p(-7 + v, -58, 1, 36, T); p(7 + v, -58, 1, 36, T); kasten(p, -9 + v, -22, 18, 3, '#e5484d'); },
  bild: (p) => { kasten(p, -12, -20, 24, 20, '#a8714a'); p(-9, -17, 18, 14, '#cfe9ec'); p(-9, -8, 18, 5, '#6bb04a'); },
  // Straße bei Nacht: v Fenster gehen an
  nachtstrasse: (p, v) => { for (let i = 0; i < 5; i++) { const x = -100 + i * 40, h = 74 + (i * 17) % 26; kasten(p, x, -h, 38, h, ['#3a4a6b', '#46425f', '#354f5f'][i % 3]); p(x, -h, 38, 5, '#2b2634'); for (let j = 0; j < 6; j++) kasten(p, x + 6 + (j % 2) * 16, -h + 12 + Math.floor(j / 2) * 19, 9, 11, ((i * 7 + j * 11) % 30) < v ? '#ffd75e' : '#22385a'); } },
  bank: (p) => { kasten(p, -34, -16, 68, 5, '#a8714a'); kasten(p, -30, -10, 4, 10, '#6b4226'); kasten(p, 26, -10, 4, 10, '#6b4226'); },
};

const KURVE = { f: (k) => k * k, s: (k) => k * k * (3 - 2 * k), b: (k) => 1 - (1 - k) ** 2 }; // f = fällt, s = sanft, b = bremst
// Wert zur Zeit t aus [[t, a, b, c, Kurve], ...]
export function bei(l, t) {
  if (t <= l[0][0]) return l[0].slice(1).filter((x) => typeof x === 'number'); let i = l.length - 1; while (l[i][0] > t) i--;
  const a = l[i], b = l[i + 1], zahl = (z, n) => (typeof z[n] === 'number' ? z[n] : 0); if (!b) return a.slice(1).filter((x) => typeof x === 'number');
  const art = b.find((x) => typeof x === 'string'), k = (KURVE[art] || ((x) => x))((t - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((n) => zahl(a, n) + (zahl(b, n) - zahl(a, n)) * k);
}
// Zuletzt gesetzter Wert aus [[t, wert], ...]
export const stand = (l, t, sonst) => (l || []).reduce((w, [ab, x]) => (ab <= t ? x : w), sonst);
const drin = (r, t) => !!r && t >= r[0] && t < (r[1] ?? Infinity);
const sanft = (t, n) => Math.sin(t * 47 + n) * 1.3;

// p zeichnet ein Rechteck, B und H sind die Bildmaße, boden die Bodenlinie, ruhig = ohne Zoom und Beben
export function slapstick(x, s, t, { p, B, H, boden, ruhig, buehne }) {
  const mitte = Math.round(B / 2), kopf = (wer) => { const a = s.bild.find((q) => q.wer === wer), [ax, ah = 0] = bei(a.weg, t); return [ax, ah + 62 - augen(groesse(wer))[2] * 2]; };
  x.save();
  if (!ruhig) {
    const z = s.zoom ? zoomBei(s.zoom, t, kopf) : [1, 0, 30], beben = s.bebt?.find((b) => drin(b, t)), st = beben?.[2] || 2, f = Math.max(z[0], beben ? 1.05 : 1), halbB = B / 2 / f, halbH = H / 2 / f, w = Math.min(1, (f - 1) / 0.5);
    const fx = Math.max(halbB, Math.min(B - halbB, mitte + z[1] * w)), fy = Math.max(halbH, Math.min(H - halbH, H / 2 + (boden - z[2] - H / 2) * w));
    x.translate(B / 2 + (beben ? Math.sin(t * 71) * st : 0), H / 2 + (beben ? Math.cos(t * 59) * st : 0)); x.scale(f, f); x.translate(-fx, -fy);
  }
  buehne();
  for (const a of s.bild) {
    if (!drin([a.ab ?? 0, a.bis], t)) continue;
    const [ax, ah = 0, dreh = 0] = bei(a.weg, t), zitter = drin(a.zittert, t) ? sanft(t, ax) : 0;
    x.save(); x.translate(mitte + Math.round(ax + zitter), Math.round(boden - ah));
    if (a.nurOben !== undefined) { x.beginPath(); x.rect(-60, ah - 400, 120, 400 + a.nurOben); x.clip(); } // verschwindet im Boden
    if (drin(a.klopft, t)) { const k = 1 + Math.max(0, Math.sin(t * 9)) * 0.16; x.scale(k, k); }
    if (a.wer) person(x, a, t); else if (a.form) { if (dreh) x.rotate(dreh * Math.PI / 180); if (a.gross) x.scale(a.gross, a.gross); FORMEN[a.form]((q, r, w, h, f) => { x.fillStyle = f; x.fillRect(Math.round(q), Math.round(r), Math.ceil(w), Math.ceil(h)); }, a.wert ? bei(a.wert, t)[0] : 0, t); }
    else if (a.icon) { const g = 20 * (a.gross || 1); x.translate(0, -g / 2); x.rotate(dreh * Math.PI / 180); const [u, v, w, h] = stand(a.teil, t, [0, 0, 10, 10]); x.drawImage(iconCanvas(a.icon), u, v, w, h, -g / 2 + u * g / 10, -g / 2 + v * g / 10, w * g / 10, h * g / 10); }
    x.restore();
  }
  for (const r of s.rufe || []) if (drin(r.zeit, t)) ruf(x, r, mitte + r.x, boden - r.h, t - r.zeit[0]);
  if (s.dunkel) { x.fillStyle = `rgba(16,24,50,${s.dunkel})`; x.fillRect(-B, -H, B * 3, H * 3); }
  x.restore();
}
function zoomBei(l, t, kopf) { const q = l.map(([z, f, wo, h]) => (typeof wo === 'string' ? [z, f, ...kopf(wo)] : [z, f, wo, h])).map((e, i) => (l[i].at(-1) === 's' ? [...e.slice(0, 4), 's'] : e.slice(0, 4))), [f, zx = 0, h = 30] = bei(q, t); return [f, zx, h]; }
const groesse = (wer) => (wer === 'kind' ? fokusKind().stufe < 5 ? -1 : Math.max(1, fokusKind().daten.groesse) : andere[wer] ? 2 : 0);
const aussehen = (wer) => (wer === 'kind' ? fokusKind().figur : G.S[wer] || { haut: '#f2c49b', frisur: 'kurz', hose: '#3b4a63', ...andere[wer] });
function person(x, a, t) {
  const g = groesse(a.wer), [vor] = bei(a.weg, Math.max(0, t - 0.03)), [nach] = bei(a.weg, t + 0.03), d = nach - vor, geht = Math.abs(d) > 0.25, liegt = drin(a.liegt, t);
  const r = stand(a.schaut, t, -1), richtung = r >= 0 ? r : geht ? (d > 0 ? 3 : 2) : 0, gesicht = stand(a.gesicht, t, ''), hopp = drin(a.huepft, t) ? Math.abs(Math.sin(t * 9)) * (a.sprung || 8) : 0;
  const bild = figur(aussehen(a.wer), richtung, geht || drin(a.strampelt, t) ? [0, 1, 0, 2][Math.floor(t * (drin(a.strampelt, t) ? 16 : 9)) % 4] : 0, { groesse: g, gesicht, arme: drin(a.arme, t) });
  if (!liegt) { x.fillStyle = 'rgba(30,30,50,.2)'; x.fillRect(-11, -2, 22, 4); }
  x.translate(0, -Math.round(hopp)); if (liegt) { x.translate(28, -10); x.rotate(-Math.PI / 2); } const neigt = a.neigt ? bei(a.neigt, t)[0] : 0; if (neigt) x.rotate(neigt * Math.PI / 180);
  x.drawImage(bild, -24, -60, 48, 64);
  if (drin(a.weint, t) && richtung === 0) { const [e1, e2, ey] = augen(g), z = t - a.weint[0]; for (const [e, s] of [[e1, -1], [e2, 1]]) for (let i = 0; i < 12; i++) { const k = (z * 1.5 + i / 12) % 1; if (z * 1.5 < k) continue; x.fillStyle = i % 3 ? '#5cb3dc' : '#cfefff'; x.fillRect(Math.round(-24 + e * 2 + s * (2 + k * 34)), Math.round(-60 + ey * 2 + 3 - Math.sin(k * Math.PI) * 15 + k * k * 30), 4, 4); } }
}
// Comic-Schrift: ploppt auf und steht dann still
function ruf(x, r, a, b, z) {
  const g = (r.gross || 16) * (z < 0.12 ? 0.5 + z * 6 : z < 0.2 ? 1.22 - (z - 0.12) * 2.7 : 1); x.save(); x.translate(Math.round(a), Math.round(b)); if (r.schief) x.rotate(r.schief * Math.PI / 180);
  x.font = `700 ${g}px "Pixelify Sans"`; x.textAlign = 'center'; const t = fuelle(r.text); x.fillStyle = T; for (const [u, v] of [[-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5], [1.5, 2.5], [0, 3]]) x.fillText(t, u, v); x.fillStyle = r.farbe || '#fff'; x.fillText(t, 0, 0); x.restore();
}
