// Minispiele rund ums Chaos: „Nicht lachen!“, „Ab in die Kiste“, „Leiser als du“, „Guck mal da!“ und die Geschichte „Und dann?“.
// Jeder Plan liefert { hinweis, zeit, greifen, aufbau } für flaeche() aus handspiele.js. tick.s ist der innere Stand, für die Tests.
import { B, H, kopf, zeig } from './handspiele.js';
import { werte } from './wirkung.js';
import { G, level, klemme, wahl, fuelle } from './zustand.js';
import { fokusKind, dabei } from './kinder.js';
import { figur } from './figuren.js';
import { iconEl } from './icons.js';
import { el, oeffne, schliesse, warte, spielKopf, zeigeFarbe } from './ui.js';
import { pauseKnopf } from './pause.js';
import { ton, vibriere } from './ton.js';
import { auftritte } from '../daten/quatsch.js';
import * as G1 from '../daten/geschichten.js';

const DUNKEL = '#2b2634', zwischen = (a, b) => a + Math.random() * (b - a);
export const schrift = (x, t, a, b, f = DUNKEL, n = 8, mitte = false) => { x.font = `700 ${n}px "Pixelify Sans", monospace`; x.textAlign = mitte ? 'center' : 'left'; x.fillStyle = f; x.fillText(t, Math.round(a), Math.round(b)); };
export const balken = (p, a, b, w, h, v, f) => { p(a - 1, b - 1, w + 2, h + 2, DUNKEL); p(a, b, w, h, '#fff6dc'); p(a, b, w * klemme(v, 0, 1), h, f); };
// Kind als Figur, g = Vergrößerung. Mitte unten bei a/b
export const kind = (x, a, b, g = 1.5, richtung = 0, schritt = 0) => { const q = fokusKind(), l = q.laeuft ? { groesse: q.daten.groesse } : { groesse: 1 }; x.drawImage(figur(q.figur, richtung, schritt, l), Math.round(a - 12 * g), Math.round(b - 30 * g), 24 * g, 32 * g); };

export const CHAOS = {
  // ---- Nicht lachen!: den Mundwinkel festhalten, der gerade nach oben will
  lachen(o, lvl, schwer) {
    const { druck, wechsel, zeit } = werte.lachen(lvl, schwer), auftritt = auftritte[o.auftritt ?? 0] || auftritte[0];
    return { hinweis: 'Halte den Mundwinkel fest, der nach oben will. Links oder rechts drücken!', zeit: zeit + 1, aufbau: (p, x, sag) => {
      const s = { druck: 22, seite: Math.random() < 0.5 ? -1 : 1, hoch: [0, 0], t: wechsel * 1.3, lauf: 0, ruf: 1.5, i: 0 };
      const tick = (dt, z) => {
        s.lauf += dt; s.t -= dt; s.ruf -= dt;
        if (s.t <= 0) { s.seite = Math.random() < 0.72 ? -s.seite : s.seite; s.t = wechsel * zwischen(0.8, 1.5); }
        if (s.ruf <= 0) { s.ruf = zwischen(2.4, 3.6); sag(fuelle(auftritt.rufe[s.i++ % auftritt.rufe.length])); ton('hinweis'); }
        const halt = z.tasten.has('ArrowLeft') ? -1 : z.tasten.has('ArrowRight') ? 1 : z.unten && !z.tasten.size ? (z.x < B / 2 ? -1 : 1) : 0, gut = halt === s.seite;
        s.druck = klemme(s.druck + (gut ? -17 : halt ? druck * 1.15 : druck) * dt);
        s.hoch = s.hoch.map((h, i) => klemme(h + ((i ? 1 : -1) === s.seite && !gut ? 3.2 : -4) * dt, 0, 1));
        // Malen
        p(0, 0, B, H, '#efd8a2'); for (let i = 0; i < B; i += 20) p(i, 0, 10, H, '#f3dfb0'); balken(p, 8, 7, 154, 7, s.druck / 100, s.druck > 70 ? '#d63f45' : '#f58b3c'); schrift(x, 'Lachdruck', 10, 12.5, DUNKEL, 7);
        const wack = s.druck > 60 ? Math.sin(s.lauf * 40) * (s.druck - 60) / 25 : 0, a = B / 2 + Math.round(wack), b = 76; kopf(p, G.S.ich, a, b, 0); p(a - 20, b + 10, 40, 14, G.S.ich.haut);
        for (let i = -17; i <= 17; i++) { const h = s.hoch[i < 0 ? 0 : 1], y = Math.round(b + 18 - h * 9 * (Math.abs(i) / 17) ** 1.6); p(a + i, y, 1, 3, '#8f2f3b'); }
        for (const q of [-1, 1]) { const an = q === s.seite, h = halt === q; p(a + q * 30 - 11, b + 6, 22, 18, h ? '#ffc93c' : an && s.lauf % 0.3 < 0.16 ? '#fff6dc' : '#00000022'); if (an) schrift(x, h ? 'hält' : 'zuckt!', a + q * 30, b + 18, h ? DUNKEL : '#d63f45', 7, true); }
        const hx = 24, hy = 130 + Math.round(Math.abs(Math.sin(s.lauf * 6)) * -4); kind(x, hx, hy, 1.4); zeig(x, auftritt.hut, hx, hy - 24, 1.9);
        if (s.druck >= 100) { z.schluss = 'PFFFFHAHAHAHA!'; return false; } if (s.lauf >= zeit) { z.schluss = 'Kein Muskel hat gezuckt. Fast.'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Ab in die Kiste: nach links, rechts oder unten wischen. Das Kind hilft. Mal dir, mal der Kiste
  kiste(o, lvl, schwer) {
    const { teile, zeit } = werte.kiste(lvl, schwer), mitKind = dabei().some((q) => q.stufe >= 5), hilft = 0.15 + level('kind:selbst') * 0.07;
    return { hinweis: 'Spielzeug nach links, Wäsche nach rechts, Müll nach unten!', zeit, greifen: true, aufbau: (p, x, sag) => {
      const SORTEN = [['kloetze', 'ente', 'auto', 'ball', 'robo', 'puzzle', 'bagger'], ['hose', 'jacke', 'muetze', 'handschuh', 'unterhose'], ['banane', 'dose', 'gurke', 'keks']], ZIEL = [[-1, 0], [1, 0], [0, 1]], NAME = ['Spielzeug', 'Wäsche', 'Müll'];
      const neu = () => { const r = Math.random(), sorte = r < 0.45 ? 0 : r < 0.78 ? 1 : 2; return { sorte, icon: wahl(SORTEN[sorte]), x: B / 2, y: 62, weg: null }; };
      const s = { noch: teile, teil: neu(), griff: null, lauf: 0, kind: 4.5, extra: 0, flug: [], zu: 0, hut: 0 };
      const wirf = (r) => { if (s.zu > 0) return; const q = s.teil; if (r === q.sorte) { s.noch--; s.flug.push({ ...q, r, t: 0 }); s.teil = neu(); ton('treffer'); vibriere(8); } else { s.zu = 0.55; ton('daneben'); vibriere(40); sag(`Das ist ${NAME[q.sorte]}!`); } s.griff = null; };
      const tick = (dt, z) => {
        s.lauf += dt; s.zu -= dt; s.hut -= dt; if (mitKind) s.kind -= dt;
        if (s.kind <= 0) { s.kind = zwischen(4.2, 6); s.hut = 1.4; if (Math.random() < hilft && s.noch > 2) { s.noch--; sag(fuelle('{kind} räumt auch etwas weg. Freiwillig!')); ton('gut'); } else if (s.extra < 4) { s.extra++; s.noch++; sag(fuelle(wahl(['{kind} holt wieder etwas raus. „Das brauch ich noch!“', '„Die Ente will nicht in die Kiste!“', '{kind} räumt mit. In die andere Richtung.']))); ton('hinweis'); } }
        const t = { ArrowLeft: 0, ArrowRight: 1, ArrowDown: 2 }[z.druck]; if (t !== undefined) wirf(t);
        else if (!z.taste) { if (z.tipp) s.griff = { x: z.tipp.x, y: z.tipp.y }; if (s.griff) { const dx = z.x - s.griff.x, dy = z.y - s.griff.y; if (z.unten && Math.max(Math.abs(dx), dy) < 34) { s.teil.x = B / 2 + dx; s.teil.y = 62 + Math.max(-12, dy); } else if (Math.max(Math.abs(dx), dy) > 14) wirf(Math.abs(dx) > dy ? (dx < 0 ? 0 : 1) : 2); else s.griff = null; } }
        if (!s.griff) { s.teil.x += (B / 2 - s.teil.x) * Math.min(1, dt * 14); s.teil.y += (62 - s.teil.y) * Math.min(1, dt * 14); }
        p(0, 0, B, H, '#c98e54'); for (let i = 0; i < 6; i++) p(0, i * 24, B, 1, '#b57a44'); p(28, 14, 114, 92, '#d9786a'); p(31, 17, 108, 86, '#e8a08f');
        p(4, 40, 30, 46, DUNKEL); p(5, 41, 28, 44, '#4f9fd8'); p(7, 44, 24, 5, '#2c5f8f'); zeig(x, 'ente', 19, 66, 1.8); p(136, 40, 30, 46, DUNKEL); p(137, 41, 28, 44, '#fff6dc'); for (let i = 0; i < 5; i++) p(139 + i * 5, 44, 2, 38, '#dfe6e8'); zeig(x, 'hose', 151, 66, 1.8);
        p(68, 107, 34, 24, DUNKEL); p(69, 108, 32, 22, '#6bb04a'); p(66, 105, 38, 4, '#3b7a3a'); zeig(x, 'banane', 85, 120, 1.5);
        // Der Berg schrumpft
        for (let i = 0; i < Math.min(14, s.noch - 1); i++) zeig(x, SORTEN[i % 3][(i * 3) % 4], 50 + (i * 37) % 72, 88 + (i * 13) % 14, 1);
        if (mitKind) { kind(x, 48, s.hut > 0 ? 56 + Math.sin(s.lauf * 18) * 2 : 58, 1.1); if (s.hut > 0) zeig(x, 'ausruf', 62, 24, 1); }
        for (const q of s.flug) { q.t += dt * 4; const [dx, dy] = ZIEL[q.r]; zeig(x, q.icon, q.x + dx * q.t * 60, q.y + dy * q.t * 50, 2.6 * (1 - q.t * 0.5)); } s.flug = s.flug.filter((q) => q.t < 1);
        zeig(x, s.teil.icon, s.teil.x + (s.zu > 0 ? Math.sin(s.lauf * 60) * 3 : 0), s.teil.y, 3.4); schrift(x, `noch ${s.noch}`, B / 2, 11, '#fff6dc', 10, true);
        if (s.noch <= 0) { z.schluss = 'Boden gesichtet!'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Leiser als du: die eigene Stimme immer knapp unter dem Geschrei halten und es so nach unten führen
  leiser(o, lvl, schwer) {
    const { band, zeit } = werte.leiser(lvl, schwer), sinkt = 0.052 * (1 + level('kind:geduld') * 0.04);
    return { hinweis: 'Finger aufs Bild: Halte deine Stimme im grünen Band, knapp unter dem Geschrei.', zeit, greifen: true, aufbau: (p, x, sag) => {
      const s = { laut: 0.92, kurve: 0.92, lauf: 0, spur: [], sagte: '', t: 0, stimme: null }, yVon = (v) => 116 - v * 92;
      const tick = (dt, z) => {
        s.lauf += dt; s.t -= dt; s.kurve = klemme(s.laut + (Math.sin(s.lauf * 1.9) * 0.07 + Math.sin(s.lauf * 3.1) * 0.04) * (0.4 + s.laut), 0.06, 1);
        const da = z.unten && !z.taste || z.taste, du = da ? klemme((116 - z.y) / 92, 0, 1) : null, oben = s.kurve - 0.02, unten = oben - band; s.stimme = du; s.ziel = (oben + unten) / 2;
        const wie = du === null ? 'stumm' : du > oben ? 'laut' : du < unten ? 'leise' : 'gut'; s.laut = klemme(s.laut + { gut: -sinkt, laut: 0.085, leise: 0.02, stumm: 0.03 }[wie] * dt, 0, 1);
        if (wie !== s.sagte && s.t <= 0) { s.sagte = wie; s.t = 0.9; sag(fuelle({ gut: wahl(['{kind} hört dich. Weiter so, immer leiser.', '„… was hast du gesagt?“', '{kind} holt Luft, um dich zu verstehen.']), laut: 'Zu laut! Da legt {kind} noch eins drauf.', leise: 'Zu leise. Das kommt nicht an.', stumm: 'Sag etwas! Finger aufs Bild.' }[wie])); if (wie === 'laut') { ton('daneben'); vibriere(25); } }
        if ((s.spurT = (s.spurT || 0) - dt) <= 0) { s.spurT = 0.06; s.spur.push([s.kurve, du, wie === 'gut']); if (s.spur.length > 46) s.spur.shift(); }
        p(0, 0, B, H, '#31546a'); for (let i = 0; i < 5; i++) p(8, 24 + i * 23, 102, 1, '#3f657c'); const n = s.spur.length;
        s.spur.forEach(([k, d, g], i) => { const a = 8 + (46 - n + i) * 2; p(a, yVon(k), 2, 116 - yVon(k), '#d63f4540'); p(a, yVon(k) - 1, 2, 3, '#e5706b'); if (d !== null) p(a, yVon(d) - 1, 2, 2, g ? '#9be07f' : '#fff6dc'); });
        p(100, yVon(oben), 12, band * 92, '#6bb04a'); p(100, yVon(oben), 12, 1, '#9be07f'); p(8, yVon(oben), 92, 1, '#9be07f55'); p(8, yVon(Math.max(0, unten)), 92, 1, '#9be07f55'); if (du !== null) { p(96, yVon(du) - 3, 20, 6, DUNKEL); p(97, yVon(du) - 2, 18, 4, '#ffc93c'); }
        schrift(x, 'Geschrei', 10, 13, '#ffb3a8', 7); schrift(x, 'du', 118, klemme(yVon(du ?? 0) + 3, 10, 126), '#ffc93c', 8);
        const w = s.laut > 0.3 ? Math.sin(s.lauf * 30) * s.laut * 2 : 0; x.save(); x.translate(143 + w, 72); x.scale(0.52, 0.52); kopf(p, fokusKind().figur, 0, 0, s.kurve, s.laut > 0.55 ? 0 : 1); if (s.laut > 0.35) { p(-26, 4, 5, 9, '#9fe0e6'); p(22, 4, 5, 9, '#9fe0e6'); } x.restore(); balken(p, 122, 112, 42, 6, s.laut, '#e5706b');
        if (s.laut <= 0.14) { z.schluss = '„… Hallo.“'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Guck mal da!: den Blick des Kindes von den Süßigkeiten weglocken. Nichts wirkt zweimal hintereinander
  guckmal(o, lvl, schwer) {
    const w = werte.guckmal(lvl, schwer), blick = w.blick * (1 - level('kind:geduld') * 0.02);
    return { hinweis: 'Tipp auf etwas Spannendes, bevor der Blick bei den Süßigkeiten ist. Was schon dran war, wirkt erst mal nicht mehr. Merk es dir!', zeit: w.zeit + 1, greifen: true, aufbau: (p, x, sag) => {
      const DING = { ballon: '„Ein Luftballon!“', hund: '„Ein Hund! Mit Pulli!“', lampe: '„Die Lampe flackert!“', kaese: '„So ein großer Käse!“', opa: '„Der Opa winkt dir!“', fahrrad: '„Ein Fahrrad. DRINNEN!“' }, ORTE = [[22, 26], [56, 20], [90, 27], [34, 60], [74, 58]];
      const s = { blick: 0.3, lauf: 0, da: [], alt: [], neu: 0, wahl: 0, sperre: 0, hell: 0 };
      const tippe = (q) => { if (!q || s.sperre > 0) return; s.sperre = 0.35; s.da = s.da.filter((d) => d !== q); if (s.alt.includes(q.id)) { s.blick += 0.15; ton('daneben'); vibriere(30); sag('„Hatten wir schon.“'); return; } s.alt = [q.id, ...s.alt].slice(0, 2); s.blick = Math.max(0, s.blick - 0.34); s.hell = 0.5; s.hin = q.ort; ton('treffer'); vibriere(8); sag(DING[q.id]); };
      const tick = (dt, z) => {
        s.lauf += dt; s.neu -= dt; s.sperre -= dt; s.hell -= dt; for (const d of s.da) d.t -= dt; s.da = s.da.filter((d) => d.t > 0);
        if (s.neu <= 0 && s.da.length < 3) { s.neu = zwischen(0.55, 1); const frei = ORTE.map((_, i) => i).filter((i) => !s.da.some((d) => d.ort === i)), ids = Object.keys(DING).filter((i) => !s.da.some((d) => d.id === i)), fallen = ids.filter((i) => s.alt.includes(i)), falle = fallen.length && Math.random() < 0.45; s.da.push({ id: wahl(falle ? fallen : ids.filter((i) => !s.alt.includes(i))), ort: wahl(frei), t: zwischen(1.6, 2.8) }); }
        s.blick += blick * (0.85 + s.lauf / w.zeit * 0.3) * dt * (s.hell > 0 ? 0.3 : 1); s.wahl = klemme(s.wahl, 0, 4);
        if (z.tipp) tippe([...s.da].map((d) => [Math.hypot(ORTE[d.ort][0] - z.tipp.x, ORTE[d.ort][1] - z.tipp.y), d]).filter(([e]) => e < 20).sort((a, b) => a[0] - b[0])[0]?.[1]);
        if (z.druck) { const l = [...s.da].sort((a, b) => ORTE[a.ort][0] - ORTE[b.ort][0]), i = l.findIndex((d) => d.ort === s.wahl); if (z.druck === 'Space') tippe(s.da.find((d) => d.ort === s.wahl)); else if (l.length) s.wahl = l[(Math.max(0, i) + (i < 0 ? 0 : ['ArrowLeft', 'ArrowUp'].includes(z.druck) ? -1 : 1) + l.length) % l.length].ort; }
        p(0, 0, B, H, '#cfe3e6'); p(0, 84, B, 48, '#a9bcc2'); for (let i = 0; i < B; i += 24) p(i, 84, 1, 48, '#98abb2'); p(6, 40, 92, 3, '#8a5a34'); p(6, 74, 92, 3, '#8a5a34');
        p(128, 4, 40, 84, DUNKEL); p(129, 5, 38, 82, '#9277c9'); for (let i = 0; i < 6; i++) zeig(x, ['bonbon', 'schoko', 'eis', 'keks'][i % 4], 139 + (i % 2) * 18, 20 + Math.floor(i / 2) * 26, 1.5);
        for (const d of s.da) { const [a, b] = ORTE[d.ort]; p(a - 12, b - 12, 24, 24, z.taste && s.wahl === d.ort ? '#ffc93c' : '#ffffff99'); x.globalAlpha = Math.min(1, d.t * 2); zeig(x, d.id, a, b + Math.round(Math.sin(s.lauf * 7 + d.ort) * 1.5), 2); x.globalAlpha = 1; }
        // Kind von hinten, der Blick als Strahl
        const g = klemme(s.blick, 0, 1), kx = 78, ky = 128, [hx, hy] = s.hell > 0 && s.hin !== undefined ? ORTE[s.hin] : [62 + g * 78, 62 - g * 20]; x.globalAlpha = 0.5; for (let i = 1; i < 9; i++) p(kx + (hx - kx) * i / 9 - 1, 92 + (hy - 92) * i / 9 - 1, 3, 3, g > 0.7 ? '#d63f45' : '#ffc93c'); x.globalAlpha = 1; kind(x, kx, ky, 1.3, s.hell > 0 ? 1 : g > 0.55 ? 3 : 1);
        zeig(x, 'bonbon', 160, 101, 1.1); balken(p, 100, 98, 52, 6, g, g > 0.7 ? '#d63f45' : '#f58b3c'); schrift(x, 'Blick', 101, 102.6, DUNKEL, 6); balken(p, 100, 112, 60, 6, s.lauf / w.zeit, '#6bb04a'); schrift(x, 'Schlange', 101, 116.6, DUNKEL, 6);
        if (s.blick >= 1) { z.schluss = '„SCHOKOLADEEEE!“'; return false; } if (s.lauf >= w.zeit) { z.schluss = '„Mit Karte, bitte.“'; return true; }
      }; tick.s = s; return tick;
    } };
  },
};

// ---- Und dann?: eine Geschichte erfinden und sich danach nicht widersprechen
const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gross = (t) => t[0].toUpperCase() + t.slice(1), setz = (t, f) => gross(fuelle(t.replace(/\[(\w+)\]/g, (q, k) => f[k] ?? q)));
export function dichte() { const [farbe, ton1] = wahl(G1.farben); return { farbe, ton: ton1, name: wahl(G1.namen), zahl: 3 + Math.floor(Math.random() * 7) }; }
// Alle möglichen Rückfragen zu einer fertigen Geschichte, gemischt. Jede mit drei verschiedenen Antworten: { text?, bild?, farbe? }
export function fragenZu(f) {
  const t = G1.texte, drei = (richtig, alle, wie) => { const l = mische([richtig, ...mische(alle.filter((q) => q !== richtig)).slice(0, 2)]); return { antworten: l.map(wie), richtig: l.indexOf(richtig) }; }, bild = (q) => ({ bild: q.bild, text: q.wo ? gross(q.wo) : q.viele || gross(q.ein) });
  const z = mische([-2, -1, 1, 2]).slice(0, 2).map((d) => f.zahl + d), zahlen = mische([f.zahl, ...z]);
  return mische([{ frage: setz(t.wo, f), ...drei(f.ort, G1.orte, bild) }, { frage: setz(t.wer, f), ...drei(f.held, G1.helden, bild) }, { frage: setz(t.was, f), ...drei(f.ding, G1.dinge, bild) },
    { frage: setz(t.farbe, f), ...drei(G1.farben.find(([n]) => n === f.farbe), G1.farben, ([text, farbe]) => ({ text, farbe })) }, { frage: setz(t.name, f), ...drei(f.name, G1.namen, (text) => ({ text })) }, { frage: setz(t.zahl, f), antworten: zahlen.map((n) => ({ text: `${n}` })), richtig: zahlen.indexOf(f.zahl) }]);
}
export function unddann(titel, o, lvl, schwer) {
  return new Promise((fertig) => {
    const t = G1.texte, w = werte.unddann(lvl, schwer), f = dichte(), info = el('p', { class: 'formular geschichte', role: 'status' }), band = el('b'), uhr = el('div', { class: 'uhrband' }, band), feld = el('div', { class: 'bilder' }), schlaf = el('b'), stand = el('div', { class: 'schlaftiefe' }, el('span', {}, 'Schlaf'), el('div', { class: 'uhrband schlaf' }, schlaf));
    oeffne(el('div', { class: 'spiel', tabindex: -1, autofocus: true }, el('h2', {}, titel), pauseKnopf(), spielKopf(), info, uhr, feld, stand), titel); uhr.hidden = true;
    let rest = 0, laeuft = false, aus = false, t0 = performance.now(), fehler = 0, i = -1, fragen = []; const muede = (v) => { schlaf.style.width = klemme(v) + '%'; }; muede(10);
    const knopf = (q, tu) => el('button', { class: 'knopf bild', type: 'button', onclick: tu }, q.bild ? iconEl(q.bild, 44) : q.farbe ? zeigeFarbe(el('i', { class: 'farbe' }), q.farbe) : null, q.text ? el('span', {}, q.text) : null);
    const waehle = (text, liste, weiter) => { info.textContent = text; feld.replaceChildren(...mische(liste).slice(0, 3).map((q) => knopf({ bild: q.bild, text: q.wo ? gross(q.wo) : q.viele || gross(q.ein) }, () => { ton('treffer'); weiter(q); }))); feld.firstElementChild?.focus({ preventScroll: true }); };
    waehle(setz(t.anfang, f), G1.orte, (ort) => { f.ort = ort; f.wo = ort.wo; muede(20); waehle(setz(t.held, f), G1.helden, (held) => { Object.assign(f, { held, ein: held.ein, der: held.der, er: held.er }); muede(30); waehle(setz(t.ding, f), G1.dinge, (ding) => {
      f.ding = ding; f.viele = ding.viele; muede(40); info.textContent = setz(t.ende, f); feld.replaceChildren(el('button', { class: 'knopf', type: 'button', onclick: () => { ton('klick'); fragen = fragenZu(f).slice(0, w.fragen); uhr.hidden = false; laeuft = true; frage(); } }, t.knopf)); feld.firstElementChild.focus({ preventScroll: true }); }); }); });
    function frage() { const q = fragen[++i]; rest = w.zeit; info.textContent = q.frage; feld.replaceChildren(...q.antworten.map((a, j) => knopf(a, () => antwort(j === q.richtig)))); feld.firstElementChild.focus({ preventScroll: true }); }
    async function antwort(ok) {
      if (aus) return; ton(ok ? 'treffer' : 'daneben'); if (!ok) { fehler++; vibriere(50); } muede(40 + 60 * (i + 1 - fehler * 1.5) / fragen.length); if (fehler < 2 && i < fragen.length - 1) { if (!ok) { laeuft = false; info.textContent = t.falsch; feld.replaceChildren(); await warte(900); laeuft = true; } return frage(); }
      aus = true; laeuft = false; const gut = fehler < 2; info.textContent = gut ? 'z z z' : t.falsch; feld.replaceChildren(); muede(gut ? 100 : 0); ton(gut ? 'gut' : 'schlecht'); await warte(900); schliesse(); fertig(gut);
    }
    const bild = (jetzt) => { if (aus) return; const dt = Math.min(0.05, (jetzt - t0) / 1000); t0 = jetzt; if (laeuft && !G.pausiert) { rest -= dt; band.style.width = klemme(rest / w.zeit * 100) + '%'; if (rest <= 0) antwort(false); } requestAnimationFrame(bild); }; requestAnimationFrame(bild);
  });
}
