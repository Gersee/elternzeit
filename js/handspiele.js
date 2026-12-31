// Minispiele zum Anfassen: Zähneputzen, Löffeln, Anziehen. Mit dem Finger ziehen oder mit den Pfeiltasten steuern.
// Geduld und Eigenschaften des Kindes machen sie leichter oder schwerer.
import { el, oeffne, schliesse, warte } from './ui.js';
import { G, level, klemme, eigen, wahl } from './zustand.js';
import { figur } from './figuren.js';
import { iconCanvas } from './icons.js';
import { ton, vibriere } from './ton.js';

const B = 170, H = 132;
// aufbau(p, x) liefert tick(dt, zeiger) -> true | false | undefined. zeiger = { x, y, unten }
function flaeche(titel, hinweis, zeit, aufbau) {
  return new Promise((fertig) => {
    const c = el('canvas', { width: B * 3, height: H * 3, 'aria-label': titel }), info = el('p', { class: 'info' }, hinweis), band = el('b'), x = c.getContext('2d');
    c.style.cssText = 'width:100%;aspect-ratio:170/132;max-height:52dvh;object-fit:contain;touch-action:none;display:block;image-rendering:pixelated;margin:auto';
    oeffne(el('div', { class: 'spiel' }, el('h2', {}, titel), info, c, el('div', { class: 'uhrband' }, band)), titel);
    x.scale(3, 3); x.imageSmoothingEnabled = false;
    const p = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); }, z = { x: B / 2, y: H - 20, unten: false }, tasten = new Set(), sag = (t) => { info.textContent = t; };
    const ort = (e) => { const r = c.getBoundingClientRect(), s = Math.min(r.width / B, r.height / H); z.x = klemme((e.clientX - r.left - (r.width - B * s) / 2) / s, 0, B); z.y = klemme((e.clientY - r.top - (r.height - H * s) / 2) / s, 0, H); };
    c.addEventListener('pointerdown', (e) => { e.preventDefault(); z.unten = true; ort(e); try { c.setPointerCapture(e.pointerId); } catch { /* egal */ } });
    c.addEventListener('pointermove', (e) => { if (z.unten || e.pointerType === 'mouse') ort(e); }); c.addEventListener('pointerup', () => { z.unten = false; }); c.addEventListener('pointercancel', () => { z.unten = false; });
    const td = (e) => { if (e.code.startsWith('Arrow') || e.code === 'Space') { e.preventDefault(); tasten.add(e.code); } }, tu = (e) => tasten.delete(e.code);
    document.addEventListener('keydown', td, true); document.addEventListener('keyup', tu, true);
    const tick = aufbau(p, x, sag); let rest = zeit, t0 = performance.now(), an = true;
    const bild = async (t) => {
      if (!an) return; const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; rest -= dt; band.style.width = klemme(rest / zeit * 100) + '%';
      const v = 95 * dt; if (tasten.size) { z.unten = true; if (tasten.has('ArrowLeft')) z.x -= v; if (tasten.has('ArrowRight')) z.x += v; if (tasten.has('ArrowUp')) z.y -= v; if (tasten.has('ArrowDown')) z.y += v; z.x = klemme(z.x, 0, B); z.y = klemme(z.y, 0, H); }
      let e = tick(dt, z); if (e === undefined && rest <= 0) e = false;
      if (e === undefined) return requestAnimationFrame(bild);
      an = false; document.removeEventListener('keydown', td, true); document.removeEventListener('keyup', tu, true); sag(e ? 'Geschafft!' : 'Das war wohl nichts.'); ton(e ? 'gut' : 'schlecht'); vibriere(e ? 20 : 80); await warte(700); schliesse(); fertig(e);
    };
    requestAnimationFrame(bild);
  });
}
const zappel = () => eigen().reduce((s, e) => s + (e.zappelig || 0), 0);
const ruhig = (lvl) => klemme(level('kind:geduld') * 0.09 + lvl * 0.06 - zappel() * 0.15, 0, 1.1);
const kopf = (p, l, x, y, offen, augen = 1) => { // großes Gesicht, Mitte x/y
  p(x - 41, y - 40, 82, 80, '#2b2634'); p(x - 40, y - 39, 80, 78, l.haut); p(x - 47, y - 6, 8, 16, '#2b2634'); p(x - 46, y - 5, 7, 14, l.haut); p(x + 39, y - 6, 8, 16, '#2b2634'); p(x + 39, y - 5, 7, 14, l.haut);
  p(x - 40, y - 39, 80, 18, l.haar); p(x - 40, y - 22, 8, 14, l.haar); p(x + 32, y - 22, 8, 14, l.haar); p(x - 12, y - 22, 20, 5, l.haar);
  for (const s of [-1, 1]) { if (augen) { p(x + s * 18 - 3, y - 8, 6, 10, '#22313a'); p(x + s * 18 - 2, y - 7, 2, 3, '#fff'); } else p(x + s * 18 - 5, y - 3, 10, 2, '#22313a'); p(x + s * 27 - 5, y + 8, 10, 5, '#f09a86'); }
  const h = offen * 17; p(x - 14, y + 13, 28, 4 + h, '#2b2634'); if (h > 3) { p(x - 12, y + 15, 24, h, '#8f2f3b'); p(x - 7, y + 12 + h, 14, 3, '#e5706b'); }
};
const zeig = (x, icon, a, b, g) => x.drawImage(iconCanvas(icon), Math.round(a - 5 * g), Math.round(b - 5 * g), 10 * g, 10 * g);

export const HAND = {
  zaehne(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl);
    return flaeche('Zähne putzen', 'Über jeden Zahn schrubben. Finger weg, wenn der Mund zugeht!', 26 + lvl, (p, x, sag) => {
      const S = G.S.kind, zahn = [], n = 6; for (let i = 0; i < n; i++) for (const r of [0, 1]) zahn.push({ x: 26 + i * 20, r, s: 1 });
      let zu = 0, phase = 'offen', t = 2.4 + geduld * 1.6, bisse = 0, lx = 0, ly = 0, fest = 0, bx = B / 2, by = 118, stoss = 0;
      const spruch = ['„Neeeein!“', '„Fertig!“ (Nein.)', '„Ich kann das ALLEINE!“', '„Die Zahnpasta ist zu scharf!“', '„Hab schon gestern!“'];
      return (dt, z) => {
        t -= dt; fest -= dt; stoss += dt * 9;
        if (t <= 0) { if (phase === 'offen') { phase = 'warnung'; t = klemme(0.55 + geduld * 0.4 - schwer * 0.05, 0.4, 1.1); sag(wahl(spruch)); } else if (phase === 'warnung') { phase = 'zu'; t = 0.8 + Math.random() * 0.6; } else { phase = 'offen'; t = 1.5 + Math.random() * 1.4 + geduld * 1.7; sag('Schrubben!'); } }
        zu += ((phase === 'zu' ? 1 : phase === 'warnung' ? 0.18 + Math.sin(stoss * 3) * 0.06 : 0) - zu) * Math.min(1, dt * 14);
        if (fest <= 0) { bx = z.x; by = z.y; }
        const oben = 26 + zu * 26, unten = 106 - zu * 26, drin = by > 22 && by < 110;
        if (phase === 'zu' && zu > 0.7 && drin && fest <= 0 && z.unten) { bisse++; fest = 0.9; ton('daneben'); vibriere(90); sag(bisse > 2 ? 'Dreimal gebissen. Die Bürste kündigt.' : 'Zugebissen! Das war die Bürste. Meistens.'); if (bisse > 2) return false; }
        const weg = Math.hypot(bx - lx, by - ly); lx = bx; ly = by;
        if (phase !== 'zu' && z.unten) for (const q of zahn) if (Math.abs(q.x + 9 - bx) < 13 && (q.r ? by > 76 && by < 112 : by > 18 && by < 56) && q.s > 0) { q.s -= Math.min(weg, 14) * (0.016 + lvl * 0.0012) + dt * 0.25; if (q.s <= 0) { ton('treffer'); vibriere(8); } }
        p(0, 0, B, H, S.haut); p(0, 0, B, 3, '#00000018'); p(6, 8 + zu * 26, B - 12, H - 16 - zu * 52, '#2b2634'); p(9, 11 + zu * 26, B - 18, H - 22 - zu * 52, '#e5706b'); p(14, oben + 4, B - 28, Math.max(0, unten - oben - 6), '#7a2632');
        if (zu < 0.6) { p(44, unten - 22 + zu * 20, 82, 18, '#e98a8a'); p(82, unten - 20 + zu * 20, 3, 14, '#d27575'); }
        for (const q of zahn) { const y = q.r ? unten - 20 : oben - 8; p(q.x - 1, y - 1, 20, 24, '#2b2634'); p(q.x, y, 18, 22, '#fffdf3'); if (q.s > 0) { x.globalAlpha = klemme(q.s, 0, 1); p(q.x + 1, y + 3, 16, 16, '#c9a94a'); p(q.x + 4, y + 7, 5, 4, '#8a5a38'); p(q.x + 10, y + 12, 5, 4, '#8a5a38'); x.globalAlpha = 1; } else { p(q.x + 3, y + 3, 3, 8, '#cfe9ec'); } }
        const sx = fest > 0 ? Math.sin(stoss * 5) * 2 : 0; p(bx - 12 + sx, by - 7, 24, 12, '#2b2634'); p(bx - 11 + sx, by - 6, 22, 5, '#9fe0e6'); p(bx - 11 + sx, by - 1, 22, 5, '#4f9fd8'); p(bx + 9 + sx, by, 70, 6, '#2b2634'); p(bx + 10 + sx, by + 1, 70, 4, '#4f9fd8');
        if (zahn.every((q) => q.s <= 0)) return true;
      };
    });
  },
  loeffel(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl), ziel = 4;
    return flaeche(o.titel || 'Brei-Anflug', 'Löffel aus der Schüssel in den offenen Mund ziehen', 24 + lvl, (p, x, sag) => {
      let voll = true, gegessen = 0, patzer = 0, off = 0, phase = 0, t = 1.2, zeit = 0, spritz = [], sperr = 0;
      return (dt, z) => {
        zeit += dt; t -= dt; sperr -= dt; if (t <= 0) { phase = 1 - phase; t = phase ? 0.8 + geduld * 0.8 + Math.random() * 0.5 : 0.7 + Math.random() * 0.9; }
        off += (phase - off) * Math.min(1, dt * 12);
        const hx = B / 2 + Math.sin(zeit * (1.5 + zappel() * 0.3 + gegessen * 0.12)) * klemme(28 - geduld * 14, 8, 34), hy = 46, mx = hx, my = hy + 21;
        if (!voll && Math.hypot(z.x - 28, z.y - 114) < 20) { voll = true; ton('klick'); }
        if (voll && sperr <= 0 && Math.abs(z.x - mx) < 16 && Math.abs(z.y - my) < 13) { voll = false; sperr = 0.3; if (off > 0.45) { gegessen++; ton('treffer'); vibriere(10); sag(wahl(['Nom.', '„Mehr!“', 'Drin! Teilweise.', 'Es hat geschluckt!'])); if (gegessen >= ziel) return true; } else { patzer++; ton('daneben'); vibriere(50); for (let i = 0; i < 9; i++) spritz.push([mx - 20 + Math.random() * 40, my - 16 + Math.random() * 24]); sag(wahl(['Mund zu. Wange getroffen.', 'Der Brei ist jetzt eine Gesichtsmaske.', 'Prfffft.'])); if (patzer > 3) return false; } }
        p(0, 0, B, H, '#9fd3c7'); for (let i = 0; i < B; i += 17) p(i, 0, 8, 92, '#95c9bd'); p(0, 92, B, 40, '#c98e54'); p(0, 92, B, 3, '#2b2634'); kopf(p, G.S.kind, Math.round(hx), hy, off); for (const [a, b] of spritz) p(a + hx - mx, b, 4, 4, '#f0a04b');
        p(8, 104, 42, 22, '#2b2634'); p(10, 106, 38, 18, '#4f9fd8'); p(12, 106, 34, 7, '#f0a04b'); for (let i = 0; i < ziel; i++) p(120 + i * 12, 114, 9, 9, i < gegessen ? '#4d8f35' : '#8a5a38');
        const a = z.x, b = z.y; p(a - 1, b - 2, 46, 5, '#2b2634'); p(a, b - 1, 44, 3, '#dfe6e8'); p(a - 11, b - 6, 18, 12, '#2b2634'); p(a - 10, b - 5, 16, 10, '#dfe6e8'); if (voll) p(a - 9, b - 7, 14, 8, '#f0a04b');
      };
    });
  },
  anziehen(titel, o, lvl, schwer) {
    const geduld = ruhig(lvl), selbst = level('kind:selbst');
    return flaeche('Anziehen', 'Kleidung aufs Kind ziehen. Von unten nach oben denken!', 24 + lvl + selbst, (p, x, sag) => {
      const teile = [{ n: 'Hose', icon: 'hose', z: [0, 16], x: 20 }, { n: 'Pulli', icon: 'jacke', z: [0, -2], x: 62 }, { n: 'Schuhe', icon: 'schuh', z: [0, 30], x: 106 }, { n: 'Mütze', icon: 'muetze', z: [0, -38], x: 148 }];
      let an = 0, halt = false, zeit = 0, werf = 5 + geduld * 5, flug = null, warUnten = false;
      return (dt, z) => {
        zeit += dt; werf -= dt; const w = klemme(24 - geduld * 12 + zappel() * 6, 6, 40), kx = B / 2 + Math.sin(zeit * 2.1) * w + Math.sin(zeit * 5.3) * 4, ky = 56, q = teile[an];
        if (werf <= 0) { werf = 5 + geduld * 5 + Math.random() * 4; if (an > 0 && Math.random() < 0.62 - selbst * 0.05) { an--; flug = { i: teile[an].icon, x: kx, y: ky, v: -90, t: 1.4 }; halt = false; ton('daneben'); sag(wahl(['„Kratzt!“ Und schon fliegt es.', '„Will nackt!“', '„Der Pulli ist zu laut.“'])); return; } }
        if (z.unten && !warUnten) { const t = teile.findIndex((t, i) => i >= an && Math.abs(z.x - t.x) < 18 && z.y > 98); if (t === an) { halt = true; ton('klick'); } else if (t > an) sag(`Erst: ${teile[an].n}!`); }
        if (!z.unten && warUnten && halt) { halt = false; if (Math.abs(z.x - (kx + q.z[0])) < 20 && Math.abs(z.y - (ky + q.z[1])) < 22) { an++; ton('treffer'); vibriere(10); sag(an < 4 ? `Sitzt. Jetzt: ${teile[an].n}` : ''); if (an >= 4) return true; } else sag('Daneben. Es wächst auch noch, während du ziehst.'); }
        warUnten = z.unten;
        p(0, 0, B, H, '#f3e3c3'); p(0, 84, B, 16, '#c98e54'); p(0, 100, B, 32, '#8f5d3a'); p(30, 86, 110, 10, '#8fb7d9');
        const l = { ...G.S.kind, hose: an > 0 ? '#3f6b99' : G.S.kind.haut, oben: an > 1 ? G.S.kind.oben : G.S.kind.haut }; x.drawImage(figur(l, 0, Math.floor(zeit * 6) % 3, { groesse: 2 }), Math.round(kx - 36), ky - 56, 72, 96); if (an > 3) zeig(x, 'muetze', kx, ky - 24, 3);
        if (an < 3) p(kx - 10, ky + 27, 20, 7, G.S.kind.haut);
        teile.forEach((t, i) => { if (i >= an && !(halt && i === an)) { if (i === an) p(t.x - 17, 101, 34, 30, '#ffc93c'); zeig(x, t.icon, t.x, 116, 2.6); } }); if (halt) zeig(x, q.icon, z.x, z.y, 3);
        if (flug) { flug.t -= dt; flug.v += 160 * dt; flug.y += flug.v * dt; flug.x += 60 * dt; zeig(x, flug.i, flug.x, flug.y, 3); if (flug.t <= 0) flug = null; }
      };
    });
  },
};
