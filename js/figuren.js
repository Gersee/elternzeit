// Zeichnet alle Personen als Pixelfiguren. Jede Pose wird einmal gemalt und dann wiederverwendet.
const cache = new Map();
const W = 24, H = 32;
export const MASSE = { breite: W, hoehe: H };
const dunkler = (hex, f = 0.78) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');

// richtung: 0 unten, 1 oben, 2 links, 3 rechts | schritt: 0,1,2 | groesse: 0 = erwachsen, 1-4 = Kind, -1 = Krabbelbaby
// gesicht: '' | freut | staunt | heult | schlaeft (nur von vorn) | arme: hochgerissen (nur von vorn)
export function figur(look, richtung = 0, schritt = 0, { groesse = 0, bauch = false, trage = null, wagen = false, gesicht = '', arme = false } = {}) {
  const key = [look.haut, look.haar, look.frisur, look.oben, look.hose, look.bart, richtung, schritt, groesse, bauch, trage, wagen, gesicht, arme].join();
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true });
  if (richtung === 2) { x.translate(W, 0); x.scale(-1, 1); }
  const r = richtung === 2 ? 3 : richtung, p = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); };
  if (groesse === -1) krabbelt(p, look, r, schritt); else person(p, look, r, schritt, groesse, bauch, trage, gesicht, arme);
  x.setTransform(1, 0, 0, 1, 0, 0);
  kontur(x);
  if (cache.size > 900) cache.clear();
  cache.set(key, c); return c;
}

function person(p, l, r, s, g, bauch, trage, gesicht, arme) {
  const bein = [7, 3, 3, 4, 5][g], rumpf = [8, 4, 5, 6, 6][g], kh = g ? 9 : 9, y0 = 30, cx = 12;
  const yB = y0 - bein, yR = yB - rumpf, yK = yR - kh + 1, hw = g ? 3 : 4, hose = l.hose || '#3b4a63', hd = dunkler(hose), od = dunkler(l.oben), hautD = dunkler(l.haut, 0.86);
  const hebL = s === 1 ? 1 : 0, hebR = s === 2 ? 1 : 0, schuh = '#4a3128';
  if (r === 3) {
    const v = s === 1 ? 2 : s === 2 ? -2 : 0;
    p(cx - 1 - v, yB, 3, bein - 1, hd); p(cx - 1 - v, y0 - 2, 4, 2, schuh);
    p(cx - 1 + v, yB, 3, bein - 1, hose); p(cx - 1 + v, y0 - 2, 4, 2, schuh);
    p(cx - hw + 1, yR, hw * 2 - 2, rumpf, l.oben); p(cx - hw + 1, yR, 2, rumpf, od);
    if (bauch) { p(cx + hw - 1, yR + 3, 3, 4, l.oben); p(cx + hw + 1, yR + 4, 1, 2, l.oben); }
    const a = Math.sign(v); p(cx - 1 - a, yR + 1, 2, rumpf - 3, od); p(cx - 1 - a * 2, yR + rumpf - 2, 2, 2, l.haut);
  } else {
    p(cx - hw, yB, 3, bein - 1 - hebL, hose); p(cx - hw, y0 - 2 - hebL, 3, 2, schuh);
    p(cx + hw - 3, yB, 3, bein - 1 - hebR, hd); p(cx + hw - 3, y0 - 2 - hebR, 3, 2, schuh);
    p(cx - hw, yR, hw * 2, rumpf, l.oben); p(cx + hw - 2, yR, 2, rumpf, od);
    if (arme) { for (const a of [cx - hw - 3, cx + hw + 1]) { p(a, yR - 3, 2, 5, l.oben); p(a, yR - 5, 2, 2, l.haut); } }
    else { p(cx - hw - 2, yR + 1 + hebR, 2, rumpf - 3, l.oben); p(cx - hw - 2, yR + rumpf - 2 + hebR, 2, 2, l.haut);
    p(cx + hw, yR + 1 + hebL, 2, rumpf - 3, od); p(cx + hw, yR + rumpf - 2 + hebL, 2, 2, l.haut); }
    if (bauch && r === 0) { p(cx - 4, yR + 3, 8, 5, l.oben); p(cx - 3, yR + 7, 6, 1, od); p(cx - 1, yR + 5, 1, 1, od); }
  }
  // Kopf
  const hb = g ? 9 : 10, hx = cx - Math.floor(hb / 2), H1 = l.haar, H2 = dunkler(l.haar, 0.8), glatze = l.frisur === 'glatze', lang = l.frisur === 'lang', lock = l.frisur === 'locken';
  if (lang && r === 0) { p(hx - 1, yK + 2, 2, kh + 2, H2); p(hx + hb - 1, yK + 2, 2, kh + 2, H2); }
  p(hx, yK + 1, hb, kh - 2, l.haut); p(hx + 1, yK, hb - 2, kh, l.haut); p(hx + 1, yK + kh - 1, hb - 2, 1, hautD);
  if (r === 1) {
    if (!glatze) { p(hx, yK, hb, kh - 2, H1); p(hx + 1, yK - 1, hb - 2, 1, H1); p(hx + 1, yK + kh - 2, hb - 2, 1, H2); if (lang) { p(hx - 1, yK + 2, hb + 2, kh + 1, H1); p(hx, yK + kh + 2, hb, 1, H2); } }
  } else {
    const ay = yK + 5;
    if (r === 0) { p(hx + 2, ay, 1, 2, '#22313a'); p(hx + hb - 3, ay, 1, 2, '#22313a'); p(hx + 1, ay + 2, 1, 1, '#f09a86'); p(hx + hb - 2, ay + 2, 1, 1, '#f09a86'); p(cx - 1, ay + 3, 2, 1, dunkler(l.haut, 0.65)); }
    else { p(hx + hb - 3, ay, 1, 2, '#22313a'); p(hx + hb - 2, ay + 2, 1, 1, '#f09a86'); p(hx + hb, ay + 1, 1, 1, l.haut); }
    if (l.bart) r === 0 ? (p(hx + 1, yK + kh - 2, hb - 2, 2, H2), p(cx - 1, yK + kh - 2, 2, 1, dunkler(l.haut, 0.65))) : p(hx + hb - 5, yK + kh - 2, 5, 2, H2);
    if (!glatze) {
      p(hx, yK, hb, 3, H1); p(hx + 1, yK - 1, hb - 2, 1, H1); p(hx, yK + 2, 1, 3, H2);
      if (r === 0) { p(hx + hb - 1, yK + 2, 1, 3, H2); p(hx + 3, yK + 3, 3, 1, H1); } else { p(hx, yK, 4, kh - 3, H1); if (lang) p(hx - 1, yK + 1, 4, kh + 2, H1); }
    } else p(hx + 2, yK + 1, 2, 1, '#ffffff66');
  }
  if (gesicht && r === 0) miene(p, l, gesicht, cx, hx, hb, yK + 5);
  if (l.frisur === 'dutt') { p(cx - 2, yK - 4, 4, 3, H1); p(cx + 1, yK - 4, 1, 3, H2); }
  if (lock) { for (let i = 0; i < hb + 1; i += 3) p(hx - 1 + i, yK - 2, 3, 3, i % 2 ? H1 : H2); p(hx - 2, yK + 1, 2, 5, H1); p(hx + hb, yK + 1, 2, 5, H2); }
  if (trage) {
    if (r === 0) { p(cx - 3, yR + 2, 6, 5, '#f4ead2'); p(cx - 2, yR, 4, 4, l.haut); p(cx - 2, yR, 4, 1, trage); p(cx - 1, yR + 2, 1, 1, '#22313a'); p(cx + 1, yR + 2, 1, 1, '#22313a'); }
    if (r === 3) { p(cx + 2, yR + 2, 4, 5, '#f4ead2'); p(cx + 3, yR, 3, 4, l.haut); p(cx + 3, yR, 3, 1, trage); }
    if (r === 1) { p(cx - 4, yR + 1, 1, 6, '#f4ead2'); p(cx + 3, yR + 1, 1, 6, '#f4ead2'); }
  }
}
// Große Gefühle für die Filme. ay = Höhe der Augen
function miene(p, l, art, cx, hx, hb, ay) {
  const A = '#22313a', a1 = hx + 2, a2 = hx + hb - 3, lid = (a) => { p(a - 1, ay, 3, 2, l.haut); p(a - 1, ay + 1, 3, 1, A); }; p(cx - 2, ay + 3, 4, 1, l.bart ? dunkler(l.haar, 0.8) : l.haut);
  if (art === 'freut') { p(cx - 2, ay + 2, 4, 1, A); p(cx - 1, ay + 3, 2, 1, '#e5484d'); }
  else if (art === 'staunt') { for (const a of [a1, a2]) { p(a - 1, ay - 1, 3, 3, '#fff'); p(a, ay, 1, 1, A); } p(cx - 1, ay + 2, 2, 2, A); }
  else if (art === 'heult') { lid(a1); lid(a2); p(cx - 2, ay + 2, 4, 2, A); p(cx - 1, ay + 3, 2, 1, '#e5484d'); }
  else if (art === 'schlaeft') { lid(a1); lid(a2); p(cx - 1, ay + 3, 2, 1, A); }
}
// Wo in der Figur die Augen sitzen, in Pixeln der Figur: [links, rechts, Höhe]
export const augen = (g) => { if (g < 0) return [9, 14, 20]; const y = 27 - [7, 3, 3, 4, 5][g] - [8, 4, 5, 6, 6][g]; return g ? [10, 14, y] : [9, 14, y]; };
function krabbelt(p, l, r, s) {
  const d = dunkler(l.oben), v = s ? (s === 1 ? 1 : -1) : 0;
  if (r === 3) { p(5, 23, 11, 5, l.oben); p(4, 22, 5, 5, '#f7f3e6'); p(6 - v, 28, 3, 2, d); p(13 + v, 28, 2, 2, l.haut); p(14, 17, 8, 8, l.haut); p(14, 16, 7, 3, l.haar); p(19, 20, 1, 2, '#22313a'); }
  else if (r === 0) { p(8, 23, 8, 5, l.oben); p(7 + v, 28, 2, 2, l.haut); p(15 - v, 28, 2, 2, l.haut); p(7, 16, 10, 9, l.haut); p(8, 15, 8, 3, l.haar); p(9, 20, 1, 2, '#22313a'); p(14, 20, 1, 2, '#22313a'); p(11, 23, 2, 1, dunkler(l.haut, 0.65)); }
  else { p(8, 19, 8, 6, l.oben); p(7, 22, 10, 7, '#f7f3e6'); p(8, 13, 8, 7, l.haar); p(7 + v, 28, 3, 2, d); p(14 - v, 28, 3, 2, d); }
}
function kontur(x) {
  const d = x.getImageData(0, 0, W, H), a = d.data, voll = (i, j) => i >= 0 && j >= 0 && i < W && j < H && a[(j * W + i) * 4 + 3] > 200, neu = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (!voll(i, j) && (voll(i - 1, j) || voll(i + 1, j) || voll(i, j - 1) || voll(i, j + 1))) neu.push((j * W + i) * 4);
  for (const k of neu) { a[k] = 43; a[k + 1] = 38; a[k + 2] = 52; a[k + 3] = 255; }
  x.putImageData(d, 0, 0);
}
export function zeichneFigur(ctx, look, x, y, richtung, schritt, o) {
  ctx.fillStyle = 'rgba(30,30,50,.22)'; ctx.beginPath(); ctx.ellipse(x, y, o?.groesse ? 5 : 6.5, 2.4, 0, 0, 7); ctx.fill();
  ctx.drawImage(figur(look, richtung, schritt, o), x - 12, y - 30);
}
export function kinderwagen(ctx, x, y, r) {
  const p = (a, b, w, h, f) => { ctx.fillStyle = f; ctx.fillRect(x + a, y + b, w, h); };
  ctx.fillStyle = 'rgba(30,30,50,.22)'; ctx.fillRect(x - 7, y, 15, 2);
  p(-8, -12, 16, 9, '#22313a'); p(-7, -11, 14, 7, '#e5484d'); p(-7, -5, 14, 1, '#b03338');
  if (r === 3 || r === 2) { const s = r === 3 ? -7 : 1; p(s - 1, -17, 8, 7, '#22313a'); p(s, -16, 6, 6, '#c93b40'); } else { p(-7, -17, 14, 6, '#22313a'); p(-6, -16, 12, 5, '#c93b40'); if (r === 0) p(-3, -12, 6, 4, '#f6cba4'); }
  p(-7, -3, 4, 4, '#22313a'); p(3, -3, 4, 4, '#22313a'); p(-6, -2, 2, 2, '#dfe6e8'); p(4, -2, 2, 2, '#dfe6e8');
}
export function schrittVon(z, geht) { return geht ? [0, 1, 0, 2][Math.floor(z * 8) % 4] : 0; }
