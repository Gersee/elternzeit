// Spielt die kleinen Filme aus daten/filme.js ab.
import filme from '../daten/filme.js';
import kurzfilme from '../daten/kurzfilme.js';
import kinder from '../daten/kinder.js';
import { G, fuelle, hausgast } from './zustand.js';
import { figur, kinderwagen } from './figuren.js';
import { iconCanvas } from './icons.js';
import { M } from './karte.js';
import { el, schirm, schirmWeg } from './ui.js';
import { pauseKnopf } from './pause.js';
import { ton, musik, musikJetzt } from './ton.js';
import { slapstick, stand } from './slapstick.js';

export const BUEHNE = {
  kueche: (p, B, H, m) => { p(0, 0, B, H, '#dfeee2'); for (let i = 0; i < B; i += 14) for (let j = m - 42; j < m; j += 14) p(i, j, 13, 13, '#f4f8ee'); p(0, m, B, 3, '#93a4ab'); p(0, m + 3, B, H, '#d9b98a'); for (let i = 0; i < B; i += 28) p(i, m + 3, 14, H, '#cfad7c'); p(B * 0.08, m - 74, 46, 26, '#22313a'); p(B * 0.08 + 2, m - 72, 42, 22, '#e5706b'); p(B * 0.08 + 22, m - 72, 2, 22, '#22313a'); },
  bad: (p, B, H, m) => { p(0, 0, B, H, '#cfe9ec'); for (let i = 0; i < B; i += 16) for (let j = m % 16; j < m; j += 16) p(i, j, 15, 15, '#e2f4f5'); p(0, m, B, 3, '#5cb3dc'); p(0, m + 3, B, H, '#9fb4bb'); for (let i = 0; i < B; i += 22) p(i, m + 3, 1, H, '#8ba2aa'); p(B * 0.12, m - 62, 30, 34, '#22313a'); p(B * 0.12 + 2, m - 60, 26, 30, '#fff'); },
  wohnung: (p, B, H, m) => { p(0, 0, B, H, '#f7dfb8'); for (let i = 0; i < B; i += 14) p(i, 0, 5, m, '#f3d5a6'); p(0, m, B, 3, '#b98f6c'); p(0, m + 3, B, H, '#c98e54'); p(B * 0.2, m - 72, 44, 34, '#22313a'); p(B * 0.2 + 2, m - 70, 40, 30, '#cfe9ec'); p(B * 0.2 + 21, m - 70, 2, 30, '#fff6dc'); p(B * 0.3, m + 14, B * 0.4, 14, '#8fb7d9'); },
  schlafzimmer: (p, B, H, m) => { p(0, 0, B, H, '#cfd9e6'); p(0, m, B, H, '#b57c45'); p(B * 0.25, m - 26, B * 0.55, 60, '#22313a'); p(B * 0.25 + 2, m - 24, B * 0.55 - 4, 20, '#a8714a'); p(B * 0.25 + 4, m - 4, B * 0.55 - 8, 36, '#fff6dc'); },
  strasse: (p, B, H, m) => { p(0, 0, B, H, '#a8dcec'); for (let i = 0; i < B; i += 46) { const h = 40 + (i * 13) % 34; p(i, m - h, 42, h, ['#e5706b', '#f4ead2', '#ffe08a', '#9fd3c7'][(i / 46) % 4]); p(i, m - h, 42, 6, '#6b4226'); for (let j = 0; j < 3; j++) p(i + 5 + j * 12, m - h + 14, 8, 10, '#cfe9ec'); } p(0, m, B, 26, '#d9d3c3'); p(0, m + 26, B, H, '#6f7781'); },
  park: (p, B, H, m, x) => { p(0, 0, B, H, '#a8dcec'); p(B * 0.6, 18, 40, 10, '#fff'); p(B * 0.6 + 8, 12, 20, 8, '#fff'); p(0, m - 8, B, H, '#8cc75f'); for (let i = 0; i < B; i += 11) p(i, m + (i * 7) % 40, 1, 3, '#7db954'); for (const a of [0.08, 0.9]) M.baum(1)(x, B * a, m - 16); },
  strand: (p, B, H, m) => { p(0, 0, B, H, '#9fe0ee'); p(0, m - 26, B, 26, '#5cb3dc'); p(0, m - 2, B, 3, '#fff'); p(0, m, B, H, '#f0d9a0'); },
  kita: (p, B, H, m) => { p(0, 0, B, H, '#cfe6f2'); for (let i = 0; i < B; i += 26) { p(i + 4, m - 46, 18, 3, '#a8714a'); p(i + 7, m - 43, 7, 16, ['#e5484d', '#ffc93c', '#6bb04a', '#9277c9'][(i / 26) % 4]); } p(0, m, B, H, '#f2d98d'); },
  auto: (p, B, H, m) => { p(0, 0, B, H, '#a8dcec'); p(0, m + 22, B, H, '#6f7781'); p(B * 0.1, m - 50, B * 0.8, 84, '#22313a'); p(B * 0.1 + 3, m - 47, B * 0.8 - 6, 78, '#e5706b'); p(B * 0.16, m - 42, B * 0.68, 44, '#cfe9ec'); for (const a of [0.2, 0.7]) { p(B * a, m + 22, 26, 26, '#22313a'); p(B * a + 8, m + 30, 10, 10, '#93a4ab'); } },
  zelle: (p, B, H, m) => { p(0, 0, B, H, '#8b9499'); for (let i = 0; i < B; i += 20) for (let j = 0; j < m; j += 10) p(i + (j % 20 ? 10 : 0), j, 19, 9, '#949da2'); p(0, m, B, H, '#5a6670'); },
  nacht: (p, B, H, m) => { p(0, 0, B, H, '#22385a'); for (let i = 0; i < 26; i++) p((i * 71) % B, (i * 37) % Math.max(1, m - 20), 1, 1, '#fff'); p(0, m, B, H, '#2f5147'); },
};
const ruhig = () => !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Liefert true, wenn der Film weggetippt wurde. kurz: true = Kurzfilm, ein Tipp überspringt ihn ganz
export function film(f) {
  return new Promise((fertig) => {
    if (!f) return fertig();
    const c = el('canvas', { id: 'intro', 'aria-hidden': 'true' }), text = el('p', { class: 'introtext', role: 'status' }), x = c.getContext('2d'), S = G.S; let n = 0, t = 0, t0 = performance.now(), an = true, toene = 0, vorher = musikJetzt(), beginn = t0; const lauf = Math.floor(Math.random() * 60), grund = f.musik || 'tag';
    const ende = (weg = false) => { if (!an) return; an = false; G.halt--; schirmWeg(); if (f.kurz) musik(vorher); fertig(weg); }, setz = () => { t = 0; toene = 0; text.textContent = fuelle(f.szenen[n].text || ''); if (!f.kurz) ton('klick'); }, vor = () => { if (++n >= f.szenen.length) ende(); else setz(); }, tipp = () => { if (!f.kurz) vor(); else if (performance.now() - beginn > 400) ende(true); };
    G.halt++; schirm(el('div', { onclick: tipp }, c, text, pauseKnopf(), el('button', { class: 'knopf weiter', type: 'button', onclick: (e) => { e.stopPropagation(); tipp(); } }, f.kurz ? 'Überspringen' : 'Weiter'))); musik(f.kurz ? grund : 'nacht'); setz();
    const bild = (jetzt) => {
      if (!an) return; if (!G.pausiert) t += Math.min(0.05, (jetzt - t0) / 1000); t0 = jetzt; const s = f.szenen[n], dpr = Math.min(2, devicePixelRatio || 1), cw = c.clientWidth, ch = c.clientHeight;
      if (c.width !== Math.round(cw * dpr) || c.height !== Math.round(ch * dpr)) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); }
      const z = Math.max(1, Math.floor(Math.min(cw / 185, ch / 200) * dpr)), B = c.width / z, H = c.height / z, m = Math.round(H * 0.5); x.setTransform(z, 0, 0, z, 0, 0); x.imageSmoothingEnabled = false;
      const p = (a, b, w, h, q) => { x.fillStyle = q; x.fillRect(Math.round(a), Math.round(b), Math.ceil(w), Math.ceil(h)); }, k = Math.min(1, t / (s.dauer * 0.75));
      if (s.bild) { // Szene mit Zeitplan
        p(0, 0, B, H, '#16232d'); slapstick(x, s, t, { p, B, H, boden: m + 34, ruhig: ruhig(), buehne: () => BUEHNE[s.buehne](p, B, H, m, x) }); p(0, 0, B, 14, '#16232d'); p(0, H - 14, B, 14, '#16232d');
        for (; s.toene?.[toene]?.[0] <= t; toene++) ton(s.toene[toene][1]);
        const sagt = stand(s.texte, t, ''), satz = fuelle(Array.isArray(sagt) ? sagt[lauf % sagt.length] : sagt); if (text.textContent !== satz) text.textContent = satz; const lied = s.still && t >= s.still[0] && t < (s.still[1] ?? 99) ? null : grund; if (lied !== musikJetzt()) musik(lied);
        if (t > s.dauer) vor(); if (an) requestAnimationFrame(bild); return;
      }
      BUEHNE[s.buehne](p, B, H, m, x);
      const breite = Math.min(B, 260), l0 = (B - breite) / 2;
      for (const a of s.akteure) {
        const px = l0 + breite * (a.von + (a.nach - a.von) * k) / 100, geht = a.von !== a.nach && k < 1, r = geht ? (a.nach > a.von ? 3 : 2) : 0, huepf = a.huepft ? Math.abs(Math.sin(t * 8)) * 7 : 0, baby = a.wer === 'baby', look = a.wer === 'gast' ? hausgast().figur : baby ? S.babys.length && ['geschwister', 'drittes'].includes(f.id) ? S.babys.at(-1) : S.kind : S[a.wer] || { haut: '#f2c49b', frisur: 'kurz', hose: '#3b4a63', ...kinder[a.wer] };
        const g = baby ? -1 : a.wer === 'kind' ? Math.max(1, G.kapitel.groesse) : ['ich', 'partner', 'gast'].includes(a.wer) ? 0 : 2, bauch = a.bauchFrau && (look.w || (a.wer === 'partner' && !S.ich.w && !S.partner.w));
        const bildf = figur(look, r, geht ? [0, 1, 0, 2][Math.floor(t * 8) % 4] : 0, { groesse: g, bauch, trage: a.traegt ? '#6b4226' : null, gesicht: a.gesicht || '', arme: !!a.arme }), y = m + 34 - huepf;
        x.save(); x.translate(Math.round(px), Math.round(y)); if (a.flach) { x.translate(0, -8); x.rotate(baby ? 0 : -Math.PI / 2); } x.drawImage(bildf, -24, a.flach && !baby ? -30 : -60, 48, 64); x.restore();
      }
      for (const d of s.dinge || []) { const v = (t * 0.45 + d.x * 0.013) % 1, dy = d.fliegt ? v * 34 : d.faellt ? -Math.min(1, t * 1.4) * (d.y - 4) * m / 130 : 0; x.globalAlpha = d.fliegt ? 1 - v * 0.8 : 1; x.drawImage(iconCanvas(d.icon), Math.round(l0 + breite * d.x / 100 - 10), Math.round(m + 16 - d.y * m / 130 - dy), 20, 20); x.globalAlpha = 1; }
      if (s.buehne === 'zelle') for (let i = 0; i < B; i += 18) { p(i, 0, 5, H, '#2b2634'); p(i + 1, 0, 2, H, '#5a6670'); }
      p(0, 0, B, 14, '#16232d'); p(0, H - 14, B, 14, '#16232d');
      if (t > s.dauer + s.text.length * 0.02) vor(); if (an) requestAnimationFrame(bild);
    };
    requestAnimationFrame(bild);
  });
}
export const filmTag = (k) => k.fest === 'hausgast' ? gastFilm('ankunft') : film(filme.find((f) => k.fest ? f.id === 'fest_' + k.fest : f.tag === k.stufe));
// Besuchstag: dieselben Bilder für alle, Figur und Text vom Gast
const gastFilm = (was) => { const g = hausgast(), f = filme.find((q) => q.id === 'gast_' + was); return film(g && { ...f, szenen: f.szenen.map((s, i) => was === 'ankunft' ? { ...s, text: g.film[i] } : s) }); };
export const gastWeg = () => gastFilm('ende');
export const filmId = (id) => film([...filme, ...kurzfilme].find((f) => f.id === id));
// Der Kurzfilm zu einer absurden Situation, falls es einen gibt
export const absurdFilm = (id) => kurzfilme.find((f) => f.zu === id);
// Erste Male: je einmal pro Spiel, höchstens ein Kurzfilm am Tag. Steht heute noch eine absurde Situation mit Film an, hat sie Vorrang. Dann kommt das erste Mal eben beim nächsten Mal
export async function erstesMal(id) {
  const S = G.S; if (S.filme.includes(id) || S.tag.film || S.quests.some((q) => absurdFilm(q.id))) return false;
  S.filme.push(id); S.tag.film = 1; await filmId('erst_' + id); return true;
}
