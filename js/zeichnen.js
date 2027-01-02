// Malt die Stadt und die Schauplätze: Kamera, Figuren, Schilder, Sprechblasen, Nachtlicht, Zielpfeil.
import { G, hausgast } from './zustand.js';
import { dabei, kinder, schlaefer } from './kinder.js';
import { $ } from './ui.js';
import { zeichneFigur, kinderwagen, schrittVon } from './figuren.js';
import { iconCanvas } from './icons.js';
import { schneit } from './besonders.js';

const c = $('welt'), x = c.getContext('2d');
let z = 3, dpr = 1, zeit = 0;
export const kam = { x: 0, y: 0, b: 0, h: 0 };
export function groesse() {
  dpr = Math.min(3, devicePixelRatio || 1); const w = Math.round((c.clientWidth || innerWidth) * dpr), h = Math.round((c.clientHeight || innerHeight) * dpr);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  z = Math.max(1, Math.round(Math.min(w / 205, h / 205))); kam.b = w / z; kam.h = h / z;
}
export const zuWelt = (px, py) => ({ x: px * dpr / z + kam.x, y: py * dpr / z + kam.y });
export function folge(karte, p, sofort) {
  const w = karte.b * 16, h = karte.h * 16, zx = w < kam.b ? (w - kam.b) / 2 : Math.max(0, Math.min(w - kam.b, p.x - kam.b / 2)), hud = 34, zy = h + hud < kam.h ? (h - kam.h - hud) / 2 : Math.max(-hud, Math.min(h - kam.h + 30, p.y - 8 - kam.h / 2));
  const f = sofort ? 1 : 0.16; kam.x += (zx - kam.x) * f; kam.y += (zy - kam.y) * f;
}
const sicht = (a, b, r = 40) => a > kam.x - r && a < kam.x + kam.b + r && b > kam.y - r && b < kam.y + kam.h + r + 20;
export function icon(name, a, b, g = 1.5) { x.drawImage(iconCanvas(name), Math.round(a - 5 * g), Math.round(b - 5 * g), 10 * g, 10 * g); }

function boden(karte) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = !karte.innen ? '#31546a' : schneit() ? '#f3f8fc' : '#7db954'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = false;
  x.setTransform(z, 0, 0, z, -Math.round(kam.x * z), -Math.round(kam.y * z)); x.drawImage(karte.innen && schneit() ? karte.schneeBild() : karte.bild(), 0, 0);
}
function sortiert(karte, extra) {
  const l = extra.slice(); for (const d of karte.dinge) if (sicht(d.x + d.w / 2, d.y + d.h / 2, 90)) l.push({ s: d.sort, mal: () => d.mal(x, d.x, d.y) });
  l.sort((a, b) => a.s - b.s); for (const d of l) d.mal();
}
const aufSchirm = (a, b) => [Math.round((a - kam.x) * z), Math.round((b - kam.y) * z)];
function schrift(px, art = '700') { x.font = `${art} ${Math.round(px * dpr)}px "Pixelify Sans", monospace`; }
export function blase(text, a, b, art = '') {
  x.setTransform(1, 0, 0, 1, 0, 0); x.font = `800 ${Math.round(14 * dpr)}px "Nunito Sans", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  const zeilen = []; let l = ''; for (const w of String(text).split(' ')) { const n = l ? l + ' ' + w : w; if (x.measureText(n).width > 170 * dpr && l) { zeilen.push(l); l = w; } else l = n; } zeilen.push(l);
  const w = Math.max(...zeilen.map((t) => x.measureText(t).width)) + 16 * dpr, h = zeilen.length * 18 * dpr + 8 * dpr; let [px, py] = aufSchirm(a, b); px = Math.max(w / 2 + 64 * dpr, Math.min(c.width - w / 2 - 8 * dpr, px)); py = Math.max(h + 118 * dpr, py);
  const q = 3 * dpr; x.fillStyle = '#22313a'; x.fillRect(px - w / 2 - q, py - h - q + 0, w + 2 * q, h + 2 * q); x.fillRect(px - 5 * dpr, py, 10 * dpr, 9 * dpr); x.fillStyle = art === 'herz' ? '#ffe1e4' : '#fff6dc'; x.fillRect(px - w / 2, py - h, w, h); x.fillRect(px - 2 * dpr, py, 4 * dpr, 6 * dpr);
  x.fillStyle = '#22313a'; zeilen.forEach((t, i) => x.fillText(t, px, py - h + (i * 18 + 13) * dpr));
}
function schild(text, a, b) { x.setTransform(1, 0, 0, 1, 0, 0); schrift(14); x.textAlign = 'center'; x.textBaseline = 'middle'; const [px, py] = aufSchirm(a, b), w = x.measureText(text).width + 14 * dpr; x.fillStyle = '#22313ae0'; x.fillRect(px - w / 2, py - 11 * dpr, w, 21 * dpr); x.fillStyle = '#fff6dc'; x.fillText(text, px, py); }
function pfeil(ziel, p) { // hüpft über dem Ziel oder zeigt vom Bildschirmrand hin
  const huepf = Math.sin(zeit * 5) * 2, a = ziel.x, b = ziel.y - (ziel.hoch ?? 26);
  if (a > kam.x + 12 && a < kam.x + kam.b - 12 && b > kam.y + 40 && b < kam.y + kam.h - 12) { welt(); x.fillStyle = '#22313a'; x.beginPath(); x.moveTo(a - 7, b - 8 + huepf); x.lineTo(a + 7, b - 8 + huepf); x.lineTo(a, b + 3 + huepf); x.fill(); x.fillStyle = '#ffc93c'; x.beginPath(); x.moveTo(a - 5, b - 7 + huepf); x.lineTo(a + 5, b - 7 + huepf); x.lineTo(a, b + 1 + huepf); x.fill(); return; }
  welt(); const w = Math.atan2(ziel.y - p.y, ziel.x - p.x), r = 34 + huepf; x.save(); x.translate(p.x + Math.cos(w) * r, p.y - 12 + Math.sin(w) * r); x.rotate(w); x.fillStyle = '#22313a'; x.beginPath(); x.moveTo(-7, -8); x.lineTo(9, 0); x.lineTo(-7, 8); x.fill(); x.fillStyle = '#ffc93c'; x.beginPath(); x.moveTo(-5, -5); x.lineTo(6, 0); x.lineTo(-5, 5); x.fill(); x.restore();
}
const welt = () => { x.setTransform(z, 0, 0, z, -Math.round(kam.x * z), -Math.round(kam.y * z)); x.imageSmoothingEnabled = false; };
let nc = null;
function nacht(a, lampen) {
  if (a < 0.03) return; nc ||= document.createElement('canvas'); const w = Math.ceil(kam.b / 2), h = Math.ceil(kam.h / 2); if (nc.width !== w || nc.height !== h) { nc.width = w; nc.height = h; }
  const n = nc.getContext('2d'); n.globalCompositeOperation = 'source-over'; n.clearRect(0, 0, w, h); n.fillStyle = `rgba(22,30,74,${a})`; n.fillRect(0, 0, w, h); n.globalCompositeOperation = 'destination-out';
  for (const [lx, ly, r = 62] of lampen) if (sicht(lx, ly, r)) { const a0 = (lx - kam.x) / 2, b0 = (ly - kam.y) / 2, g = n.createRadialGradient(a0, b0, 2, a0, b0, r / 2); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); n.fillStyle = g; n.fillRect(a0 - r / 2, b0 - r / 2, r, r); }
  welt(); x.imageSmoothingEnabled = true; x.drawImage(nc, kam.x, kam.y, w * 2, h * 2); x.imageSmoothingEnabled = false;
}
const person = (look, p, o, rad) => ({ s: p.y, mal: () => zeichneFigur(x, look, Math.round(p.x), Math.round(p.y) - (rad ? 4 : 0), p.r, rad ? 0 : schrittVon(zeit, p.geht), o) });
function partikel(liste) { for (const t of liste) { x.globalAlpha = Math.min(1, t.t * 1.6); icon(t.icon, t.x + Math.sin(t.t * 5 + t.x) * 3, t.y, t.g || 1); x.globalAlpha = 1; } }

// Schneeflocken fallen in Weltkoordinaten, damit sie beim Laufen nicht mitkleben. Drinnen schneit es nicht
function flocken(karte) {
  welt(); const B = kam.b + 20, H = kam.h + 20, mod = (a, b) => ((a % b) + b) % b;
  for (let i = 0; i < 90; i++) { const g = i % 3 ? 1 : 2, v = 15 + i % 7 * 4, a = kam.x - 10 + mod(i * 97.3 + Math.sin(zeit * 0.9 + i) * 7 + zeit * 5 - kam.x, B), b = kam.y - 10 + mod(i * 53.7 + zeit * v - kam.y, H); if (karte.innen?.(a, b)) continue; x.fillStyle = i % 4 ? '#ffffff' : '#d3e4f0'; x.fillRect(Math.round(a), Math.round(b), g, g); }
}
// Was der Besuch liegen ließ: feste Plätze im Wohnzimmer, mehr Unordnung = mehr Plätze
const KRAM = [['kloetze', 15, 12.8], ['banane', 21.4, 13.2], ['ente', 17, 15.7], ['schuh', 22.3, 15.6], ['keks', 15.2, 15], ['robo', 20.4, 12.9], ['buch', 14.2, 13.9], ['muetze', 22.8, 14.2], ['gurke', 18.7, 14.1], ['ball', 16.3, 13.9], ['creme', 11.7, 15.2], ['auto', 14.9, 16.6]];
function auto(a) { // von oben gezeichnet
  const p = (q, w, e, r, f) => { x.fillStyle = f; x.fillRect(Math.round(a.x + (a.dx ? q * a.dx : w)) - (a.dx && a.dx < 0 ? e : 0), Math.round(a.y + (a.dx ? w : q * a.dy)) - (!a.dx && a.dy < 0 ? e : 0), a.dx ? e : r, a.dx ? r : e); };
  p(-15, -8, 30, 16, '#2b2634'); p(-14, -7, 28, 14, a.f); p(-7, -6, 13, 12, '#2b2634'); p(-5, -5, 8, 10, a.f); p(3, -5, 3, 10, '#cfe9ec'); p(-7, -5, 2, 10, '#cfe9ec'); p(12, -6, 2, 3, '#ffe9a0'); p(12, 3, 2, 3, '#ffe9a0');
}

export function maleStadt(R, dt) {
  zeit += dt; const S = G.S, k = G.karte, st = G.kapitel.stufe, P = R.p, d = [], drin = k.innen(P.x, P.y), mehrere = S.babys.length > 0, alle = kinder(), hier = dabei(), ort = (q) => q.nr ? R.geschwister[q.nr - 1] || P : R.kind,
    klein = hier.filter((q) => !q.laeuft && !q.betreut), frei = (q) => mehrere && drin && q.stufe >= 4, getragen = S.rad ? null : klein.find((q) => q.daten.kind === 'trage' && !frei(q)) || (mehrere ? klein.find((q) => !frei(q)) : null), trage = getragen ? getragen.figur.haar : null;
  folge(k, P); boden(k);
  if (S.unordnung >= 8) for (const [i, a, b] of KRAM.slice(0, Math.ceil(S.unordnung / 100 * KRAM.length))) d.push({ s: b * 16 - 12, mal: () => icon(i, a * 16, b * 16, 1.1) });
  if (S.rad) d.push({ s: P.y + 1, mal: () => { radfahren(P, S); } }); 
  const rund = !!S.babyAb && S.kap > S.babySeit, traegt = S.ich.w || !S.partner.w ? 'ich' : 'partner';
  d.push(person(S.ich, P, { groesse: 0, trage, bauch: rund && traegt === 'ich' }, S.rad));
  const malKind = (q, p, im) => {
    if (!q.laeuft) { if (drin || im) d.push(person(q.figur, p, { groesse: -1 })); else { const [a, b] = [[0, 13], [0, -11], [-15, 1], [15, 1]][P.r]; d.push({ s: P.y + b, mal: () => kinderwagen(x, Math.round(P.x + a), Math.round(P.y + b), P.r) }); } }
    else d.push(person(q.figur, p, { groesse: q.daten.groesse }));
  };
  const Q = R.partner, beiPartner = alle.filter((q) => Q.da && (q.ort === 'partner' || q.betreut && !S.rad)), pTrage = beiPartner.find((q) => q.daten.kind === 'trage');
  if (!S.rad) for (const q of hier) if (q !== getragen && !beiPartner.includes(q)) malKind(q, ort(q));
  beiPartner.filter((q) => q !== pTrage).forEach((q, i) => malKind(q, { x: Q.x + (i ? -11 : 11), y: Q.y + 2, r: Q.r, geht: Q.geht }, true));
  if (R.gast) d.push(person(hausgast().figur, R.gast, { groesse: 0 }));
  if (R.partner.da) d.push(person(S.partner, R.partner, { groesse: 0, trage: pTrage ? pTrage.figur.haar : null, bauch: rund && traegt === 'partner' }));
  for (const w of R.leute) d.push(person(w.look, w, { groesse: w.g || 0 }));
  for (const a of R.autos) if (sicht(a.x, a.y)) d.push({ s: a.y + 7, mal: () => auto(a) });
  if (!S.rad && sicht(k.orte.rad.x, k.orte.rad.y)) d.push({ s: k.orte.rad.y - 2, mal: () => k.mal.rad(x, k.orte.rad.x - 11, k.orte.rad.y - 16) });
  if (S.buch) d.push({ s: S.buch.y, mal: () => { icon('buch', S.buch.x, S.buch.y - 6, 1.2); if (Math.floor(zeit * 2) % 2) icon('stern', S.buch.x + 6, S.buch.y - 13, 0.6); } });
  if (G.kapitel.fest === 'weihnachten') d.push({ s: 13 * 16 + 14, mal: () => { k.mal.baum(1)(x, 21.5 * 16, 12.6 * 16); const F = ['#e5484d', '#ffc93c', '#4f9fd8']; for (let i = 0; i < 7; i++) { x.fillStyle = F[(i + Math.floor(zeit * 2)) % 3]; x.fillRect(21.5 * 16 + [1, 12, 5, 9, 2, 14, 7][i], 12.6 * 16 + [-12, -11, -17, -6, -3, -3, 1][i], 2, 2); } icon('stern', 21.5 * 16 + 8, 12.6 * 16 - 23, 0.8); } });
  if (G.kapitel.fest === 'geburtstag') for (let i = 0; i < 6; i++) d.push({ s: 11 * 16, mal: () => { x.fillStyle = ['#e5484d', '#ffc93c', '#4f9fd8', '#6bb04a', '#ff9db0', '#9277c9'][i]; x.fillRect(13.6 * 16 + i * 24, 11 * 16 - 3 + Math.sin(zeit * 2 + i) * 2, 7, 9); x.fillStyle = '#2b2634'; x.fillRect(13.6 * 16 + i * 24 + 3, 11 * 16 + 6 + Math.sin(zeit * 2 + i) * 2, 1, 7); } });
  sortiert(k, d);
  const imBett = schlaefer(), b0 = k.orte.kinderbett; imBett.forEach((q, i) => { const a = b0.x - 9 + i * 9; x.fillStyle = q.figur.haar; x.fillRect(a, 5 * 16 - 3, 8, 5); x.fillStyle = q.figur.haut; x.fillRect(a + 1, 5 * 16 + 1, 6, 3); });
  partikel(R.partikel); if (schneit()) flocken(k);
  const h = S.min / 60, dunkel = h < 7 ? 0.45 * (7 - h) : h > 18.5 ? Math.min(0.58, (h - 18.5) * 0.23) : 0;
  nacht(Math.min(0.58, dunkel), [...k.lampen, [P.x, P.y - 8, 44]]);
  welt(); for (const [o, i] of R.hinweise) { const p = k.orte[o]; if (sicht(p.x, p.y)) { x.fillStyle = '#22313a'; x.fillRect(p.x - 9, p.y - 45 + Math.sin(zeit * 4) * 1.5, 18, 18); x.fillStyle = '#fff6dc'; x.fillRect(p.x - 8, p.y - 44 + Math.sin(zeit * 4) * 1.5, 16, 16); icon(i, p.x, p.y - 36 + Math.sin(zeit * 4) * 1.5, 1.2); } }
  if (R.ziel) pfeil({ ...R.ziel, hoch: R.hinweise.some(([o]) => o === R.ziel.ort) ? 50 : 26 }, P);
  welt(); for (const n of S.alarm.wer) { const q = alle[n], p = S.alarm.art === 'nacht' ? { x: b0.x - 4 + n * 9, y: 96 } : ort(q); icon('alarm', p.x, p.y - 34 - Math.abs(Math.sin(zeit * 7)) * 4, 1.3); }
  if (S.spiel.id) { const l = S.spiel.wer.map((n) => ort(alle[n])); icon('kloetze', (l[0].x + l[1].x) / 2, Math.min(l[0].y, l[1].y) - 34 + Math.sin(zeit * 3) * 2, 1.1); }
  if (imBett.length && !S.alarm.art && sicht(k.orte.kinderbett.x, 80)) { x.setTransform(1, 0, 0, 1, 0, 0); schrift(17); x.fillStyle = '#fff'; x.textAlign = 'center'; const [a, b] = aufSchirm(k.orte.kinderbett.x + 4, 66 - (zeit * 6) % 10); x.fillText('z z z', a, b); }
  for (const s of k.schilder) if (sicht(s.x, s.y) && Math.hypot(s.x - P.x, s.y - P.y) < 150) schild(s.text, s.x, s.y);
  for (const b of R.blasen) blase(b.text, b.wer ? b.wer.x : b.x, (b.wer ? b.wer.y : b.y) - (b.hoch || 30), b.art);
}
function radfahren(P, S) {
  const a = Math.round(P.x), b = Math.round(P.y); G.karte.mal.rad(x, a - 11, b - 12);
  dabei().forEach((q, i) => { x.fillStyle = q.figur.haar; x.fillRect(a - 1 - i * 8, b - 17, 7, 4); x.fillStyle = q.figur.haut; x.fillRect(a - i * 8, b - 14, 6, 4); });
}

export function maleSchauplatz(s, dt) {
  zeit += dt; if (s.d.art === 'fahrt') return maleFahrt(s);
  const k = s.karte, d = [], S = G.S; folge(k, s.p); boden(k);
  d.push(person(S.ich, s.p, { groesse: 0 }));
  for (const q of s.kinder) d.push(person(q.look, q, { groesse: q.g }));
  for (const l of s.lock) d.push({ s: l.y, mal: () => { x.globalAlpha = l.sperre > s.zeit ? 0.45 : 1; k.mal.icon(l.bild, l.gross || 1.8)(x, l.x - 8, l.y - 13); x.globalAlpha = 1; } });
  for (const q of s.ziele) d.push({ s: q.y - 1, mal: () => { x.globalAlpha = q.ok ? 0.35 : 1; k.mal.icon(q.bild, 1.8)(x, q.x - 8, q.y - 13); x.globalAlpha = 1; if (q.ok) { x.fillStyle = '#2b2634'; x.fillRect(q.x - 7, q.y - 12, 14, 9); x.fillStyle = '#7cc95a'; x.fillRect(q.x - 6, q.y - 11, 12, 7); x.fillStyle = '#fff'; x.fillRect(q.x - 4, q.y - 8, 2, 2); x.fillRect(q.x - 2, q.y - 6, 2, 2); x.fillRect(q.x, q.y - 8, 2, 2); x.fillRect(q.x + 2, q.y - 10, 2, 2); } } });
  if (s.aus) d.push({ s: s.aus.y - 6, mal: () => { x.fillStyle = '#2b2634'; x.fillRect(s.aus.x - 9, s.aus.y - 11, 18, 16); x.fillStyle = '#7cc95a'; x.fillRect(s.aus.x - 8, s.aus.y - 10, 16, 14); for (let i = 0; i < 3; i++) { x.fillStyle = '#ffffffaa'; x.fillRect(s.aus.x - 4 + i, s.aus.y - 6 + i * 3, 8 - i * 2, 2); } } });
  sortiert(k, d);
  if (s.d.schnee) flocken(k);
  if (s.d.licht === 'nacht') nacht(0.62, [[s.p.x, s.p.y - 8, 90], ...s.kinder.map((q) => [q.x, q.y - 6, 60]), ...s.ziele.filter((q) => !q.ok).map((q) => [q.x, q.y - 4, 50])]);
  welt(); for (const q of s.kinder) if (q.ziel) icon('ausruf', q.x, q.y - 36 - Math.abs(Math.sin(zeit * 8)) * 3, 1.1);
  if (s.redet) { const v = s.redet.stand / s.redet.dauer; x.fillStyle = '#22313a'; x.fillRect(s.p.x - 15, s.p.y - 40, 30, 7); x.fillStyle = '#fff6dc'; x.fillRect(s.p.x - 14, s.p.y - 39, 28, 5); x.fillStyle = '#2f6f9f'; x.fillRect(s.p.x - 14, s.p.y - 39, 28 * v, 5); }
  const z0 = s.pfeil?.(); if (z0) pfeil(z0, s.p);
  for (const q of s.kinder) if (q.blase) blase(q.blase.text, q.x, q.y - 30);
}
function maleFahrt(s) {
  welt(); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#8cc75f'; x.fillRect(0, 0, c.width, c.height);
  const f = Math.min(c.width / 205, c.height / 300), mx = c.width / 2, my = c.height * 0.62; x.setTransform(f, 0, 0, f, mx, my); x.imageSmoothingEnabled = false;
  const o = -my / f, u = (c.height - my) / f; x.fillStyle = '#d9d3c3'; x.fillRect(-68, o, 136, u - o); x.fillStyle = '#6f7781'; x.fillRect(-60, o, 120, u - o); x.fillStyle = '#f0ebdd';
  for (let y = o - 40 + (s.strasse % 40); y < u; y += 40) { x.fillRect(-20, y, 2, 20); x.fillRect(18, y, 2, 20); }
  for (let i = -8; i < 9; i++) for (const q of [-1, 1]) { const y = ((i * 70 + s.strasse) % 1190 + 1190) % 1190 - 595; x.save(); x.translate(q * (92 + (i * 37 % 20)), y); G.stadt.mal.baum(i & 1)(x, -8, -8); x.restore(); }
  for (const v of s.verkehr) { auto({ x: v.x, y: v.y, dx: 0, dy: v.hit ? 1 : -1, f: v.f }); if (v.lkw) { x.fillStyle = '#2b2634'; x.fillRect(v.x - 9, v.y - 2, 18, 26); x.fillStyle = '#f4ead2'; x.fillRect(v.x - 8, v.y - 1, 16, 24); } }
  const w = s.wackel > 0 ? Math.sin(s.zeit * 22) * 1.5 : 0; auto({ x: s.auto + w, y: 40, dx: 0, dy: -1, f: '#e5706b' }); kinder().forEach((q, i, l) => { x.fillStyle = q.figur.haar; x.fillRect(s.auto + w - 2 + (i - (l.length - 1) / 2) * 6, 44, 5, 4); });
  if (s.blase) { kam.x = 0; kam.y = 0; blase(s.blase.text, (mx + s.auto * f) / z, (my + 10 * f) / z); }
  if (s.snack > 0) { x.setTransform(1, 0, 0, 1, 0, 0); schrift(14); x.fillStyle = '#22313a'; x.textAlign = 'center'; x.fillText('Mampf …', mx + s.auto * f, my + 74 * f); }
}
