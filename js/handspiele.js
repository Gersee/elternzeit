// Minispiele zum Anfassen: Zähneputzen, Löffeln, Anziehen, Tesafilm. Mit dem Finger ziehen oder mit den Pfeiltasten steuern.
// Geduld und Eigenschaften des Kindes machen sie leichter oder schwerer.
import { el, oeffne, schliesse, warte, spielKopf } from './ui.js';
import { werte } from './wirkung.js';
import { G, level, klemme, eigen, wahl } from './zustand.js';
import { fokusKind } from './kinder.js';
import { pauseKnopf } from './pause.js';
import { figur } from './figuren.js';
import { iconCanvas } from './icons.js';
import { ton, vibriere } from './ton.js';
import { haufen, greife, wurf } from './wuehlen.js';

export const B = 170, H = 132;
// aufbau(p, x, sag) liefert tick(dt, zeiger, rest 0-1) -> true | false | undefined. zeiger = { x, y, unten, taste, tasten }
// zeiger.tipp = { x, y }, wenn der Finger gerade aufgesetzt hat, zeiger.druck = gerade gedrückte Taste. Beides gilt nur für ein Bild, auch wenn es kürzer war
// zeiger.schluss = eigener Satz am Ende statt „Geschafft!“
// greifen: true = Pfeiltasten bewegen nur, die Leertaste hält fest. Sonst gilt jede Pfeiltaste auch als Druck
export function flaeche(titel, hinweis, zeit, aufbau, greifen = false) {
  return new Promise((fertig) => {
    const c = el('canvas', { width: B * 3, height: H * 3, 'aria-label': titel }), info = el('p', { class: 'info' }, hinweis), band = el('b'), x = c.getContext('2d');
    c.style.cssText = 'width:100%;aspect-ratio:170/132;max-height:52dvh;object-fit:contain;touch-action:none;display:block;image-rendering:pixelated;margin:auto';
    oeffne(el('div', { class: 'spiel', tabindex: -1, autofocus: true }, el('h2', {}, titel), pauseKnopf(), spielKopf(), info, c, el('div', { class: 'uhrband' }, band)), titel);
    x.scale(3, 3); x.imageSmoothingEnabled = false;
    const p = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); }, z = { x: B / 2, y: H - 20, unten: false, tasten: new Set(), tipp: null, druck: '', brief: [] }, tasten = z.tasten, sag = (t) => { info.textContent = t; };
    const ort = (e) => { const r = c.getBoundingClientRect(), s = Math.min(r.width / B, r.height / H); z.x = klemme((e.clientX - r.left - (r.width - B * s) / 2) / s, 0, B); z.y = klemme((e.clientY - r.top - (r.height - H * s) / 2) / s, 0, H); };
    c.addEventListener('pointerdown', (e) => { e.preventDefault(); z.unten = true; z.taste = false; ort(e); z.tipp = { x: z.x, y: z.y }; try { c.setPointerCapture(e.pointerId); } catch { /* egal */ } });
    c.addEventListener('pointermove', (e) => { if (z.unten || e.pointerType === 'mouse') ort(e); }); c.addEventListener('pointerup', () => { z.unten = false; }); c.addEventListener('pointercancel', () => { z.unten = false; });
    const td = (e) => { if (z.schreibt && !G.pausiert && !e.ctrlKey && !e.metaKey && (e.key === 'Backspace' || /^[a-zäöü]$/i.test(e.key))) { e.preventDefault(); e.stopPropagation(); z.brief.push(e.key === 'Backspace' ? '⌫' : e.key.toUpperCase()); return; } if (e.code.startsWith('Arrow') || e.code === 'Space') { e.preventDefault(); if (!e.repeat) z.druck = e.code; tasten.add(e.code); } }, tu = (e) => tasten.delete(e.code);
    document.addEventListener('keydown', td, true); document.addEventListener('keyup', tu, true);
    const tick = aufbau(p, x, sag); let rest = zeit, t0 = performance.now(), an = true;
    const bild = async (t) => {
      if (!an) return; const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; if (G.pausiert) return void requestAnimationFrame(bild); rest -= dt; band.style.width = klemme(rest / zeit * 100) + '%';
      const v = 95 * dt; if (greifen && (tasten.size || z.taste)) { z.taste ||= true; z.unten = tasten.has('Space'); } if (tasten.size) { if (!greifen) z.unten = true; if (tasten.has('ArrowLeft')) z.x -= v; if (tasten.has('ArrowRight')) z.x += v; if (tasten.has('ArrowUp')) z.y -= v; if (tasten.has('ArrowDown')) z.y += v; z.x = klemme(z.x, 0, B); z.y = klemme(z.y, 0, H); }
      let e = tick(dt, z, rest / zeit); G.schreibt = !!z.schreibt; z.tipp = null; z.druck = ''; if (e === undefined && rest <= 0) e = false;
      if (e === undefined) return requestAnimationFrame(bild);
      an = false; G.schreibt = false; document.removeEventListener('keydown', td, true); document.removeEventListener('keyup', tu, true); sag(z.schluss || (e ? 'Geschafft!' : 'Das war wohl nichts.')); ton(e ? 'gut' : 'schlecht'); vibriere(e ? 20 : 80); await warte(700); schliesse(); fertig(e);
    };
    requestAnimationFrame(bild);
  });
}
const zappel = () => eigen().reduce((s, e) => s + (e.zappelig || 0), 0);
const ruhig = (lvl) => klemme(level('kind:geduld') * 0.09 + lvl * 0.06 - zappel() * 0.15, 0, 1.1);
export const kopf = (p, l, x, y, offen, augen = 1) => { // großes Gesicht, Mitte x/y
  p(x - 41, y - 40, 82, 80, '#2b2634'); p(x - 40, y - 39, 80, 78, l.haut); p(x - 47, y - 6, 8, 16, '#2b2634'); p(x - 46, y - 5, 7, 14, l.haut); p(x + 39, y - 6, 8, 16, '#2b2634'); p(x + 39, y - 5, 7, 14, l.haut);
  p(x - 40, y - 39, 80, 18, l.haar); p(x - 40, y - 22, 8, 14, l.haar); p(x + 32, y - 22, 8, 14, l.haar); p(x - 12, y - 22, 20, 5, l.haar);
  for (const s of [-1, 1]) { if (augen) { p(x + s * 18 - 3, y - 8, 6, 10, '#22313a'); p(x + s * 18 - 2, y - 7, 2, 3, '#fff'); } else p(x + s * 18 - 5, y - 3, 10, 2, '#22313a'); p(x + s * 27 - 5, y + 8, 10, 5, '#f09a86'); }
  const h = offen * 17; p(x - 14, y + 13, 28, 4 + h, '#2b2634'); if (h > 3) { p(x - 12, y + 15, 24, h, '#8f2f3b'); p(x - 7, y + 12 + h, 14, 3, '#e5706b'); }
};
export const zeig = (x, icon, a, b, g) => x.drawImage(iconCanvas(icon), Math.round(a - 5 * g), Math.round(b - 5 * g), 10 * g, 10 * g);

// ---- Milchgebiss: 8 Zähne oben, 8 unten. Maße in Pixeln, von links nach rechts symmetrisch
const FORM = [['backe', 15, 17], ['eck', 12, 20], ['schneide', 12, 20], ['schneide', 16, 23]], FORM_U = [['backe', 16, 16], ['eck', 12, 18], ['schneide', 12, 18], ['schneide', 12, 18]];
function gebiss(stufe) {
  const aus = [];
  for (const r of [0, 1]) {
    const halb = (r ? FORM_U : FORM).slice(stufe <= 4 ? 2 : stufe <= 5 ? 1 : 0), reihe = [...halb, ...[...halb].reverse()], breit = reihe.reduce((a, [, w]) => a + w + 1, -1); let x = B / 2 - breit / 2;
    reihe.forEach(([typ, w, h], i) => { const mitte = (x + w / 2 - B / 2) / 60; if (!(stufe >= 12 && r && i === reihe.length / 2)) aus.push({ x, w, h, typ, r, bogen: mitte * mitte * 11, fern: Math.abs(mitte), s: 1, glanz: 0, rest: [Math.random(), Math.random(), i % 3] }); x += w + 1; }); // ab 6 fehlt unten einer: Wackelzahn
  }
  return aus;
}
// Ein Zahn, zeilenweise gemalt: schmal am Zahnfleisch, rund an der Schneide, Ecken spitz, Backenzähne mit Höckern
function maleZahn(p, x, q, y) {
  const { w, h, typ, r } = q, hell = '#fffaf0', schatten = q.fern > 0.75 ? '#d9ccb4' : '#e9dec8', zeile = (j) => r ? y + h - 1 - j : y + j; // j = 0 am Zahnfleisch
  for (let j = 0; j < h; j++) {
    const u = j / (h - 1); let ein = j === 0 ? 3 : j < 3 ? 2 : j < 7 ? 1 : 0;
    if (typ === 'schneide' && j >= h - 2) ein = j === h - 1 ? 2 : 1; if (typ === 'eck' && u > 0.62) ein = Math.round((u - 0.62) / 0.38 * (w / 2 - 1.5)); if (typ === 'backe' && j === h - 1) ein = 2;
    const a = q.x + ein, b = w - ein * 2; if (b <= 0) continue;
    p(a, zeile(j), b, 1, hell); p(a + b - 2, zeile(j), 2, 1, schatten); if (j < 3) p(a, zeile(j), b, 1, '#f1e3cd');
    if (typ === 'schneide' && j >= h - 3) p(a + 1, zeile(j), Math.max(0, b - 3), 1, '#eef4f7');
  }
  if (typ === 'backe') { p(q.x + w / 2 - 1, zeile(h - 1), 3, 1, '#8f2f3b'); p(q.x + w / 2, zeile(h - 2), 1, 1, '#cdbd9f'); p(q.x + w / 2, zeile(h - 5), 1, 3, '#dfd2ba'); }
  p(q.x + 3, Math.min(zeile(5), zeile(10)), 2, 6, '#ffffff');
  if (q.s > 0) { // Belag: gelb am Zahnfleisch, dazu Reste vom Abendbrot
    const s = klemme(q.s, 0, 1); x.globalAlpha = 0.25 + s * 0.6; const hoch = Math.round(h * (0.3 + s * 0.38));
    for (let j = 1; j < hoch; j++) { const e = (j < 3 ? 2 : 1) + (j > hoch - 3 ? 2 : 0); p(q.x + e, zeile(j), w - e * 2, 1, j < hoch / 2 ? '#d8b24a' : '#e8cd7c'); } x.globalAlpha = 1;
    if (s > 0.35) { const f = ['#6b4226', '#4d8f35', '#c8452f'][q.rest[2]], ax = Math.round(q.x + 2 + q.rest[0] * (w - 8)), ay = zeile(Math.round(h * (0.35 + q.rest[1] * 0.25))); p(ax, ay, 4, 2, f); p(ax + 1, ay - 1, 2, 4, f); }
  }
}
function maleMund(p, x, S, zahn, zu, dt) {
  const cx = B / 2, cy = 67, rx = 76, ry = 55 - zu * 17, rand = (X, a, b) => b * (1 - Math.abs(X / a) ** 2.7) ** (1 / 2.3);
  p(0, 0, B, H, S.haut); p(0, 0, B, 3, '#00000014'); p(cx - 17, 0, 12, 5, '#00000030'); p(cx + 5, 0, 12, 5, '#00000030'); p(cx - 26, 127, 52, 3, '#00000016'); // Nasenlöcher, Kinn
  for (let X = -rx - 7; X <= rx + 7; X++) { const o = rand(X, rx + 7.5, ry + 8), bogen = Math.abs(X) < 16 ? (1 - Math.abs(X) / 16) * 3 : 0; p(cx + X, cy - o + bogen, 1, o * 2 - bogen, '#a8434c'); p(cx + X, cy - o + bogen + 1, 1, o * 2 - bogen - 2, '#d9737a'); if (Math.abs(X) < 44) p(cx + X, cy + o - 5, 1, 2, '#f0a3a6'); }
  x.save(); x.beginPath(); for (let X = -rx; X <= rx; X++) { const o = rand(X, rx + 0.5, ry); x.rect(cx + X, cy - o, 1, o * 2); } x.clip();
  p(0, 0, B, H, '#5a1822'); p(cx - 40, cy - 22, 80, 40, '#43101a'); p(cx - 26, cy - 16, 52, 26, '#2f0a12'); p(cx - 4, cy - 24, 8, 12, '#b04a55'); p(cx - 3, cy - 13, 6, 4, '#c65f68'); // Rachen, Zäpfchen
  for (let X = -42; X <= 42; X++) { const o = 20 * Math.sqrt(1 - (X / 43) ** 2); p(cx + X, 92 - o - zu * 6, 1, 50, '#d8656e'); p(cx + X, 92 - o - zu * 6, 1, 2, '#ef9196'); } p(cx, 78 - zu * 6, 2, 24, '#b94c57'); // Zunge
  const oben = 26 + zu * 17, unten = 108 - zu * 17; // Zahnfleischkante oben / unten in der Mitte
  for (let X = -rx; X <= rx; X++) { const b = (X / 60) ** 2 * 11; p(cx + X, 0, 1, oben - b + 3, '#e27f88'); p(cx + X, oben - b - 4, 1, 2, '#f2a8ab'); p(cx + X, unten + b - 3, 1, 60, '#e27f88'); p(cx + X, unten + b + 4, 1, 2, '#f2a8ab'); }
  for (const q of [...zahn].sort((a, b) => b.fern - a.fern)) {
    const y = Math.round(q.r ? unten + q.bogen - q.h : oben - q.bogen); maleZahn(p, x, q, y);
    const g = q.r ? y + q.h - 2 : y; p(q.x - 1, g - (q.r ? 2 : 0), 3, 4, '#e27f88'); p(q.x + q.w - 1, g - (q.r ? 2 : 0), 3, 4, '#e27f88'); // Zahnfleisch zwischen den Zähnen
    if (q.glanz > 0) { q.glanz -= dt; const mx = Math.round(q.x + q.w / 2), my = y + Math.round(q.h / 2); p(mx - 5, my, 11, 1, '#ffffff'); p(mx, my - 5, 1, 11, '#ffffff'); p(mx - 2, my - 2, 5, 5, '#d5f2f6'); }
  }
  x.restore();
}
// Wohnzimmer für das Tesafilm-Spiel: Fernseher, Bild, Regal, Hase, schlafender Partner auf dem Sofa
function maleZimmer(p, x, partner, t) {
  p(0, 0, B, 94, '#f3dfb0'); for (let i = 0; i < B; i += 16) p(i, 0, 8, 94, '#efd8a2'); p(0, 94, B, 38, '#c98e54'); p(0, 92, B, 3, '#8f5d3a'); for (let i = 0; i < 4; i++) p(i * 50 + 12, 104 + (i % 2) * 12, 30, 1, '#b57a44');
  p(10, 8, 54, 38, '#22313a'); p(13, 11, 48, 30, '#31546a'); p(15, 13, 20, 3, '#5f8ba3'); p(30, 46, 14, 4, '#22313a'); // Fernseher
  p(84, 8, 34, 42, '#6b4226'); p(87, 11, 28, 36, '#cfe9ec'); p(87, 34, 28, 13, '#6bb04a'); p(104, 15, 6, 6, '#ffc93c'); // Bild
  p(128, 6, 36, 52, '#6b4226'); for (let r = 0; r < 3; r++) { p(131, 9 + r * 16, 30, 13, '#4a2d1a'); for (let i = 0; i < 6; i++) p(132 + i * 5, 11 + r * 16 + (i * 7 + r) % 3, 4, 11 - (i * 7 + r) % 3, ['#e5484d', '#4f9fd8', '#ffc93c', '#6bb04a', '#9277c9'][(i + r) % 5]); } // Regal
  p(6, 62, 94, 30, '#22313a'); p(7, 63, 92, 28, '#d9786a'); p(7, 76, 92, 15, '#c4604f'); p(52, 77, 1, 13, '#a84c3d'); // Sofa
  x.save(); x.translate(60, 72); x.rotate(Math.PI / 2); x.drawImage(figur({ ...partner }, 0, 0, {}), -14, -4, 30, 40); x.restore(); if (t % 2 < 1.3) { p(64, 55 - (t % 2) * 4, 5, 1, '#22313a'); p(67, 56 - (t % 2) * 4, 1, 1, '#22313a'); p(66, 57 - (t % 2) * 4, 1, 1, '#22313a'); p(64, 58 - (t % 2) * 4, 5, 1, '#22313a'); }
  zeig(x, 'hase', 132, 78, 2.6);
}

export const HAND = {
  zaehne(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl), { kraft, zeit } = werte.zaehne(lvl), stufe = G.S?.babys ? fokusKind().stufe : 9;
    return flaeche('Zähne putzen', 'Über jeden Zahn schrubben. Finger weg, wenn der Mund zugeht!', zeit, (p, x, sag) => {
      const S = fokusKind().figur, zahn = gebiss(stufe), schaum = [];
      let zu = 0, phase = 'offen', t = 2.4 + geduld * 1.6, bisse = 0, lx = 0, ly = 0, fest = 0, bx = B / 2, by = 118, stoss = 0;
      const spruch = ['„Neeeein!“', '„Fertig!“ (Nein.)', '„Ich kann das ALLEINE!“', '„Die Zahnpasta ist zu scharf!“', '„Hab schon gestern!“'];
      return (dt, z) => {
        t -= dt; fest -= dt; stoss += dt * 9;
        if (t <= 0) { if (phase === 'offen') { phase = 'warnung'; t = klemme(0.55 + geduld * 0.4 - schwer * 0.05, 0.4, 1.1); sag(wahl(spruch)); } else if (phase === 'warnung') { phase = 'zu'; t = 0.8 + Math.random() * 0.6; } else { phase = 'offen'; t = 1.5 + Math.random() * 1.4 + geduld * 1.7; sag('Schrubben!'); } }
        zu += ((phase === 'zu' ? 1 : phase === 'warnung' ? 0.18 + Math.sin(stoss * 3) * 0.06 : 0) - zu) * Math.min(1, dt * 14);
        if (fest <= 0) { bx = z.x; by = z.y; }
        const drin = by > 16 && by < 118;
        if (phase === 'zu' && zu > 0.7 && drin && fest <= 0 && z.unten) { bisse++; fest = 0.9; ton('daneben'); vibriere(90); sag(bisse > 2 ? 'Dreimal gebissen. Die Bürste kündigt.' : 'Zugebissen! Das war die Bürste. Meistens.'); if (bisse > 2) return false; }
        const weg = Math.hypot(bx - lx, by - ly); lx = bx; ly = by; let putzt = false;
        if (phase !== 'zu' && z.unten) for (const q of zahn) if (q.s > 0 && Math.abs(q.x + q.w / 2 - bx) < 13 && (q.r ? by > 70 && by < 116 : by > 16 && by < 64)) { putzt = true; q.s -= Math.min(weg, 14) * kraft + dt * 0.25; if (q.s <= 0) { q.glanz = 0.7; ton('treffer'); vibriere(8); } }
        if (putzt && weg > 1 && schaum.length < 26) schaum.push({ x: bx - 10 + Math.random() * 20, y: by - 6 + Math.random() * 10, r: 1.5 + Math.random() * 2.5, t: 0.9 });
        for (let i = schaum.length; i--;) { schaum[i].t -= dt; schaum[i].y += dt * 7; if (schaum[i].t <= 0) schaum.splice(i, 1); }
        maleMund(p, x, S, zahn, zu, dt);
        for (const q of schaum) { const r = Math.round(q.r); p(q.x - r, q.y - r + 1, r * 2, r * 2 - 2, '#ffffff'); p(q.x - r + 1, q.y - r, r * 2 - 2, r * 2, '#eaf7fb'); }
        const sx = Math.round(bx + (fest > 0 ? Math.sin(stoss * 5) * 2 : 0)), sy = Math.round(by);
        p(sx - 12, sy - 8, 24, 14, '#22313a'); for (let i = 0; i < 7; i++) p(sx - 11 + i * 3, sy - 7, 3, 7, i % 2 ? '#ffffff' : '#9fe0e6'); p(sx - 11, sy, 22, 5, '#4f9fd8'); p(sx - 11, sy, 22, 1, '#8cc6ec'); p(sx + 11, sy, 80, 7, '#22313a'); p(sx + 11, sy + 1, 80, 5, '#4f9fd8'); p(sx + 11, sy + 1, 80, 1, '#8cc6ec'); p(sx + 30, sy + 2, 26, 3, '#ffc93c');
        if (zahn.every((q) => q.s <= 0)) return true;
      };
    });
  },
  // Videokonferenz oben, Kind unten: beide bei Laune halten. Läuft das Kind durchs Bild, schnell die Kamera aus.
  jonglieren(titel, o, lvl, schwer) {
    const { fall, reaktion, zeit } = werte.jonglieren(lvl, schwer);
    return flaeche('Beides gleichzeitig', 'Halte oben den Chef und unten dein Kind bei Laune. Lange drücken!', zeit + 1, (p, x, sag) => {
      const CHEF = { haut: '#f2c49b', haar: '#b9bec4', frisur: 'kurz', oben: '#3a3a48', hose: '#22262e' }, LEUTE = [{ haut: '#8d5a3b', haar: '#2b2230', frisur: 'locken', oben: '#d63f45', hose: '#333333' }, { haut: '#f9dcc0', haar: '#a63f24', frisur: 'lang', oben: '#4d8f35', hose: '#333333' }];
      let chef = 75, kind = 75, uhr = 0, war = false, lauf = null, naechster = 3.2, aus = 0;
      const balken = (X, Y, v) => { p(X, Y, 62, 7, '#22313a'); p(X + 1, Y + 1, 60, 5, '#fff6dc'); p(X + 1, Y + 1, 60 * v / 100, 5, v < 28 ? '#e5484d' : v < 55 ? '#ffc93c' : '#6bb04a'); };
      return (dt, z) => {
        uhr += dt; aus = Math.max(0, aus - dt); const tempo = 1 + uhr / 26, neu = z.unten && !war; war = z.unten; const knopf = z.x > 128 && z.y > 46 && z.y < 70;
        if (neu && knopf) { aus = 1.1; ton('klick'); if (lauf && !lauf.gut) { lauf.gut = true; chef = Math.min(100, chef + 8); ton('treffer'); sag('Kamera aus! „Kurze Bildstörung.“'); } }
        const oben = z.unten && !knopf && z.y < 72, unten = z.unten && z.y >= 72;
        chef = klemme(chef + (oben ? 66 : -fall * tempo) * dt, 0, 100); kind = klemme(kind + (unten ? 66 : -fall * tempo) * dt, 0, 100);
        if ((naechster -= dt) <= 0 && !lauf) { lauf = { t: 0 }; naechster = 4.2; ton('hinweis'); sag('Es kommt ins Bild! Kamera aus!'); }
        if (lauf) { lauf.t += dt; if (lauf.t > reaktion && !lauf.gut) { lauf.gut = true; chef = Math.max(0, chef - 34); ton('daneben'); vibriere(60); sag(wahl(['Der Chef hat gewinkt. Das Kind auch.', '„Ist das ein Umhang?“ Ja.', 'Elf Kollegen schreiben: „Süß!“'])); } if (lauf.t > 2.4) lauf = null; }
        if (chef <= 0 || kind <= 0) return false; if (uhr >= zeit) return true;
        p(0, 0, B, H, '#d9a066'); p(0, 0, B, 71, '#22313a'); p(3, 3, 164, 64, '#31546a'); p(6, 6, 74, 58, '#8fb7d9'); p(84, 6, 40, 27, '#d8c795'); p(84, 37, 40, 27, '#c5d8b8');
        x.save(); x.beginPath(); x.rect(6, 6, 74, 58); x.clip(); x.drawImage(figur(CHEF, 0, oben ? Math.floor(uhr * 8) % 3 : 0), 14, 8 + (chef < 28 ? Math.sin(uhr * 40) : 0), 58, 78); x.restore();
        LEUTE.forEach((l, i) => { x.save(); x.beginPath(); x.rect(84, 6 + i * 31, 40, 27); x.clip(); x.drawImage(figur(l, 0, 0), 88, 5 + i * 31, 32, 43); x.restore(); });
        p(128, 6, 36, 36, aus ? '#22262e' : '#f3e3c3'); if (!aus) { x.save(); x.beginPath(); x.rect(128, 6, 36, 36); x.clip(); x.drawImage(figur(G.S.ich, 0, 0), 128, 8, 36, 48); if (lauf) { const X = 118 + lauf.t / 2.4 * 52; p(X + 2, 24, 15, 15, '#e5484d'); x.drawImage(figur(fokusKind().figur, 3, Math.floor(uhr * 10) % 3, { groesse: 3 }), X, 12, 24, 32); } x.restore(); }
        const rot = lauf && !lauf.gut && Math.floor(uhr * 8) % 2; p(128, 46, 36, 18, '#fff6dc'); p(129, 47, 34, 16, rot ? '#e5484d' : '#5a6670'); zeig(x, 'kamera', 146, 55, 1.6); balken(12, 55, chef);
        p(0, 71, B, 2, '#8f5d3a'); for (let i = 0; i < 4; i++) p(0, 84 + i * 14, B, 1, '#c98e54'); p(50, 108, 70, 18, '#e9a6a6'); p(53, 111, 64, 12, '#dd9494');
        x.drawImage(figur(fokusKind().figur, 0, unten ? 0 : Math.floor(uhr * (kind < 28 ? 12 : 4)) % 3, { groesse: 3 }), 66, 76 - (unten ? Math.abs(Math.sin(uhr * 9)) * 3 : 0), 38, 50); zeig(x, 'kloetze', 126, 116, 2); zeig(x, 'ente', 42, 117, 2); if (unten) zeig(x, 'herz', 112, 84 - uhr * 20 % 8, 1.6); else if (kind < 28) zeig(x, 'ausruf', 112, 84, 1.8); balken(6, 78, kind);
      };
    });
  },
  // Kram beiseiteziehen, bis das Gesuchte oben liegt, dann antippen. Das Kind wirft alles wieder drauf.
  suchen(titel, o, lvl, schwer) {
    const { kram, zeit, blitz: blitzAb, finger, wurf: pause } = werte.suchen(lvl, schwer);
    return flaeche('Wo ist es?', 'Kram an den Rand ziehen. Gesuchtes gefunden? Antippen!', zeit, (p, x, sag) => {
      const ALLES = ['schuh', 'hose', 'kloetze', 'banane', 'buch', 'ente', 'keks', 'hut', 'auto', 'dose', 'creme', 'jacke', 'tuch', 'eis', 'loewe', 'pinguin', 'schaufel', 'bild', 'moehre', 'robo', 'muetze', 'schnuller'].filter((i) => i !== o.ziel && !(o.ziel === 'ameise' && i === 'keks'));
      const teile = haufen(o.ziel, kram, ALLES);
      let griff = null, war = false, t = 5, flug = null, uhr = 0, blitz = false;
      return (dt, z, rest) => {
        uhr += dt; t -= dt;
        if (z.unten && !war) { const q = greife(teile, z.x, z.y, finger); if (q?.ziel) { ton('treffer'); return true; } griff = q; if (q) { teile.splice(teile.indexOf(q), 1); teile.push(q); q.dx = q.x - z.x; q.dy = q.y - z.y; ton('klick'); } }
        if (!z.unten) griff = null; war = z.unten;
        if (griff) { griff.x = klemme(z.x + griff.dx, 6, B - 6); griff.y = klemme(z.y + griff.dy, 24, H - 6); }
        if (!blitz && rest < blitzAb) { blitz = true; ton('hinweis'); sag('Da hat doch was geblitzt!'); }
        if (t <= 0) { t = pause; const [tx, ty] = wurf(teile); flug = { i: wahl(ALLES), x: 150, y: 16, tx, ty, g: 2.3, t: 0 }; sag(wahl(['„Ich helfe!“ Plumps.', '„Das gehört auch da rein!“', '„Ist es DAS?“ Nein. Danke.', 'Es wird mehr statt weniger.'])); }
        if (flug) { flug.t += dt * 1.8; if (flug.t >= 1) { teile.push({ i: flug.i, x: flug.tx, y: flug.ty, g: flug.g }); if (griff) { teile.splice(teile.indexOf(griff), 1); teile.push(griff); } flug = null; ton('daneben'); } }
        p(0, 0, B, H, '#e9c58d'); for (let i = 0; i < 6; i++) p(0, 20 + i * 20, B, 1, '#d8ae72'); p(0, 0, B, 20, '#f3dfb0'); p(0, 19, B, 2, '#8f5d3a'); p(18, 30, 134, 96, '#c9755f'); p(22, 34, 126, 88, '#d98d74'); p(26, 38, 118, 80, '#cf8068');
        for (const q of teile) zeig(x, q.i, q.x, q.y, q.g);
        if (blitz) { const q = teile.find((w) => w.ziel), s = Math.sin(uhr * 7); if (s > -0.2) zeig(x, 'stern', q.x + Math.sin(uhr * 3) * 4, q.y - 3, 0.7 + s * 0.3); }
        if (flug) zeig(x, flug.i, flug.x + (flug.tx - flug.x) * flug.t, flug.y + (flug.ty - flug.y) * flug.t - Math.sin(flug.t * 3.1) * 18, flug.g);
        p(4, 2, 30, 17, '#22313a'); p(5, 3, 28, 15, '#fff6dc'); zeig(x, o.ziel, 19, 11, 1.4); x.drawImage(figur(fokusKind().figur, 0, Math.floor(uhr * 5) % 2, { groesse: 3 }), 138, -8, 24, 32);
        if (z.taste) { p(z.x - 6, z.y - 1, 13, 3, '#22313a'); p(z.x - 1, z.y - 6, 3, 13, '#22313a'); p(z.x - 5, z.y, 11, 1, z.unten ? '#ffc93c' : '#fff'); p(z.x, z.y - 5, 1, 11, z.unten ? '#ffc93c' : '#fff'); }
      };
    }, true);
  },
  // Flecken wegwischen. Der Lappen ist irgendwann voll und muss in den Eimer. Das Kind hat Marmelade an den Händen.
  flecken(titel, o, lvl, schwer) {
    const { fassung, zeit, neu } = werte.flecken(lvl, schwer);
    return flaeche('Das muss raus', 'Flecken wegwischen. Lappen voll? In den Eimer tunken!', zeit, (p, x, sag) => {
      const F = ['#7a3f8f', '#a8324a', '#6b4226', '#d9822b'], flecken = [], klecks = (a, b, r) => flecken.push({ x: a, y: b, r, s: 1, f: wahl(F), t: Array.from({ length: 7 }, () => [(Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.3, 0.35 + Math.random() * 0.4]) });
      const platz = () => { let a, b, n = 0; do { a = 18 + Math.random() * 130; b = 28 + Math.random() * 62; } while (++n < 20 && flecken.some((q) => Math.hypot(q.x - a, q.y - b) < 22)); return [a, b]; };
      for (let i = 0; i < 6 + schwer; i++) klecks(...platz(), 9 + Math.random() * 4);
      let dreck = 0, lx = 85, ly = 100, t = neu + 1.5, hand = 4 + schwer, kx = 150, ziel = 150, uhr = 0, schaum = [];
      return (dt, z) => {
        uhr += dt; t -= dt; const weg = Math.hypot(z.x - lx, z.y - ly); lx = z.x; ly = z.y;
        if (z.x < 32 && z.y > 102 && dreck > 0) { dreck = Math.max(0, dreck - dt * fassung * 3.2); if (!dreck) { ton('treffer'); sag('Ausgewrungen. Weiter!'); } }
        else if (z.unten && weg > 0.2) { const q = flecken.find((q) => Math.hypot(q.x - z.x, q.y - z.y) < q.r + 7); if (q) { if (dreck >= fassung) { q.s = Math.min(1, q.s + weg * 0.002); q.r = Math.min(15, q.r + weg * 0.006); sag('Der Lappen ist voll. Du verteilst nur noch.'); } else { q.s -= Math.min(weg, 16) * 0.009; dreck += Math.min(weg, 16); if (Math.random() < 0.4) schaum.push({ x: z.x - 8 + Math.random() * 16, y: z.y - 5 + Math.random() * 10, t: 0.7 }); if (q.s <= 0.05) { flecken.splice(flecken.indexOf(q), 1); ton('treffer'); vibriere(10); if (!flecken.length) return true; } } } }
        if (t <= 0 && hand > 0) { hand--; t = neu; const [a, b] = platz(); ziel = a; klecks(a, b, 7); ton('klick'); sag(wahl(['Patsch. Eine kleine Hand. Lila.', '„Ich wische auch!“ Mit Marmelade.', '„Guck, ein Schmetterling!“', 'Ein neuer Fleck. Er sieht aus wie Italien.'])); }
        kx += klemme(ziel - kx, -60 * dt, 60 * dt);
        p(0, 0, B, H, '#9fd3c7'); for (let i = 0; i < B; i += 17) p(i, 0, 8, 20, '#95c9bd'); p(4, 14, 162, 84, '#22313a'); p(5, 15, 160, 82, '#f4ead2'); p(5, 15, 160, 10, '#fff8e6'); p(5, 58, 160, 2, '#d8c9a6'); p(84, 60, 2, 37, '#d8c9a6'); p(5, 90, 160, 7, '#e2d4b2'); p(0, 98, B, 34, '#c98e54'); p(0, 98, B, 2, '#8f5d3a');
        for (const q of flecken) { x.globalAlpha = 0.25 + q.s * 0.7; for (const [a, b, g] of q.t) { const r = Math.round(q.r * g), X = Math.round(q.x + a * q.r * 0.6), Y = Math.round(q.y + b * q.r * 0.6); p(X - r, Y - r + 2, r * 2, r * 2 - 4, q.f); p(X - r + 2, Y - r, r * 2 - 4, r * 2, q.f); } x.globalAlpha = 1; }
        for (let i = schaum.length; i--;) { const q = schaum[i]; if ((q.t -= dt) <= 0) schaum.splice(i, 1); else p(q.x, q.y, 3, 3, '#ffffff'); }
        x.drawImage(figur(fokusKind().figur, Math.abs(ziel - kx) > 2 ? (ziel > kx ? 3 : 2) : 1, Math.floor(uhr * 7) % 3, { groesse: 3 }), Math.round(kx - 13), 94, 27, 36);
        p(4, 106, 28, 22, '#22313a'); p(5, 107, 26, 20, '#4f9fd8'); p(7, 107, 22, 5, '#cdeef2'); p(38, 120, 62, 7, '#22313a'); p(39, 121, 60, 5, '#fff6dc'); p(39, 121, 60 * klemme(dreck / fassung, 0, 1), 5, dreck > fassung * 0.8 ? '#e5484d' : '#7a3f8f');
        const a = Math.round(z.x), b = Math.round(z.y), voll = dreck / fassung; p(a - 11, b - 7, 22, 14, '#22313a'); p(a - 10, b - 6, 20, 12, '#ffe27a'); x.globalAlpha = klemme(voll, 0, 1) * 0.8; p(a - 10, b - 6, 20, 12, '#7a3f8f'); x.globalAlpha = 1; p(a - 7, b - 3, 14, 1, '#ffffff88'); p(a - 7, b + 1, 14, 1, '#ffffff88');
      };
    });
  },
  // Klebestreifen an der losen Ecke packen und langsam abziehen. Zu schnell: Es reißt. Das Kind klebt derweil weiter.
  tesafilm(titel, o, lvl, schwer) {
    const { halt, zeit, neu } = werte.tesafilm(lvl, schwer);
    return flaeche('Tesafilm ab!', 'An der gelben Ecke packen und langsam abziehen. Zu schnell, und es reißt!', zeit, (p, x, sag) => {
      const PLATZ = [[18, 20, 46, 8], [30, 12, 0, 34], [64, 30, -44, 12], [88, 24, 40, -6], [96, 12, 14, 32], [132, 34, -40, 6], [146, 16, 0, 38], [158, 52, -38, -8], [14, 62, 44, -4], [26, 76, 36, 10], [84, 62, 34, 12], [122, 74, 38, -8], [68, 82, -30, -18], [104, 84, -36, 2]];
      const frei = PLATZ.map((_, i) => i).sort(() => Math.random() - 0.5), streifen = [], klebe = () => { const i = frei.pop(); if (i === undefined) return false; const [a, b, c, d] = PLATZ[i], l = Math.hypot(c, d); streifen.push({ i, x: a, y: b, ux: c / l, uy: d / l, l, p: 0, neu: 0.4 }); return true; };
      for (let i = 0; i < 10 + Math.min(2, schwer); i++) klebe();
      let griff = null, tempo = 0, pause = 0, lx = 0, ly = 0, t = neu + 1.5, kx = 20, ziel = 120, uhr = 0, nachschub = 6 + schwer, weg = 0, ab = null;
      const partner = G.S.partner;
      return (dt, z) => {
        uhr += dt; pause -= dt; t -= dt; if (dt > 0) tempo += (Math.hypot(z.x - lx, z.y - ly) / dt - tempo) * Math.min(1, dt * 14); lx = z.x; ly = z.y;
        if (t <= 0 && nachschub > 0) { t = neu; if (klebe()) { nachschub--; const q = streifen.at(-1); ziel = q.x; ton('klick'); sag(wahl(['„Da fehlt noch was!“ Ratsch, kleb.', '„Ich repariere das!“', '„Der Hase friert, der braucht Tesa.“', '„Die Wand hat Aua.“'])); } }
        if (!z.unten) { griff = null; tempo = 0; }
        if (z.unten && !griff && pause <= 0) { griff = streifen.find((q) => Math.hypot(q.x + q.ux * q.p - z.x, q.y + q.uy * q.p - z.y) < 12) || null; if (griff) { ton('klick'); tempo = 0; } }
        if (griff) {
          const q = griff, dx = z.x - q.x, dy = z.y - q.y, lang = dx * q.ux + dy * q.uy, quer = Math.abs(dx * q.uy - dy * q.ux);
          if (tempo > halt) { griff = null; pause = 0.45; ton('daneben'); vibriere(60); sag(wahl(['Gerissen! Langsamer.', 'Ratsch. Jetzt sind es zwei Probleme.', 'Abgerissen. Neue Ecke suchen.'])); }
          else if (quer > 20) { griff = null; sag('Abgerutscht. Immer am Streifen entlang.'); }
          else { q.p = Math.max(q.p, Math.min(q.l, lang)); if (q.p >= q.l - 3) { streifen.splice(streifen.indexOf(q), 1); frei.unshift(q.i); griff = null; weg++; ab = { x: z.x, y: z.y, v: -40, t: 0.9 }; ton('treffer'); vibriere(12); if (!streifen.length) return true; sag(`Ab! Noch ${streifen.length}.`); } }
        }
        kx += klemme(ziel - kx, -46 * dt, 46 * dt);
        maleZimmer(p, x, partner, uhr);
        for (const q of streifen) {
          q.neu = Math.max(0, q.neu - dt); const heiss = griff === q ? klemme(tempo / halt, 0, 1) : 0;
          x.save(); x.translate(q.x, q.y); x.rotate(Math.atan2(q.uy, q.ux)); x.globalAlpha = 0.82; p(q.p, -4, q.l - q.p, 8, '#f6ecc0'); x.globalAlpha = 1; p(q.p, -4, q.l - q.p, 1, '#b99d52'); p(q.p, 3, q.l - q.p, 1, '#b99d52'); p(q.p + 3, -2, Math.max(0, q.l - q.p - 8), 1, '#ffffff'); for (let i = -4; i < 4; i += 2) p(q.l, i, 1, 1, '#b99d52');
          const f = heiss > 0.75 ? '#e5484d' : heiss > 0.5 ? '#f58b3c' : '#ffc93c'; p(q.p - 3, -6, 7, 12, '#22313a'); p(q.p - 2, -5, 5, 10, f); x.restore();
        }
        if (griff) { const q = griff, ex = q.x + q.ux * q.p, ey = q.y + q.uy * q.p; x.strokeStyle = '#f6ecc0'; x.lineWidth = 7; x.beginPath(); x.moveTo(ex, ey); x.lineTo(z.x, z.y - 4); x.stroke(); p(112, 124, 52, 6, '#22313a'); p(113, 125, 50 * klemme(tempo / halt, 0, 1), 4, tempo > halt * 0.75 ? '#e5484d' : tempo > halt * 0.5 ? '#f58b3c' : '#6bb04a'); }
        if (ab) { ab.t -= dt; ab.v += 150 * dt; ab.y += ab.v * dt; p(ab.x - 6, ab.y - 5, 12, 10, '#b99d52'); p(ab.x - 5, ab.y - 4, 10, 8, '#f6ecc0'); if (ab.t <= 0) ab = null; }
        const geht = Math.abs(ziel - kx) > 2; x.drawImage(figur(fokusKind().figur, geht ? (ziel > kx ? 3 : 2) : 0, geht ? [0, 1, 0, 2][Math.floor(uhr * 8) % 4] : 0, { groesse: 3 }), Math.round(kx - 14), 94, 28, 37); zeig(x, 'tesa', kx + 13, 112, 1.3);
      };
    });
  },
  loeffel(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl), ziel = 4;
    return flaeche(o.titel || 'Brei-Anflug', 'Löffel aus der Schüssel in den offenen Mund ziehen', werte.loeffel(lvl).zeit, (p, x, sag) => {
      let voll = true, gegessen = 0, patzer = 0, off = 0, phase = 0, t = 1.2, zeit = 0, spritz = [], sperr = 0;
      return (dt, z) => {
        zeit += dt; t -= dt; sperr -= dt; if (t <= 0) { phase = 1 - phase; t = phase ? 0.8 + geduld * 0.8 + Math.random() * 0.5 : 0.7 + Math.random() * 0.9; }
        off += (phase - off) * Math.min(1, dt * 12);
        const hx = B / 2 + Math.sin(zeit * (1.5 + zappel() * 0.3 + gegessen * 0.12)) * klemme(28 - geduld * 14, 8, 34), hy = 46, mx = hx, my = hy + 21;
        if (!voll && Math.hypot(z.x - 28, z.y - 114) < 20) { voll = true; ton('klick'); }
        if (voll && sperr <= 0 && Math.abs(z.x - mx) < 16 && Math.abs(z.y - my) < 13) { voll = false; sperr = 0.3; if (off > 0.45) { gegessen++; ton('treffer'); vibriere(10); sag(wahl(['Nom.', '„Mehr!“', 'Drin! Teilweise.', 'Es hat geschluckt!'])); if (gegessen >= ziel) return true; } else { patzer++; ton('daneben'); vibriere(50); for (let i = 0; i < 9; i++) spritz.push([mx - 20 + Math.random() * 40, my - 16 + Math.random() * 24]); sag(wahl(['Mund zu. Wange getroffen.', 'Der Brei ist jetzt eine Gesichtsmaske.', 'Prfffft.'])); if (patzer > 3) return false; } }
        p(0, 0, B, H, '#9fd3c7'); for (let i = 0; i < B; i += 17) p(i, 0, 8, 92, '#95c9bd'); p(0, 92, B, 40, '#c98e54'); p(0, 92, B, 3, '#2b2634'); kopf(p, fokusKind().figur, Math.round(hx), hy, off); for (const [a, b] of spritz) p(a + hx - mx, b, 4, 4, '#f0a04b');
        p(8, 104, 42, 22, '#2b2634'); p(10, 106, 38, 18, '#4f9fd8'); p(12, 106, 34, 7, '#f0a04b'); for (let i = 0; i < ziel; i++) p(120 + i * 12, 114, 9, 9, i < gegessen ? '#4d8f35' : '#8a5a38');
        const a = z.x, b = z.y; p(a - 1, b - 2, 46, 5, '#2b2634'); p(a, b - 1, 44, 3, '#dfe6e8'); p(a - 11, b - 6, 18, 12, '#2b2634'); p(a - 10, b - 5, 16, 10, '#dfe6e8'); if (voll) p(a - 9, b - 7, 14, 8, '#f0a04b');
      };
    });
  },
  anziehen(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl), selbst = level('kind:selbst');
    return flaeche('Anziehen', 'Kleidung aufs Kind ziehen. Von unten nach oben denken!', werte.anziehen(lvl).zeit + selbst, (p, x, sag) => {
      const teile = [{ n: 'Hose', icon: 'hose', z: [0, 16], x: 20 }, { n: 'Pulli', icon: 'jacke', z: [0, -2], x: 62 }, { n: 'Schuhe', icon: 'schuh', z: [0, 30], x: 106 }, { n: 'Mütze', icon: 'muetze', z: [0, -38], x: 148 }];
      let an = 0, halt = false, zeit = 0, werf = 5 + geduld * 5, flug = null, warUnten = false;
      return (dt, z) => {
        zeit += dt; werf -= dt; const w = klemme(24 - geduld * 12 + zappel() * 6, 6, 40), kx = B / 2 + Math.sin(zeit * 2.1) * w + Math.sin(zeit * 5.3) * 4, ky = 56, q = teile[an];
        if (werf <= 0) { werf = 5 + geduld * 5 + Math.random() * 4; if (an > 0 && Math.random() < 0.62 - selbst * 0.05) { an--; flug = { i: teile[an].icon, x: kx, y: ky, v: -90, t: 1.4 }; halt = false; ton('daneben'); sag(wahl(['„Kratzt!“ Und schon fliegt es.', '„Will nackt!“', '„Der Pulli ist zu laut.“'])); return; } }
        if (z.unten && !warUnten) { const t = teile.findIndex((t, i) => i >= an && Math.abs(z.x - t.x) < 18 && z.y > 98); if (t === an) { halt = true; ton('klick'); } else if (t > an) sag(`Erst: ${teile[an].n}!`); }
        if (!z.unten && warUnten && halt) { halt = false; if (Math.abs(z.x - (kx + q.z[0])) < 20 && Math.abs(z.y - (ky + q.z[1])) < 22) { an++; ton('treffer'); vibriere(10); sag(an < 4 ? `Sitzt. Jetzt: ${teile[an].n}` : ''); if (an >= 4) return true; } else sag('Daneben. Es wächst auch noch, während du ziehst.'); }
        warUnten = z.unten;
        p(0, 0, B, H, '#f3e3c3'); p(0, 84, B, 16, '#c98e54'); p(0, 100, B, 32, '#8f5d3a'); p(30, 86, 110, 10, '#8fb7d9');
        const l = { ...fokusKind().figur, hose: an > 0 ? '#3f6b99' : fokusKind().figur.haut, oben: an > 1 ? fokusKind().figur.oben : fokusKind().figur.haut }; x.drawImage(figur(l, 0, Math.floor(zeit * 6) % 3, { groesse: 2 }), Math.round(kx - 36), ky - 56, 72, 96); if (an > 3) zeig(x, 'muetze', kx, ky - 24, 3);
        if (an < 3) p(kx - 10, ky + 27, 20, 7, fokusKind().figur.haut);
        teile.forEach((t, i) => { if (i >= an && !(halt && i === an)) { if (i === an) p(t.x - 17, 101, 34, 30, '#ffc93c'); zeig(x, t.icon, t.x, 116, 2.6); } }); if (halt) zeig(x, q.icon, z.x, z.y, 3);
        if (flug) { flug.t -= dt; flug.v += 160 * dt; flug.y += flug.v * dt; flug.x += 60 * dt; zeig(x, flug.i, flug.x, flug.y, 3); if (flug.t <= 0) flug = null; }
      };
    });
  },
};
