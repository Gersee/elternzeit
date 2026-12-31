// Vorspann: Kuss, Decke, Licht aus, Bauch, Baby. Gespielt von den selbst gestalteten Figuren.
import { G } from './zustand.js';
import { figur } from './figuren.js';
import { iconCanvas } from './icons.js';
import { M } from './karte.js';
import { el, schirm, schirmWeg } from './ui.js';
import { ton, musik } from './ton.js';

export const kindLook = (k) => ({ ...k, bart: false });
export function intro() {
  return new Promise((fertig) => {
    const S = G.S, frau = S.ich.w ? S.ich : S.partner, mann = S.ich.w ? S.partner : S.ich, paar = frau === mann ? [S.ich, S.partner] : S.ich.w === S.partner.w ? [S.ich, S.partner] : [mann, frau], traegt = paar[1].w ? 1 : paar[0].w ? 0 : 1;
    const c = el('canvas', { id: 'intro', 'aria-hidden': 'true' }), text = el('p', { class: 'introtext', role: 'status' }), x = c.getContext('2d');
    const szenen = [[3.6, 'So fing alles an.'], [3.4, ''], [2.6, '…'], [3.6, 'Neun Monate später'], [2.2, 'Und plötzlich …'], [99, '']];
    let n = 0, t = 0, t0 = performance.now(), an = true; const weiter = el('button', { class: 'knopf weiter', type: 'button', onclick: () => (n < 5 ? spring(5) : ende()) }, 'Überspringen');
    const spring = (z) => { n = z; t = 0; text.textContent = szenen[z][1]; ton(z === 1 ? 'kuss' : z === 5 ? 'level' : 'klick'); if (z === 5) { ton('weinen'); text.replaceChildren(el('span', {}, 'Glückwunsch! Du hast Level 1 erreicht.'), el('br'), el('span', {}, `Ein Kind wurde geboren: ${S.kind.name}`)); text.classList.add('gross'); weiter.textContent = 'Los geht’s'; weiter.classList.add('haupt'); weiter.focus(); } };
    const ende = () => { an = false; schirmWeg(); fertig(); };
    schirm(el('div', {}, c, text, weiter)); musik('nacht'); spring(0);
    const p = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(Math.round(a), Math.round(b), w, h); };
    const wer = (l, a, b, r, s, g, o) => { x.imageSmoothingEnabled = false; x.drawImage(figur(l, r, s, o), Math.round(a - 12 * g), Math.round(b - 30 * g), 24 * g, 32 * g); };
    const ic = (name, a, b, g) => x.drawImage(iconCanvas(name), Math.round(a), Math.round(b), 10 * g, 10 * g);
    const bild = (jetzt) => {
      if (!an) return; t += Math.min(0.05, (jetzt - t0) / 1000); t0 = jetzt;
      const dpr = Math.min(2, devicePixelRatio || 1), cw = c.clientWidth, ch = c.clientHeight; if (c.width !== Math.round(cw * dpr)) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); }
      const z = Math.max(1, Math.floor(Math.min(cw / 190, ch / 210) * dpr)), B = c.width / z, H = c.height / z, mx = B / 2, my = H * 0.5; x.setTransform(z, 0, 0, z, 0, 0); x.imageSmoothingEnabled = false;
      if (n === 0) { // Sonnenuntergang
        const farben = ['#3f4f7a', '#8b5a86', '#d9706b', '#f59b5c', '#ffcf6b']; farben.forEach((f, i) => p(0, my * i / 5, B, my / 5 + 1, f)); p(mx - 26, my - 38, 52, 40, '#fff0b5'); p(mx - 22, my - 42, 44, 4, '#fff0b5'); p(mx - 14, my - 45, 28, 3, '#fff0b5');
        p(0, my, B, H, '#4c7f45'); for (let i = 0; i < B; i += 9) p(i, my + 3 + (i * 7) % 11, 1, 3, '#66a154'); for (const a of [mx - 84, mx + 70]) { x.save(); x.translate(a, my - 12); x.scale(1.4, 1.4); M.baum(1)(x, 0, 0); x.restore(); }
        const nah = Math.min(1, t / 1.8), d = 34 - nah * 20.5; wer(paar[0], mx - d, my + 32, 3, nah < 1 ? [0, 1, 0, 2][Math.floor(t * 6) % 4] : 0, 2); wer(paar[1], mx + d, my + 32, 2, nah < 1 ? [0, 1, 0, 2][Math.floor(t * 6) % 4] : 0, 2);
        if (t > 1.8) for (let i = 0; i < 4; i++) { const a = (t - 1.8) * 0.7 - i * 0.22; if (a > 0 && a < 1.1) { x.globalAlpha = 1 - a * 0.8; ic('herz', mx - 10 + Math.sin(a * 6 + i) * 12, my - 40 - a * 42, 2); x.globalAlpha = 1; } }
      } else if (n < 3) { // Schlafzimmer
        const aus = n === 2; p(0, 0, B, H, '#efe0c4'); p(0, my + 14, B, H, '#b57c45'); for (let i = 0; i < H; i += 10) p(0, my + 14 + i, B, 1, '#a36d3a');
        p(mx - 74, my - 70, 34, 40, '#22313a'); p(mx - 72, my - 68, 30, 36, '#2f4d78'); ic('mond', mx - 66, my - 62, 2); p(mx - 58, my - 68, 2, 36, '#fff6dc');
        p(mx - 52, my - 22, 104, 62, '#22313a'); p(mx - 50, my - 20, 100, 20, '#a8714a'); p(mx - 48, my - 4, 96, 40, '#fff6dc'); p(mx - 40, my - 8, 34, 14, '#fff'); p(mx + 6, my - 8, 34, 14, '#fff');
        const hopp = n === 1 && t > 1.1 ? Math.abs(Math.sin(t * 7)) * 3 : 0; if (n === 1 && t < 1.1) { const s = Math.min(1, t); x.save(); x.beginPath(); x.rect(0, 0, B, my + 12); x.clip(); wer(paar[0], mx - 22 + s * 3, my + 38 + s * 8, 0, 0, 2); wer(paar[1], mx + 22 - s * 3, my + 38 + s * 8, 0, 0, 2); x.restore(); }
        p(mx - 52, my + 4 - (t > 1.1 || aus ? 12 : 0) - hopp, 104, 40 + (t > 1.1 || aus ? 8 : 0), '#22313a'); p(mx - 50, my + 6 - (t > 1.1 || aus ? 12 : 0) - hopp, 100, 36 + (t > 1.1 || aus ? 8 : 0), '#4f7fa8'); for (let i = 0; i < 5; i++) p(mx - 42 + i * 20, my + 14 - hopp, 6, 6, '#7da7c9'); if (t > 1.1 || aus) p(mx - 24, my - 10 - hopp, 48, 6, '#4f7fa8');
        p(mx + 58, my - 14, 16, 34, '#8a5a38'); p(mx + 59, my - 34, 14, 12, '#ffc93c'); p(mx + 65, my - 22, 2, 8, '#22313a');
        if (aus) { x.fillStyle = 'rgba(12,20,40,.88)'; x.fillRect(0, 0, B, H); ic('mond', mx - 66, my - 62, 2); if (t > 0.8) ic('herz', mx - 10, my - 44 - t * 5, 2); } else { x.fillStyle = 'rgba(255,214,120,.2)'; x.beginPath(); x.arc(mx + 66, my - 24, 50, 0, 7); x.fill(); }
      } else { // Wohnzimmer
        p(0, 0, B, H, '#f7dfb8'); for (let i = 0; i < B; i += 14) p(i, 0, 5, my + 8, '#f3d5a6'); p(0, my + 8, B, 3, '#b98f6c'); p(0, my + 11, B, H, '#c98e54'); p(mx - 60, my + 22, 120, 24, '#8fb7d9'); p(mx - 74, my - 66, 40, 30, '#22313a'); p(mx - 72, my - 64, 36, 26, '#cfe9ec'); p(mx + 40, my - 60, 24, 28, '#a8714a'); p(mx + 43, my - 57, 18, 22, '#fff6dc'); ic('herz', mx + 42, my - 56, 2);
        const blitz = n === 4 && t > 1.4;
        if (n === 3) { wer(paar[1 - traegt], mx + (traegt ? -20 : 20), my + 40, traegt ? 3 : 2, 0, 2); wer(paar[traegt], mx + (traegt ? 18 : -18), my + 40, 0, 0, 2, { bauch: true }); const s = t % 2.4; ic(s < 1.2 ? 'gurke' : 'eis', mx + (traegt ? 26 : -46), my - 46, 2); }
        else if (n === 4) { const w = Math.sin(t * 40) * Math.min(2, t * 2); wer(paar[1 - traegt], mx + (traegt ? -20 : 20) + Math.sin(t * 9) * 8, my + 40, Math.sin(t * 9 + 1.5) > 0 ? 3 : 2, Math.floor(t * 10) % 3, 2); wer(paar[traegt], mx + (traegt ? 18 : -18) + w, my + 40, 0, 0, 2, { bauch: true }); ic('ausruf', mx + (traegt ? 10 : -28), my - 48, 2); }
        else { wer(paar[0], mx - 24, my + 40, 0, 0, 2, traegt === 0 ? { trage: S.kind.haar } : {}); wer(paar[1], mx + 24, my + 40, 0, 0, 2, traegt === 1 ? { trage: S.kind.haar } : {}); for (let i = 0; i < 26; i++) { const a = (t * 30 + i * 37) % (my + 40); p((i * 53 + Math.sin(t * 2 + i) * 8) % B, a, 3, 3, ['#e5484d', '#ffc93c', '#4f9fd8', '#6bb04a'][i % 4]); } if (t % 1.6 < 0.8) { x.fillStyle = '#22313a'; x.font = '700 11px "Pixelify Sans"'; x.fillText('Uääh!', mx + (traegt ? 36 : -60), my + 2); } }
        if (blitz || (n === 5 && t < 0.5)) { x.fillStyle = `rgba(255,255,255,${blitz ? (t - 1.4) / 0.8 : 1 - t * 2})`; x.fillRect(0, 0, B, H); }
      }
      if (t > szenen[n][0]) spring(n + 1);
      requestAnimationFrame(bild);
    };
    requestAnimationFrame(bild);
  });
}
