// Karten: die Stadt mit Wohnung (hier im Code gebaut) und die Schauplätze (aus daten/schauplaetze.js).
import { iconCanvas } from './icons.js';
import { G } from './zustand.js';
export const T = 16;
const mix = (n) => { n = Math.imul(n ^ (n >>> 15), 2246822519); n = Math.imul(n ^ (n >>> 13), 3266489917); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const zuf = (x, y, s = 1) => mix(x * 374761 + y * 668265 + s * 9973);

export class Karte {
  constructor(b, h) { this.b = b; this.h = h; this.fest = new Uint8Array(b * h); this.boden = Array(b * h).fill('wiese'); this.dinge = []; this.orte = {}; this.schilder = []; this.lampen = []; this.plan = []; }
  i(x, y) { return y * this.b + x; }
  blockiert(x, y) { return x < 0 || y < 0 || x >= this.b || y >= this.h || this.fest[this.i(x, y)] === 1; }
  steckt(x, y) { return [[-5, -5], [5, -5], [-5, 0], [5, 0]].every(([a, b]) => this.blockiert(Math.floor((x + a) / T), Math.floor((y + b) / T))); }
  flaeche(x, y, w, h, typ, fest) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < this.b && j < this.h) { this.boden[this.i(i, j)] = typ; if (fest !== undefined) this.fest[this.i(i, j)] = fest ? 1 : 0; } }
  sperre(x, y, w, h, v = 1) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.fest[this.i(i, j)] = v; }
  ding(x, y, w, h, mal, fest = true) { this.dinge.push({ x: x * T, y: y * T, w: w * T, h: h * T, sort: (y + h) * T - 2, mal }); if (fest) this.sperre(x, y, w, h); }
  // Bewegung mit Kollision, getrennt nach Achsen, damit man an Wänden entlanggleitet
  bewege(o, dx, dy, r = 5) {
    const frei = (x, y) => !this.blockiert(Math.floor((x - r) / T), Math.floor((y - 5) / T)) && !this.blockiert(Math.floor((x + r) / T), Math.floor((y - 5) / T)) && !this.blockiert(Math.floor((x - r) / T), Math.floor(y / T)) && !this.blockiert(Math.floor((x + r) / T), Math.floor(y / T));
    let ok = false;
    if (dx && frei(o.x + dx, o.y)) { o.x += dx; ok = true; }
    if (dy && frei(o.x, o.y + dy)) { o.y += dy; ok = true; }
    // sanft um Ecken schieben
    if (!ok && dx && !dy) for (const s of [-1, 1]) if (frei(o.x + Math.sign(dx) * 2, o.y + s * 7)) { if (frei(o.x, o.y + s)) o.y += s; break; }
    if (!ok && dy && !dx) for (const s of [-1, 1]) if (frei(o.x + s * 7, o.y + Math.sign(dy) * 2)) { if (frei(o.x + s, o.y)) o.x += s; break; }
    return ok;
  }
  weg(ax, ay, bx, by) { // Breitensuche über Felder, liefert Pixelpunkte
    const t = (v) => Math.floor(v / T), s = [t(ax), t(ay - 2)], z = [t(bx), t(by - 2)];
    let ziel = z;
    if (this.blockiert(...z)) { let best = 1e9; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = i * i + j * j * 0.9 - (j > 0 ? 0.2 : 0); if (d < best && !this.blockiert(z[0] + i, z[1] + j)) { best = d; ziel = [z[0] + i, z[1] + j]; } } if (best === 1e9) return null; }
    const von = new Int32Array(this.b * this.h).fill(-1), q = [this.i(...s)], ende = this.i(...ziel);
    if (s[0] < 0 || s[1] < 0 || s[0] >= this.b || s[1] >= this.h) return null;
    von[q[0]] = q[0];
    for (let n = 0; n < q.length && q[n] !== ende; n++) { const x = q[n] % this.b, y = (q[n] - x) / this.b; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!this.blockiert(x + i, y + j)) { const k = this.i(x + i, y + j); if (von[k] < 0) { von[k] = q[n]; q.push(k); } } }
    if (von[ende] < 0) return null;
    const p = []; for (let k = ende; k !== von[k]; k = von[k]) p.push([(k % this.b) * T + 8, Math.floor(k / this.b) * T + 12]);
    return p.reverse();
  }
  bild() { // Bodenbild einmal vorzeichnen
    if (this._bild) return this._bild;
    const c = document.createElement('canvas'); c.width = this.b * T; c.height = this.h * T;
    const x = c.getContext('2d');
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.b; i++) feld(x, this, i, j);
    return (this._bild = c);
  }
  schneeBild() { // dasselbe Bodenbild, draußen verschneit
    if (this._schnee) return this._schnee; const a = this.bild(), c = document.createElement('canvas'); c.width = a.width; c.height = a.height; const x = c.getContext('2d'); x.drawImage(a, 0, 0);
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.b; i++) {
      const t = this.boden[this.i(i, j)], X = i * T, Y = j * T, z = zuf(i, j, 5), p = (q, w, b, h, f) => { x.fillStyle = f; x.fillRect(X + q, Y + w, b, h); };
      if (t === 'wiese' || t === 'sand') schneeFeld(p, z);
      else if (t === 'weg' || t === 'gehweg') { p(0, 0, 16, 16, '#ffffff99'); if (z > 0.55) { p(z * 9, 5, 2, 3, '#b9c9d6'); p(z * 9 + 4, 9, 2, 3, '#b9c9d6'); } } // Fußspuren
      else if (t === 'strasse') { p(0, 0, 16, 16, '#ffffff38'); if (z > 0.7) p(z * 8, 11, 6, 2, '#ffffff88'); }
      else if (t === 'wasser') { p(0, 0, 16, 16, '#dff1f8b0'); if (z > 0.6) { p(z * 9, 4, 5, 1, '#ffffff'); p(z * 9 + 4, 5, 1, 4, '#ffffff'); } }
    }
    return (this._schnee = c);
  }
}

const schneeFeld = (p, z) => { p(0, 0, 16, 16, '#f3f8fc'); if (z > 0.45) p(z * 10, 5, 4, 1, '#d5e3ee'); if (z < 0.3) p(3 + z * 20, 11, 3, 1, '#d5e3ee'); if (z > 0.85) p(11, 12, 1, 1, '#ffffff'); };
const F = { schnee: ['#f3f8fc', '#d5e3ee'], wiese: ['#8cc75f', '#7db954', '#a3d673'], strasse: ['#6f7781', '#666e78'], gehweg: ['#d9d3c3', '#c8c1ae'], sand: ['#f0d9a0', '#e3c888'], wasser: ['#5cb3dc', '#7cc8e8'],
  parkett: ['#d9a066', '#c98e54'], holz: ['#a8714a', '#99643f'], fliesen: ['#eef2ef', '#d8e0dd'], bad: ['#cfe9ec', '#b5d9de'], linoleum: ['#f2d98d', '#e8cb78'], teppich: ['#e9a6a6', '#dd9494'], teppichblau: ['#8fb7d9', '#7ea8cd'], weg: ['#e5cf9f', '#d6bd88'], zelle: ['#9aa3a8', '#8b9499'] };
function feld(x, k, i, j) {
  const t = k.boden[k.i(i, j)], X = i * T, Y = j * T, p = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(X + a, Y + b, w, h); }, z = zuf(i, j);
  const nb = (a, b) => k.boden[k.i(Math.max(0, Math.min(k.b - 1, i + a)), Math.max(0, Math.min(k.h - 1, j + b)))];
  if (t === 'wand') {
    const unten = j + 1 < k.h ? nb(0, 1) : 'wand', farbe = k.wandfarbe || '#f3e3c3';
    p(0, 0, 16, 16, '#7a5a48'); p(0, 0, 16, 2, '#92705b');
    if (unten !== 'wand' && j + 1 < k.h) { p(0, 0, 16, 5, '#7a5a48'); p(0, 5, 16, 11, farbe); p(0, 5, 16, 1, '#ffffff88'); p(0, 14, 16, 2, '#b98f6c'); if (i % 2) p(7, 6, 1, 8, '#00000010'); }
    return;
  }
  const f = F[t] || F.wiese;
  p(0, 0, 16, 16, f[0]);
  if (t === 'schnee') schneeFeld(p, z);
  else if (t === 'wiese') {
    if (z > 0.5) { p(3 + z * 6, 5, 1, 3, f[1]); p(5 + z * 6, 4, 1, 4, f[1]); }
    if (z < 0.3) { p(9, 10 + z * 8, 1, 3, f[1]); p(2, 3, 2, 1, f[2]); p(12, 13, 2, 1, f[2]); }
    if (z > 0.93) { const c = ['#ffffff', '#ffc93c', '#ff9db0'][Math.floor(z * 100) % 3]; p(7, 8, 3, 1, c); p(8, 7, 1, 3, c); p(8, 8, 1, 1, '#f58b3c'); }
  } else if (t === 'strasse') { if (z > 0.6) p(z * 12, 6, 2, 1, f[1]); if (z < 0.2) p(4, 12, 1, 1, '#7d858f'); }
  else if (t === 'gehweg') { p(0, 15, 16, 1, f[1]); p(15, 0, 1, 16, f[1]); if (nb(0, 1) === 'strasse') p(0, 13, 16, 3, '#b3ac9a'); if (nb(0, -1) === 'strasse') p(0, 0, 16, 3, '#f0ebdd'); }
  else if (t === 'parkett' || t === 'holz') { p(0, 7, 16, 1, f[1]); p(0, 15, 16, 1, f[1]); p(i % 2 ? 4 : 11, 0, 1, 7, f[1]); p(i % 2 ? 12 : 3, 8, 1, 7, f[1]); }
  else if (t === 'fliesen' || t === 'bad') { p(15, 0, 1, 16, f[1]); p(0, 15, 16, 1, f[1]); if ((i + j) % 2) p(0, 0, 15, 15, t === 'bad' ? '#dcf1f3' : '#e4ebe7'); }
  else if (t === 'sand') { p(z * 12, 4, 2, 1, f[1]); p(12 - z * 10, 11, 2, 1, f[1]); }
  else if (t === 'wasser') { p(z * 8, 5, 5, 1, f[1]); p(9 - z * 8, 12, 4, 1, f[1]); for (const [a, b, r] of [[0, -1, [0, 0, 16, 3]], [0, 1, [0, 13, 16, 3]], [-1, 0, [0, 0, 3, 16]], [1, 0, [13, 0, 3, 16]]]) if (nb(a, b) !== 'wasser') p(...r, '#e8f7fb'); }
  else if (t === 'linoleum' || t === 'weg' || t === 'zelle') { if (z > 0.6) p(z * 10, 7, 3, 1, f[1]); }
  else if (t.startsWith('teppich')) { p(2, 2, 12, 12, f[1]); p(3, 3, 10, 10, f[0]); }
  if (!['strasse', 'wiese', 'wasser', 'sand', 'gehweg', 'weg', 'schnee'].includes(t) && nb(0, -1) === 'wand') p(0, 0, 16, 3, '#00000022');
}

// ---- Dinge malen. Jede Funktion bekommt ctx und die linke obere Ecke in Pixeln.
const R = (c, x, y) => (a, b, w, h, f) => { c.fillStyle = f; c.fillRect(x + a, y + b, w, h); };
const kasten = (p, x, y, w, h, f, d) => { p(x, y, w, h, '#2b2634'); p(x + 1, y + 1, w - 2, h - 2, f); if (d) p(x + 1, y + h - Math.ceil(h * 0.35), w - 2, Math.ceil(h * 0.35) - 1, d); };
export const M = {
  baum: (v = 0) => (c, x, y) => { const p = R(c, x, y); c.fillStyle = 'rgba(30,40,40,.2)'; c.beginPath(); c.ellipse(x + 8, y + 15, 10, 4, 0, 0, 7); c.fill(); p(5, 4, 6, 12, '#2b2634'); p(6, 4, 4, 11, '#8a5a38'); const kr = (a, b, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x + a, y + b, r, 0, 7); c.fill(); }; kr(8, -7, 14, '#2b2634'); kr(8, -7, 13, v ? '#4f9148' : '#5fa64b'); kr(5, -11, 8, v ? '#64a856' : '#78bd58'); kr(3, -13, 3, '#95d070'); if (v === 2) for (const [a, b] of [[2, -4], [12, -8], [8, 0], [14, -1]]) kr(a, b, 1.6, '#e5484d'); },
  busch: (c, x, y) => { const k = (a, b, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x + a, y + b, r, 0, 7); c.fill(); }; k(5, 9, 6.5, '#2b2634'); k(11, 9, 6.5, '#2b2634'); k(5, 9, 5.5, '#5fa64b'); k(11, 9, 5.5, '#4f9148'); k(6, 6, 3, '#8aca66'); },
  zaun: (c, x, y) => { const p = R(c, x, y); p(0, 4, 16, 4, '#2b2634'); p(0, 5, 16, 2, '#f4ead2'); p(0, 10, 16, 4, '#2b2634'); p(0, 11, 16, 2, '#d9cbaa'); for (const a of [2, 10]) { p(a - 1, 0, 6, 16, '#2b2634'); p(a, 1, 4, 14, '#fff6dc'); p(a + 3, 1, 1, 14, '#d9cbaa'); } },
  laterne: (c, x, y) => { const p = R(c, x, y); p(6, -18, 4, 33, '#2b2634'); p(7, -18, 2, 32, '#5a6670'); p(3, -25, 10, 8, '#2b2634'); p(4, -24, 8, 6, '#ffe9a0'); },
  regal: (n) => (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -10, 16, 26, '#c98e54', '#a8714a'); for (let r = 0; r < 2; r++) { p(2, -8 + r * 9, 12, 7, '#6b4226'); for (let i = 0; i < 4; i++) p(2 + i * 3, -6 + r * 9 + (zuf(i, r, n) > 0.5 ? 1 : 0), 2, 5, ['#e5484d', '#ffc93c', '#4f9fd8', '#6bb04a', '#ff9db0', '#f58b3c'][Math.floor(zuf(i + n, r, 7) * 6)]); } },
  kasse: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -2, 16, 18, '#5a6670', '#454f58'); p(2, 0, 12, 7, '#2b2634'); kasten(p, 5, -8, 8, 7, '#dfe6e8'); p(7, -6, 4, 3, '#6bb04a'); },
  stuhl: (c, x, y) => { const p = R(c, x, y); kasten(p, 2, 1, 12, 12, '#e5706b', '#c4524f'); p(3, 13, 2, 3, '#2b2634'); p(11, 13, 2, 3, '#2b2634'); },
  tisch: (c, x, y) => { const p = R(c, x, y); p(0, -2, 16, 16, '#2b2634'); p(0, -1, 16, 9, '#fff6dc'); p(0, 8, 16, 5, '#d9cbaa'); },
  sofaTeil: (f) => (c, x, y) => { const p = R(c, x, y); p(0, -7, 16, 22, '#2b2634'); p(0, -6, 16, 10, f || '#f7f5ee'); p(0, 4, 16, 6, '#ffffff'); p(0, 10, 16, 4, '#d5d2c6'); },
  garderobe: (n) => (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -12, 16, 27, '#f4ead2', '#e0d2ae'); p(3, -9, 10, 1, '#a8714a'); p(4, -8, 4, 9, ['#e5484d', '#4f9fd8', '#6bb04a', '#ffc93c'][n % 4]); p(9, -8, 4, 7, ['#9277c9', '#f58b3c', '#4fb3bf'][n % 3]); p(3, 10, 4, 3, '#2b2634'); p(9, 10, 4, 3, '#e5484d'); },
  buehne: (n, oben) => (c, x, y) => { const p = R(c, x, y); if (oben) { p(0, -10, 16, 26, n % 2 ? '#c93b40' : '#b03338'); p(n % 2 ? 3 : 10, -10, 2, 26, '#e5605f'); p(0, -10, 16, 4, '#ffc93c'); } else { p(0, 0, 16, 11, '#a8714a'); p(0, 5, 16, 1, '#8f5d3a'); p(0, 11, 16, 5, '#6b4226'); } },
  bett: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -10, 48, 57, '#a8714a', '#8f5d3a'); p(3, -2, 42, 44, '#fff6dc'); kasten(p, 5, 0, 17, 11, '#ffffff', '#dfe6e8'); kasten(p, 26, 0, 17, 11, '#ffffff', '#dfe6e8'); kasten(p, 2, 14, 44, 30, '#4f7fa8', '#40698d'); p(3, 15, 42, 4, '#dfeaf2'); p(10, 24, 2, 2, '#7da7c9'); p(24, 30, 2, 2, '#7da7c9'); p(36, 23, 2, 2, '#7da7c9'); },
  schrank: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -18, 16, 33, '#c98e54', '#b57c45'); p(7, -16, 1, 28, '#2b2634'); p(5, -3, 1, 3, '#ffc93c'); p(9, -3, 1, 3, '#ffc93c'); },
  wickeltisch: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -7, 32, 22, '#fff6dc', '#e5d6b2'); kasten(p, 2, -6, 22, 11, '#9fd3c7', '#86c0b3'); p(26, -5, 4, 4, '#4f9fd8'); p(26, -6, 4, 2, '#ffffff'); p(3, 8, 11, 5, '#f4ead2'); p(17, 8, 11, 5, '#f4ead2'); p(7, 10, 3, 1, '#a8714a'); p(21, 10, 3, 1, '#a8714a'); },
  kinderbett: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -10, 32, 41, '#fff6dc', '#e5d6b2'); p(3, -6, 26, 28, '#cfe9ec'); kasten(p, 5, -4, 12, 7, '#ffffff'); kasten(p, 3, 7, 26, 15, '#ffc93c', '#f0b62c'); for (let i = 2; i < 30; i += 5) { p(i, 20, 2, 10, '#2b2634'); p(i, 20, 1, 9, '#ffffff'); } },
  klo: (c, x, y) => { const p = R(c, x, y); kasten(p, 3, -8, 10, 8, '#ffffff', '#dfe6e8'); kasten(p, 2, 0, 12, 13, '#ffffff', '#dfe6e8'); p(4, 2, 8, 7, '#b5d9de'); },
  badewanne: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -4, 32, 20, '#ffffff', '#dfe6e8'); p(3, -1, 26, 9, '#7cc8e8'); p(6, 0, 5, 3, '#ffffff'); p(12, 2, 4, 3, '#e8f7fb'); p(22, 2, 4, 3, '#ffc93c'); p(25, 2, 2, 1, '#f58b3c'); },
  kuehlschrank: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -18, 16, 33, '#dfe6e8', '#c5d0d4'); p(1, -6, 14, 1, '#93a4ab'); p(3, -13, 1, 5, '#5a6670'); p(3, -3, 1, 6, '#5a6670'); p(8, -14, 5, 5, '#ffffff'); p(9, -13, 2, 2, '#e5484d'); p(9, 0, 3, 3, '#ffc93c'); },
  herd: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -5, 16, 20, '#eef2ef', '#c5d0d4'); p(2, -3, 12, 5, '#2b2634'); p(3, -2, 4, 3, '#e5484d'); p(9, -2, 4, 3, '#5a6670'); p(3, 5, 10, 6, '#454f58'); kasten(p, 2, -9, 7, 6, '#93a4ab', '#7d8e95'); },
  theke: (was) => (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -5, 16, 20, '#c98e54', '#b57c45'); p(1, -4, 14, 6, '#f4ead2'); if (was === 'kaffee' && G.S?.ich.trinkt === 'tee') { kasten(p, 2, -12, 8, 11, '#e5706b', '#c9534e'); p(4, -14, 4, 2, '#2b2634'); p(0, -10, 2, 3, '#2b2634'); p(10, -10, 2, 6, '#2b2634'); kasten(p, 11, -5, 5, 5, '#ffffff', '#dfe6e8'); p(12, -4, 3, 1, '#b5762f'); p(15, -3, 1, 4, '#8cc75f'); } else if (was === 'kaffee') { kasten(p, 3, -14, 10, 13, '#454f58', '#2b2634'); p(5, -8, 6, 5, '#93a4ab'); p(6, -6, 3, 3, '#ffffff'); p(10, -12, 2, 1, '#e5484d'); } if (was === 'spuele') p(3, -3, 10, 4, '#93a4ab'); },
  esstisch: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -4, 48, 35, '#c98e54', '#a8714a'); p(2, -2, 44, 17, '#d9a066'); kasten(p, 6, 2, 9, 7, '#ffffff'); kasten(p, 32, 3, 9, 7, '#4f9fd8'); p(20, 4, 5, 3, '#ffc93c'); p(24, 9, 7, 2, '#8cc75f'); },
  sofa: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -9, 48, 25, '#e58b5b', '#c86f41'); p(4, -7, 40, 9, '#f09c6e'); p(4, 2, 19, 7, '#f7b48c'); p(25, 2, 19, 7, '#f7b48c'); p(0, -3, 4, 17, '#c86f41'); p(44, -3, 4, 17, '#c86f41'); kasten(p, 6, -4, 9, 8, '#9fd3c7'); },
  schreibtisch: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -3, 32, 19, '#a8714a', '#8f5d3a'); kasten(p, 9, -14, 14, 12, '#2b2634'); p(11, -12, 10, 8, '#7cc8e8'); p(12, -11, 5, 1, '#ffffff'); p(12, -9, 7, 1, '#ffffff'); kasten(p, 1, -7, 7, 7, '#ffffff', '#dfe6e8'); p(25, -3, 3, 3, '#e5484d'); },
  bücher: (c, x, y) => M.regal(3)(c, x, y),
  bank: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, 0, 32, 6, '#b57c45'); kasten(p, 0, 7, 32, 5, '#c98e54'); p(3, 12, 2, 4, '#2b2634'); p(27, 12, 2, 4, '#2b2634'); },
  rutsche: (c, x, y) => { const p = R(c, x, y); p(2, -14, 2, 30, '#2b2634'); p(10, -14, 2, 30, '#2b2634'); for (let i = -10; i < 14; i += 5) p(2, i, 10, 2, '#93a4ab'); c.fillStyle = '#2b2634'; c.beginPath(); c.moveTo(x + 9, y - 15); c.lineTo(x + 19, y - 15); c.lineTo(x + 46, y + 11); c.lineTo(x + 46, y + 16); c.lineTo(x + 36, y + 16); c.closePath(); c.fill(); c.fillStyle = '#ffc93c'; c.beginPath(); c.moveTo(x + 11, y - 13); c.lineTo(x + 18, y - 13); c.lineTo(x + 44, y + 12); c.lineTo(x + 44, y + 14); c.lineTo(x + 37, y + 14); c.closePath(); c.fill(); },
  schaukel: (c, x, y) => { const p = R(c, x, y); p(0, -18, 48, 4, '#2b2634'); p(1, -17, 46, 2, '#e5484d'); p(0, -18, 3, 34, '#2b2634'); p(45, -18, 3, 34, '#2b2634'); for (const a of [11, 29]) { p(a, -14, 1, 22, '#5a6670'); p(a + 7, -14, 1, 22, '#5a6670'); kasten(p, a - 1, 7, 10, 4, '#4f9fd8'); } },
  schrankbuch: (c, x, y) => { const p = R(c, x, y); kasten(p, 0, -20, 16, 35, '#e5484d', '#c93b40'); p(3, -14, 10, 20, '#cfe9ec'); for (let i = 0; i < 4; i++) p(4 + i * 2, -11, 2, 6, ['#4f9fd8', '#ffc93c', '#6bb04a', '#9277c9'][i]); for (let i = 0; i < 4; i++) p(4 + i * 2, -2, 2, 6, ['#f58b3c', '#ffffff', '#e5484d', '#4f9fd8'][i]); },
  auto: (f) => (c, x, y) => { const p = R(c, x, y); kasten(p, 0, 0, 40, 15, f, null); kasten(p, 7, -10, 25, 13, f); p(9, -8, 10, 8, '#cfe9ec'); p(21, -8, 9, 8, '#cfe9ec'); p(1, 9, 38, 3, '#00000030'); p(37, 4, 3, 3, '#ffe9a0'); for (const a of [6, 27]) { kasten(p, a, 10, 8, 8, '#2b2634'); p(a + 2, 12, 4, 4, '#93a4ab'); } },
  rad: (c, x, y) => { const p = R(c, x, y); for (const a of [-2, 17]) { c.strokeStyle = '#2b2634'; c.lineWidth = 2; c.beginPath(); c.arc(x + a + 4, y + 11, 4.5, 0, 7); c.stroke(); } kasten(p, 6, -1, 15, 11, '#4fb3bf', '#3d99a5'); p(1, 2, 2, 9, '#2b2634'); p(-3, 1, 6, 2, '#2b2634'); },
  zelle: (c, x, y) => { const p = R(c, x, y); for (let i = 0; i < 48; i += 6) { p(i, -14, 3, 30, '#2b2634'); p(i + 1, -14, 1, 30, '#93a4ab'); } p(0, -15, 48, 3, '#2b2634'); p(0, 2, 48, 3, '#2b2634'); },
  icon: (n, s = 2) => (c, x, y) => { c.fillStyle = 'rgba(30,30,50,.2)'; c.beginPath(); c.ellipse(x + 8, y + 14, 8, 3, 0, 0, 7); c.fill(); c.drawImage(iconCanvas(n), x + 8 - 5 * s, y + 15 - 10 * s, 10 * s, 10 * s); },
};
// Schneehaube auf Dingen in der Stadt, solange es geschneit hat
const weiss = () => G.S?.tag?.sonder === 'schnee';
const haube = (mal, art, immer) => (c, x, y) => { mal(c, x, y); if (!immer && !weiss()) return; const kr = (a, b, r, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x + a, y + b, r, r * 0.55, 0, 0, 7); c.fill(); }; if (art === 'baum') { kr(8, -15, 10, '#ffffff'); kr(1, -8, 6, '#eaf3f9'); kr(15, -9, 5, '#eaf3f9'); } else if (art === 'busch') { kr(6, 3, 5, '#ffffff'); kr(12, 5, 4, '#eaf3f9'); } else { c.fillStyle = '#ffffff'; c.fillRect(x, y, 16, 3); } };
function haus(k, x, y, w, h, o) { // Gebäude von außen, Tür unten in der Mitte
  k.sperre(x, y, w, h);
  k.dinge.push({ x: x * T, y: y * T, w: w * T, h: h * T, sort: (y + h) * T - 3, mal: (c, X, Y) => {
    const p = R(c, X, Y), B = w * T, H = h * T, d = Math.round(H * 0.5);
    p(0, -8, B, H + 8, '#2b2634'); p(1, d - 2, B - 2, H - d + 1, o.wand); p(1, H - 5, B - 2, 4, '#00000022');
    for (let j = 0; j < d; j += 5) { p(1, -7 + j, B - 2, 5, j % 2 ? o.dach : o.dach2); for (let i = (j % 2) * 5; i < B - 4; i += 10) p(2 + i, -7 + j + 3, 1, 2, '#00000022'); }
    p(1, -7, B - 2, 2, '#ffffff55'); p(-2, d - 3, B + 4, 4, '#2b2634'); p(-1, d - 2, B + 2, 2, '#fff6dc');
    if (weiss()) { p(1, -7, B - 2, Math.round(d * 0.55), '#ffffff'); for (let i = 1; i < B - 8; i += 9) p(i, -7 + Math.round(d * 0.55), 7, 2 + (i * 7 % 5), '#ffffff'); p(1, -7 + Math.round(d * 0.3), B - 2, 2, '#e3eef6'); p(-2, d - 4, B + 4, 2, '#ffffff'); }
    const m = Math.floor(B / 2) - 8, fy = d + 6;
    for (let i = 8; i < B - 14; i += 22) if (Math.abs(i - m) > 15) { kasten(p, i, fy, 14, 14, '#bfe3ea'); p(i + 2, fy + 2, 4, 4, '#ffffff'); p(i + 7, fy + 1, 1, 12, '#fff6dc'); p(i - 1, fy + 13, 16, 2, '#fff6dc'); }
    kasten(p, m - 2, H - 25, 20, 25, o.tuer || '#a8714a'); p(m + 1, H - 21, 14, 9, '#cfe9ec'); p(m + 13, H - 9, 2, 2, '#ffc93c');
    if (o.markise) for (let i = 0; i < 32; i += 4) p(m - 8 + i, H - 32, 4, 7, i % 8 ? '#ffffff' : o.markise);
    if (o.icon) { p(m - 5, d - 20, 26, 24, '#2b2634'); p(m - 4, d - 19, 24, 22, '#fff6dc'); c.drawImage(iconCanvas(o.icon), X + m - 2, Y + d - 18, 20, 20); }
  } });
  k.schilder.push({ x: (x + w / 2) * T, y: y * T - 12, text: o.name });
  k.plan.push({ id: o.id, name: o.name, icon: o.icon, x: (x + w / 2) * T, y: (y + h / 2) * T });
  k.orte[o.id] = { x: (x + w / 2) * T, y: (y + h) * T + 9, name: o.name };
}

export function stadt() {
  const k = new Karte(72, 52);
  // plan: was der Stadtplan zeigt (js/stadtplan.js). Gebäude trägt haus() selbst ein
  k.plan.push({ id: 'haustuer', name: 'Zuhause', icon: 'haus', x: 15.5 * T, y: 11 * T }, { id: 'spielplatz', name: 'Spielplatz', icon: 'rutsche', x: 26.5 * T, y: 32.5 * T }, { id: 'teich', name: 'Park mit Teich', icon: 'ente', x: 62 * T, y: 42.5 * T });
  // Straßen, Gehwege, Wege
  k.flaeche(0, 21, 72, 6, 'gehweg'); k.flaeche(35, 0, 6, 52, 'gehweg');
  k.flaeche(0, 22, 72, 4, 'strasse'); k.flaeche(36, 0, 4, 52, 'strasse');
  k.flaeche(2, 36, 33, 2, 'weg'); k.flaeche(41, 35, 29, 2, 'weg'); k.flaeche(16, 18, 2, 3, 'weg'); k.flaeche(23, 48, 12, 2, 'weg');
  k.flaeche(55, 37, 2, 10, 'weg');
  // Wohnung
  k.flaeche(6, 4, 19, 14, 'wand', true); k.wandfarbe = '#f7e6c4';
  k.flaeche(7, 5, 5, 5, 'parkett', false); k.flaeche(13, 5, 6, 5, 'parkett', false); k.flaeche(20, 5, 4, 5, 'bad', false);
  k.flaeche(7, 11, 6, 6, 'fliesen', false); k.flaeche(13, 11, 11, 6, 'parkett', false);
  k.flaeche(9, 10, 2, 1, 'parkett', false); k.flaeche(15, 10, 2, 1, 'parkett', false); k.flaeche(21, 10, 2, 1, 'bad', false); k.flaeche(16, 17, 2, 1, 'parkett', false);
  k.flaeche(14, 8, 3, 2, 'teppichblau', false); k.flaeche(17, 13, 4, 2, 'teppich', false);
  k.ding(7, 5, 3, 3, M.bett); k.ding(11, 5, 1, 1, M.schrank);
  k.ding(13, 5, 2, 1, M.wickeltisch); k.ding(17, 5, 2, 2, M.kinderbett);
  k.ding(20, 5, 1, 1, M.klo); k.ding(22, 5, 2, 1, M.badewanne);
  k.ding(7, 11, 1, 1, M.kuehlschrank); k.ding(8, 11, 1, 1, M.herd); k.ding(11, 11, 1, 1, M.theke('kaffee')); k.ding(12, 11, 1, 1, M.theke('spuele'));
  k.ding(8, 14, 3, 2, M.esstisch); k.ding(18, 15, 3, 1, M.sofa); k.ding(18, 11, 2, 1, M.schreibtisch); k.ding(23, 11, 1, 1, M.bücher); k.ding(13, 16, 1, 1, M.icon('kaktus'));
  const o = (id, x, y, name) => { k.orte[id] = { x: x * T, y: y * T, name }; };
  o('elternbett', 10.5, 8.6, 'Bett'); o('wickeltisch', 14, 6.8, 'Wickeltisch'); o('kinderbett', 17.4, 7.8, 'Kinderbett'); o('teppich', 15.5, 9.3, 'Spielteppich'); o('klo', 20.6, 6.8, 'Klo'); o('badewanne', 23, 6.8, 'Badewanne');
  o('herd', 8.6, 12.8, 'Herd'); o('kaffeemaschine', 11.5, 12.8, 'Kaffeemaschine'); o('sofa', 19.5, 14.7, 'Sofa'); o('schreibtisch', 19, 12.8, 'Schreibtisch'); o('haustuer', 17, 18.8, 'Haustür');
  // Garten
  for (let i = 3; i < 28; i++) if (i !== 16 && i !== 17 && !(i > 19 && i < 27)) k.ding(i, 20, 1, 1, haube(M.zaun, 'zaun'));
  for (const [x, y, v] of [[2, 3, 2], [3, 10, 0], [3, 16, 1], [28, 5, 0], [31, 12, 1], [32, 3, 0], [28, 16, 0], [1, 19, 1]]) k.ding(x, y, 1, 1, haube(M.baum(v), 'baum'));
  for (const [x, y] of [[5, 19], [8, 19], [13, 19], [26, 9], [26, 13]]) k.ding(x, y, 1, 1, haube(M.busch, 'busch'));
  k.ding(23, 19, 3, 1, M.auto('#e5706b')); o('auto', 24.2, 20.8, 'Familienauto'); o('rad', 20.5, 20.2, 'Lastenrad');
  // Nordost
  haus(k, 43, 13, 9, 7, { id: 'supermarkt', name: 'Supermarkt', wand: '#f4ead2', dach: '#e5706b', dach2: '#d65f5b', icon: 'moehre', markise: '#e5484d' });
  haus(k, 54, 14, 7, 6, { id: 'kinderarzt', name: 'Kinderarztpraxis', wand: '#ffffff', dach: '#5a9bc4', dach2: '#4e8db5', icon: 'herz' });
  haus(k, 63, 12, 8, 8, { id: 'rathaus', name: 'Rathaus', wand: '#e5d6b2', dach: '#8a7f8f', dach2: '#7b7081', icon: 'karte', tuer: '#6b4226' });
  // Südost
  haus(k, 43, 28, 6, 6, { id: 'polizei', name: 'Polizei', wand: '#dfe6e8', dach: '#3f6b99', dach2: '#355d87', icon: 'schloss' });
  k.flaeche(49, 28, 5, 6, 'wand', true); k.flaeche(50, 29, 3, 4, 'zelle', false); o('zelle', 51.5, 31.5, 'Zelle 1'); k.ding(50, 33, 3, 1, M.zelle);
  haus(k, 58, 29, 7, 5, { id: 'cafe', name: 'Café Augenring', wand: '#f7d9c4', dach: '#6aa89a', dach2: '#5c988a', icon: 'kaffee', markise: '#4fb3bf' });
  haus(k, 66, 28, 6, 6, { id: 'buero', name: 'Büro', wand: '#dfe6e8', dach: '#6d7f8c', dach2: '#5f707c', icon: 'laptop', tuer: '#2f6f9f' });
  // Park
  k.flaeche(60, 40, 8, 6, 'wasser', true); k.flaeche(59, 42, 1, 2, 'wasser', true); o('teich', 58, 43.6, 'Teich');
  k.ding(53, 40, 1, 1, M.schrankbuch); k.ding(52, 44, 2, 1, M.bank); k.ding(58, 48, 2, 1, M.bank);
  for (const [x, y, v] of [[43, 39, 0], [47, 42, 1], [44, 47, 0], [50, 48, 1], [69, 38, 0], [70, 45, 1], [62, 49, 0], [66, 49, 1], [57, 39, 0], [42, 50, 1], [55, 32, 1], [56, 28, 0], [55, 29, 1]]) k.ding(x, y, 1, 1, haube(M.baum(v), 'baum'));
  // Südwest: Kita, Spielplatz, Schule
  haus(k, 4, 29, 10, 6, { id: 'kita', name: 'Kita Regenbogenfrösche', wand: '#ffe08a', dach: '#7dba5a', dach2: '#6fab4e', icon: 'kloetze', tuer: '#e5484d' });
  k.flaeche(20, 29, 13, 7, 'sand'); k.ding(21, 31, 1, 1, M.rutsche); k.sperre(22, 31, 2, 1); k.ding(27, 31, 3, 1, M.schaukel); o('spielplatz', 26, 34, 'Spielplatz'); k.schilder.push({ x: 26 * T, y: 28.4 * T, text: 'Spielplatz' });
  haus(k, 16, 40, 13, 8, { id: 'schule', name: 'Grundschule', wand: '#f7d08a', dach: '#c2584a', dach2: '#b24d40', icon: 'buch', tuer: '#6b4226' });
  k.flaeche(22, 48, 2, 2, 'weg');
  for (const [x, y, v] of [[2, 28, 0], [16, 30, 1], [18, 33, 0], [33, 29, 0], [2, 40, 1], [7, 42, 0], [11, 40, 2], [4, 46, 0], [10, 48, 1], [32, 41, 0], [31, 46, 1], [13, 45, 0], [1, 34, 0]]) k.ding(x, y, 1, 1, haube(M.baum(v), 'baum'));
  for (const [x, y] of [[15, 34], [31, 39], [14, 48], [47, 38], [64, 38], [56, 34], [30, 3], [44, 4], [50, 6]]) k.ding(x, y, 1, 1, haube(M.busch, 'busch'));
  for (const [x, y, v] of [[42, 3, 0], [48, 2, 1], [54, 5, 0], [60, 3, 1], [66, 5, 0], [70, 2, 1], [57, 9, 0], [51, 9, 1]]) k.ding(x, y, 1, 1, haube(M.baum(v), 'baum'));
  for (const [x, y] of [[5, 21], [30, 21], [46, 21], [62, 21], [12, 26], [32, 26], [50, 26], [66, 26]]) { k.ding(x, y, 1, 1, M.laterne); k.lampen.push([x * T + 8, y * T - 20]); }
  k.lampen.push([10 * T, 8 * T], [16 * T, 8 * T], [22 * T, 7 * T], [10 * T, 14 * T], [18 * T, 13 * T]);
  // Straßenmarkierung wird ins Bodenbild gemalt
  const b = k.bild().getContext('2d'); b.fillStyle = '#f0ebdd';
  for (let i = 8; i < 72 * T; i += 28) if (Math.abs(i - 38 * T) > 48) b.fillRect(i, 24 * T - 1, 14, 2);
  for (let j = 8; j < 52 * T; j += 28) if (Math.abs(j - 24 * T) > 48) b.fillRect(38 * T - 1, j, 2, 14);
  for (const [x, y, q] of [[16, 22, 0], [33, 22, 0], [42, 22, 0], [36, 19, 1], [36, 28, 1], [36, 36, 1]]) for (let i = 0; i < 4; i++) q ? b.fillRect((x + i) * T + 3, y * T, 8, 28) : b.fillRect(x * T, (y + i) * T + 3, 28, 8);
  k.innen = (x, y) => x > 6 * T && x < 25 * T && y > 4 * T && y < 18 * T;
  k.buchplaetze = [[12, 9], [21.5, 9], [22, 14], [53.5, 42], [45, 37.5], [12, 38], [33, 38.6], [60, 37.5], [30, 19], [67, 21.6]].map(([x, y]) => [x * T, y * T]);
  return k;
}

const GRUND = { '#': 'wand', ',': 'wiese', '~': 'wasser', ':': 'sand', '=': 'weg' };
export function ausZeichen(s) {
  const z = s.karte, k = new Karte(Math.max(...z.map((r) => r.length)), z.length), marken = {}, grund = s.boden;
  k.wandfarbe = { fliesen: '#d9ecd9', linoleum: '#cfe6f2', holz: '#8f3f46', parkett: '#efe6da' }[grund] || '#f3e3c3';
  z.forEach((reihe, y) => [...reihe].forEach((c, x) => {
    // Marken und Möbel übernehmen den Boden ihres Nachbarfelds
    const nachbar = GRUND[reihe[x - 1]] && reihe[x - 1] !== '#' ? GRUND[reihe[x - 1]] : grund;
    k.boden[k.i(x, y)] = GRUND[c] || (c === '.' ? grund : nachbar === 'wasser' ? grund : nachbar);
    if (c === '#' || c === '~') k.sperre(x, y, 1, 1);
    const d = { R: M.regal(x * 7 + y), K: M.kasse, S: M.stuhl, T: M.tisch, C: M.sofaTeil(), B: M.busch, Y: M.baum((x + y) % 2), Z: M.zaun, G: M.garderobe(x), O: M.buehne(x, y === 1) }[c];
    const art = s.schnee && { Y: 'baum', B: 'busch', Z: 'zaun' }[c];
    if (d) k.ding(x, y, 1, 1, art ? haube(d, art, true) : d);
    if (/[1-9a-zPA]/.test(c)) marken[c] = { x: x * T + 8, y: y * T + 12 };
  }));
  return { karte: k, marken };
}
Karte.prototype.mal = M;
