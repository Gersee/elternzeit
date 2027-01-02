// Minispiele, die es nur an einem Ort gibt, drinnen: Kita-Garderobe, Puppentheater, bei Jonas und Kim, Krabbelgruppe, Abendbegleitung, Bescherung, Hotelbuffet.
// Aufbau wie in chaosspiele.js. Die anderen Orte stehen in unterwegsspiele.js und draussenspiele.js.
import { B, H, kopf, zeig } from './handspiele.js';
import { schrift, balken, kind } from './chaosspiele.js';
import { werte } from './wirkung.js';
import { G, level, klemme, wahl, fuelle } from './zustand.js';
import { figur } from './figuren.js';
import { ton, vibriere } from './ton.js';
import andere from '../daten/kinder.js';

const DUNKEL = '#2b2634', zwischen = (a, b) => a + Math.random() * (b - a), mische = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
// Andere Kinder als Figuren, so wie auf den Schauplätzen
export const GAESTE = Object.entries(andere).map(([id, k], i) => ({ id, name: k.name, look: { haut: ['#f2c49b', '#c98f63', '#8d5a3b', '#f6d5b5'][i % 4], frisur: ['mia', 'lotte'].includes(id) ? 'lang' : id === 'emil' ? 'locken' : 'kurz', hose: '#3b4a63', haar: k.haar, oben: k.oben } }));
export const gast = (x, i, a, b, g = 1.2, richtung = 0, schritt = 0) => x.drawImage(figur(GAESTE[i % GAESTE.length].look, richtung, schritt, { groesse: 2 }), Math.round(a - 12 * g), Math.round(b - 30 * g), 24 * g, 32 * g);
export const leben = (x, n, von, a, b, icon = 'herz') => { for (let i = 0; i < von; i++) { x.globalAlpha = i < n ? 1 : 0.25; zeig(x, icon, a + i * 13, b, 1); } x.globalAlpha = 1; };

// Lichterkette: Wie oft kreuzen sich die Kabel? punkte = [{ x, y }], jedes ist mit dem nächsten verbunden, das letzte mit dem ersten
const quer = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
// extra = weitere Kabel quer durch die Kette, [[von, nach]]. Liefert Paare von Kabelnummern, erst die Kette, dann die extra
export const kabel = (n, extra = []) => [...Array.from({ length: n }, (_, i) => [i, (i + 1) % n]), ...extra];
export function kreuzungen(l, extra) {
  const k = kabel(l.length, extra), aus = []; for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) { if (k[i].some((q) => k[j].includes(q))) continue; const [a, b] = k[i].map((q) => l[q]), [c, d] = k[j].map((q) => l[q]); if (quer(a, b, c) * quer(a, b, d) < 0 && quer(c, d, a) * quer(c, d, b) < 0) aus.push([i, j]); } return aus;
}

// Keine Birne liegt auf einer anderen, sonst fände man die dunkle nicht: rückt auf den nächsten freien Platz
export function platz(l, i) {
  const q = l[i], frei = (x, y) => l.every((r, k) => k === i || Math.hypot(r.x - x, r.y - y) >= 15), ox = q.x, oy = q.y;
  for (let r = 0; r < 90; r += 3) for (let w = 0; w < 6.28; w += 0.4) { const x = ox + Math.cos(w) * r, y = oy + Math.sin(w) * r; if (x >= 8 && x <= 162 && y >= 12 && y <= 122 && frei(x, y)) { q.x = x; q.y = y; return; } }
}

export const DRINNEN = {
  // ---- Wessen Stiefel?: Memory mit Sohlen. Andere Kinder räumen zwischendurch um
  stiefel(o, lvl, schwer) {
    const { zeigen, zeit, paare, tausch } = werte.stiefel(lvl, schwer), selbst = level('kind:selbst'), F = ['#ffc93c', '#e5484d', '#4f9fd8', '#6bb04a', '#9277c9'];
    return { hinweis: `Merk dir, wo was steht! Such ${paare} Paare.`, zeit: zeit + zeigen, aufbau: (p, x, sag) => {
      const s = { l: mische(Array.from({ length: 20 }, (_, i) => i % 10)).map((art) => ({ art, offen: 0, weg: false, dx: 0, dy: 0 })), auf: [], paare: 0, lauf: 0, sperre: 0, tausch, wo: 7, wer: 0, tipp: -1 }, ORT = (i) => [20 + (i % 5) * 32.5, 32 + Math.floor(i / 5) * 29];
      const nimm = (i) => { const q = s.l[i]; if (!q || q.weg || s.sperre > 0 || s.auf.includes(i) || s.lauf < zeigen) return; s.auf.push(i); q.offen = 1; s.tipp = -1; ton('klick');
        if (s.auf.length === 1) { const j = s.l.findIndex((r, k) => k !== i && r.art === q.art && !r.weg); if (Math.random() < selbst * 0.05) { s.tipp = j; sag(fuelle('{kind} zeigt: „DA ist der andere!“')); } return; }
        const [a, b] = s.auf; if (s.l[a].art === s.l[b].art) { s.l[a].weg = s.l[b].weg = true; s.auf = []; s.paare++; ton('treffer'); vibriere(12); sag(wahl(['Ein Paar! Ein echtes!', 'Passt. Sogar dasselbe Kind.', 'Links UND rechts. Unfassbar.'])); } else { s.sperre = 0.75; ton('daneben'); } };
      const tick = (dt, z) => {
        s.lauf += dt; const merkt = s.lauf < zeigen;
        if (s.sperre > 0 && (s.sperre -= dt) <= 0) { for (const i of s.auf) s.l[i].offen = 0; s.auf = []; }
        // Ein Kind vertauscht zwei Stiefel, gut sichtbar
        if (!merkt && !s.auf.length && (s.tausch -= dt) <= 0) { s.tausch = zwischen(tausch, tausch + 2); const da = mische(s.l.map((q, i) => i).filter((i) => !s.l[i].weg)); if (da.length > 4) { const [a, b] = da, [ax, ay] = ORT(a), [bx, by] = ORT(b); [s.l[a], s.l[b]] = [s.l[b], s.l[a]]; Object.assign(s.l[a], { dx: bx - ax, dy: by - ay }); Object.assign(s.l[b], { dx: ax - bx, dy: ay - by }); s.wer = Math.floor(Math.random() * GAESTE.length); sag(`${GAESTE[s.wer].name} probiert zwei Stiefel an und stellt sie falsch zurück.`); ton('hinweis'); } }
        for (const q of s.l) { const f = Math.exp(-dt * 3.2); q.dx *= f; q.dy *= f; }
        if (z.tipp) { const i = s.l.findIndex((_, k) => { const [a, b] = ORT(k); return Math.abs(a - z.tipp.x) < 16 && Math.abs(b - z.tipp.y) < 14; }); if (i >= 0) { s.wo = i; nimm(i); } }
        if (z.druck === 'Space') nimm(s.wo); else if (z.druck) { s.taste = true; const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -5, ArrowDown: 5 }[z.druck] || 0; s.wo = (s.wo + d + 20) % 20; }
        p(0, 0, B, H, '#dfe6e8'); for (let r = 0; r < 4; r++) { p(2, 19 + r * 29, 166, 27, '#c98e54'); p(2, 43 + r * 29, 166, 3, '#8a5a34'); } p(0, 0, B, 14, DUNKEL); schrift(x, merkt ? `Merken! ${Math.ceil(zeigen - s.lauf)}` : `Paare ${s.paare} von ${paare}`, 6, 10.5, '#fff6dc', 9);
        s.l.forEach((q, i) => { if (q.weg) return; const [a, b] = ORT(i), cx = Math.round(a + q.dx), cy = Math.round(b + q.dy); if (i === s.tipp && s.lauf % 0.4 < 0.25) p(cx - 15, cy - 13, 30, 25, '#ffc93c'); if (s.taste && i === s.wo) { p(cx - 15, cy - 13, 30, 2, '#2f6f9f'); p(cx - 15, cy + 10, 30, 2, '#2f6f9f'); }
          if (merkt || q.offen) { const f = F[q.art % 5]; p(cx - 7, cy - 11, 11, 15, DUNKEL); p(cx - 7, cy + 1, 17, 9, DUNKEL); p(cx - 6, cy - 10, 9, 14, f); p(cx - 6, cy + 2, 15, 5, f); p(cx - 6, cy + 7, 15, 2, '#fff6dc'); if (q.art < 5) { p(cx - 4, cy - 7, 2, 2, '#fff'); p(cx, cy - 3, 2, 2, '#fff'); p(cx - 4, cy + 1, 2, 2, '#fff'); p(cx + 4, cy + 4, 2, 2, '#fff'); } else { p(cx - 6, cy - 7, 9, 2, '#fff'); p(cx - 6, cy - 2, 9, 2, '#fff'); } }
          else { p(cx - 6, cy - 11, 12, 21, DUNKEL); p(cx - 5, cy - 10, 10, 11, '#8b979c'); p(cx - 4, cy + 3, 8, 6, '#8b979c'); for (let k = 0; k < 4; k++) p(cx - 4, cy - 8 + k * 3, 8, 1, '#5d6a70'); } });
        if (s.paare >= paare) { z.schluss = 'Zwei Stiefel! Vom selben Paar!'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Psst!: aufstehende Kinder antippen, bevor sie losrufen. Kommt das Krokodil, müssen alle schreien
  psst(o, lvl, schwer) {
    const { luft, zeit } = werte.psst(lvl, schwer), geduld = level('kind:geduld');
    return { hinweis: 'Wer aufsteht, will rufen: schnell antippen! Kommt das Krokodil, tippt alle wild drauflos.', zeit: zeit + 1, aufbau: (p, x, sag) => {
      const PLATZ = Array.from({ length: 8 }, (_, i) => [[30, 67, 104, 141, 20, 62, 106, 150][i], i < 4 ? 90 : 120]), EIGEN = 5;
      const s = { auf: [], neu: 1.2, lauf: 0, fehler: 0, kroko: 0, bis: 6.5, schrei: 0, wo: 0, blase: 0, sitzt: [] };
      const patzer = (t) => { s.fehler++; s.blase = 1; ton('schlecht'); vibriere(50); sag(t); }, leise = (q) => { s.auf = s.auf.filter((r) => r !== q); s.sitzt.push({ i: q.i, t: 0.5 }); ton('treffer'); vibriere(8); };
      const tick = (dt, z) => {
        s.lauf += dt; s.blase -= dt; for (const q of s.sitzt) q.t -= dt; s.sitzt = s.sitzt.filter((q) => q.t > 0);
        if (s.kroko > 0) { s.kroko -= dt; if (z.tipp || z.druck) { s.schrei++; vibriere(6); if (s.schrei === 8) { ton('gut'); sag('„DA IST ES! HINTER DIR!“ Es flieht.'); } else if (s.schrei < 8) ton('klick'); } if (s.kroko <= 0) { s.bis = zwischen(6, 8); s.neu = 0.8; if (s.schrei < 8) patzer('Niemand hat Kasper gewarnt. Jetzt fehlt ihm ein Zipfel.'); } }
        else {
          if (s.lauf < zeit - 3.5 && (s.bis -= dt) <= 0) { s.kroko = 3; s.schrei = 0; s.auf = []; ton('hupe'); sag('DAS KROKODIL! Tippen! Tippen! Tippen!'); }
          else { s.neu -= dt; if (s.neu <= 0 && s.auf.length < 3) { s.neu = zwischen(0.5, 0.9); const frei = PLATZ.map((_, i) => i).filter((i) => !s.auf.some((q) => q.i === i) && (i !== EIGEN || Math.random() > geduld * 0.08)); if (frei.length) s.auf.push({ i: wahl(frei), t: 0 }); }
            for (const q of [...s.auf]) { q.t += dt; if (q.t >= luft) { s.auf = s.auf.filter((r) => r !== q); patzer(q.i === EIGEN ? fuelle('{kind}: „MIR IST LANGWEILIG!“') : wahl(['„ICH MUSS PIPI!“', '„WANN KOMMT DIE EISKÖNIGIN?“', '„DAS IST NUR EINE HAND!“'])); } }
            if (z.tipp) { const q = s.auf.map((r) => [Math.hypot(PLATZ[r.i][0] - z.tipp.x, PLATZ[r.i][1] - 24 - z.tipp.y), r]).filter(([d]) => d < 23).sort((a, b) => a[0] - b[0])[0]; if (q) leise(q[1]); }
            const l = [...s.auf].sort((a, b) => PLATZ[a.i][0] - PLATZ[b.i][0]); if (z.druck === 'Space') { const q = l.find((r) => r.i === s.wo) || l[0]; if (q) leise(q); } else if (z.druck && l.length) { s.taste = true; const n = l.findIndex((r) => r.i === s.wo), d = ['ArrowLeft', 'ArrowUp'].includes(z.druck) ? -1 : 1; s.wo = l[n < 0 ? 0 : (n + d + l.length) % l.length].i; } }
        }
        p(0, 0, B, H, '#3a2b45'); p(28, 8, 114, 50, '#7e5a30'); p(32, 12, 106, 42, '#ffe2a0'); for (let i = 0; i < 4; i++) { p(32 + i * 4, 12, 3, 42, '#d63f45'); p(123 + i * 4, 12, 3, 42, '#d63f45'); } p(28, 50, 114, 8, '#8a5a34'); zeig(x, 'kasper', 72 + Math.sin(s.lauf * 2) * 6, 38 + Math.sin(s.lauf * 5) * 2, 2.4);
        if (s.kroko > 0) { const a = 108 + Math.sin(s.lauf * 9) * 3 + Math.max(0, s.schrei - 7) * 6, m = Math.sin(s.lauf * 12) > 0 ? 4 : 0; if (a < 124) { p(a - 14, 30 - m, 26, 7, '#3b7a3a'); p(a - 14, 37 + m, 26, 6, '#3b7a3a'); for (let i = 0; i < 5; i++) p(a - 13 + i * 4, 37 - m, 2, 3, '#fff'); p(a + 4, 25 - m, 5, 6, '#3b7a3a'); p(a + 6, 27 - m, 2, 2, DUNKEL); } balken(p, 50, 62, 70, 6, s.schrei / 8, '#ffc93c'); schrift(x, 'SCHREIEN!', 85, 61 + 6, DUNKEL, 7, true); }
        PLATZ.forEach(([a, b], i) => { const q = s.auf.find((r) => r.i === i), jubel = s.kroko > 0, hoch = q ? 9 : jubel ? 5 + Math.sin(s.lauf * 16 + i) * 4 : 0, y = b + 4 - hoch; if (s.taste && q && s.wo === i) p(a - 14, y - 40, 28, 2, '#9fd0ee'); if (i === EIGEN) kind(x, a, y + 6, 1.25, 1); else gast(x, i, a, y + 6, 1.15, 1); if (q) { const v = q.t / luft; p(a - 12, y - 39, 24, 5, DUNKEL); p(a - 11, y - 38, 22 * v, 3, v > 0.65 ? '#d63f45' : '#f58b3c'); } p(a - 15, b + 2, 30, 12, '#8f2f3b'); p(a - 15, b + 1, 30, 2, '#b5434f'); });
        for (const q of s.sitzt) schrift(x, 'psst', PLATZ[q.i][0], PLATZ[q.i][1] - 22 - (0.5 - q.t) * 12, '#9fd0ee', 8, true); leben(x, 3 - s.fehler, 3, 8, 8); balken(p, 126, 4, 40, 4, s.lauf / zeit, '#4f9fd8');
        if (s.fehler >= 3) { z.schluss = 'Kasper macht eine Pause. Eine lange.'; return false; } if (s.lauf >= zeit) { z.schluss = 'Kasper verbeugt sich. Vor dir.'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Alles aus Glas: wackelnde Vasen festhalten und dabei weiterlächeln
  glas(o, lvl, schwer) {
    const { wackeln, zeit } = werte.glas(lvl, schwer), ruhig = level('kind:geduld');
    return { hinweis: 'Halt fest, was wackelt! Und tipp auf dein Gesicht, sonst vergisst du zu lächeln.', zeit: zeit + 1, aufbau: (p, x, sag) => {
      const ORT = [[24, 44], [62, 44], [100, 44], [43, 88], [81, 88], [143, 74]], GESICHT = 5, FARBE = ['#9fe0e6', '#f0a6b8', '#c9b6ea', '#a8d8a0', '#f5d78a'];
      const s = { l: ORT.map((_, i) => ({ v: zwischen(0, 0.3), tempo: zwischen(0.75, 1.3), kaputt: 0, i })), lauf: 0, fehler: 0, sperre: 0, kind: 4, kx: -20, wo: 0, griff: null, stoss: null };
      const halte = (i) => { if (s.sperre > 0) return; const q = s.l[i]; if (q.kaputt > 0) return; s.sperre = 0.16; if (q.v < 0.22) { s.sperre = 0.5; ton('klick'); return; } q.v = 0; q.tempo = zwischen(0.75, 1.3); s.griff = { i, t: 0.3 }; ton('treffer'); vibriere(8); };
      const tick = (dt, z) => {
        s.lauf += dt; s.sperre -= dt; if (s.griff && (s.griff.t -= dt) <= 0) s.griff = null;
        for (const q of s.l) { if (q.kaputt > 0) { q.kaputt -= dt; if (q.kaputt <= 0) q.v = 0; continue; } q.v += wackeln * q.tempo * (q.i === GESICHT ? 0.75 : 1) * (0.85 + s.lauf / zeit * 0.35) * dt; if (q.v >= 1) { q.v = 1; q.kaputt = 1.6; s.fehler++; ton('schlecht'); vibriere(60); sag(q.i === GESICHT ? '„Ist alles okay?“ Dein Gesicht hat kurz die Wahrheit gesagt.' : wahl(['Klirr. „Die war von meiner Oma“, sagt Kim.', 'Klirr. Jonas lacht. Mit dem Mund.', 'Klirr. Ein Einzelstück. Gewesen.'])); } }
        s.kind -= dt; if (s.kind <= 0) { s.kind = zwischen(4, 5.5) + ruhig * 0.25; s.kx = -12; s.stoss = wahl([0, 1, 2, 3, 4]); sag(fuelle(wahl(['{kind} rennt vorbei. Das Regal rennt ein Stück mit.', '„Guck mal, wie schnell ich bin!“', 'Der Ball war aus Schaumstoff. Zum Glück.']))); } if (s.kx < 190) { const vor = s.kx; s.kx += 90 * dt; if (s.stoss !== null && vor < ORT[s.stoss][0] && s.kx >= ORT[s.stoss][0]) { const q = s.l[s.stoss]; if (q.kaputt <= 0) q.v = Math.min(0.72, q.v + 0.35); s.stoss = null; } }
        if (z.tipp) { const q = ORT.map(([a, b], i) => [Math.hypot(a - z.tipp.x, b - 10 - z.tipp.y) - (i === GESICHT ? 10 : 0), i]).sort((a, b) => a[0] - b[0])[0]; if (q[0] < 24) { s.wo = q[1]; halte(q[1]); } }
        if (z.druck === 'Space') halte(s.wo); else if (z.druck) { s.taste = true; const reihe = [0, 1, 2, 5, 4, 3]; s.wo = reihe[(reihe.indexOf(s.wo) + (['ArrowLeft', 'ArrowUp'].includes(z.druck) ? -1 : 1) + 6) % 6]; }
        p(0, 0, B, H, '#eef1f2'); for (const y of [46, 90]) { p(6, y, 112, 4, '#ffffff'); p(6, y + 4, 112, 2, '#b9c6cc'); } p(0, 112, B, 20, '#d9c3a5'); kind(x, s.kx, 128, 1.1, 3, Math.floor(s.lauf * 9) % 3);
        for (const q of s.l.slice(0, 5)) { const [a, b] = ORT[q.i]; if (q.kaputt > 0) { for (let k = 0; k < 6; k++) p(a - 12 + k * 4, b - 2 - (k % 3) * 2, 3, 2, FARBE[q.i]); continue; } const w = q.v > 0.25 ? Math.sin(s.lauf * (10 + q.v * 22)) * q.v * 6 : 0; if (q.v > 0.7) p(a - 16, b - 32, 32, 34, s.lauf % 0.24 < 0.12 ? '#f7b9b5' : '#fbe0dd'); for (let k = 0; k < 7; k++) { const br = [8, 6, 8, 14, 18, 16, 10][k], dx = w * (6 - k) / 6; p(a - br / 2 + dx - 1, b - 28 + k * 4, br + 2, 4, DUNKEL); p(a - br / 2 + dx, b - 28 + k * 4, br, 4, FARBE[q.i]); p(a - br / 2 + dx + 1, b - 28 + k * 4, 2, 4, '#ffffffaa'); } if (s.griff?.i === q.i) { p(a - 14, b - 16, 6, 7, G.S.ich.haut); p(a + 8, b - 16, 6, 7, G.S.ich.haut); } if (s.taste && s.wo === q.i) p(a - 12, b + 6, 24, 2, '#2f6f9f'); }
        const g = s.l[GESICHT], [ga, gb] = ORT[GESICHT]; if (g.v > 0.7 || g.kaputt > 0) p(ga - 27, gb - 29, 54, 50, s.lauf % 0.24 < 0.12 ? '#f7b9b5' : '#fbe0dd'); x.save(); x.translate(ga, gb - 4); x.scale(0.5, 0.5); kopf(p, G.S.ich, 0, 0, 0); p(-20, 10, 40, 16, G.S.ich.haut); const m = g.kaputt > 0 ? 1 : g.v; for (let i = -16; i <= 16; i += 2) p(i, 20 + Math.round((0.45 - m) * 14 * (1 - (i / 16) ** 2)), 2, 4, '#8f2f3b'); x.restore(); schrift(x, 'lächeln', ga, gb + 26, '#2f6f9f', 7, true); if (s.taste && s.wo === GESICHT) p(ga - 14, gb + 28, 28, 2, '#2f6f9f');
        leben(x, 3 - s.fehler, 3, 8, 8); balken(p, 124, 5, 40, 4, s.lauf / zeit, '#6bb04a');
        if (s.fehler >= 3) { z.schluss = '„Kein Problem“, sagt Kim. Es ist ein Problem.'; return false; } if (s.lauf >= zeit) { z.schluss = 'Häppchen gegessen. Lauwarm. Ein Fest.'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Alle Strophen: links und rechts im Rhythmus klatschen, dabei Babys zurück auf die Decke schieben
  strophen(o, lvl, schwer) {
    const { fenster, krabbeln, zeit } = werte.strophen(lvl, schwer);
    return { hinweis: 'Klatsch links und rechts, wenn die Note den Strich trifft. Babys antippen, bevor sie von der Decke sind!', zeit: zeit + 1, aufbau: (p, x, sag) => {
      const FALL = 1.5, STRICH = 108, LX = [16, 154];
      const s = { noten: [], neu: 0.6, lauf: 0, laune: 62, babys: [0, 1, 2].map((i) => ({ i, x: 65 + i * 20, y: 76 + (i % 2) * 14, r: i * 2.1, warte: 1 + i })), blitz: [0, 0], zeile: 0 };
      const klatsch = (q) => { const n = s.noten.filter((r) => r.seite === q && !r.weg).sort((a, b) => Math.abs(a.t - FALL) - Math.abs(b.t - FALL))[0]; if (n && Math.abs(n.t - FALL) <= fenster) { n.weg = true; s.laune = klemme(s.laune + 4); s.blitz[q] = 0.2; ton('tick'); vibriere(8); } else { s.laune = klemme(s.laune - 3); s.blitz[q] = -0.2; } };
      const schieb = (b) => { const d = Math.hypot(b.x - 85, b.y - 78); if (d < 10) return; b.x = 85 + (b.x - 85) * 0.2; b.y = 78 + (b.y - 78) * 0.2; b.warte = zwischen(0.8, 1.8); b.r = zwischen(0, 6.3); ton('klick'); };
      const tick = (dt, z) => {
        s.lauf += dt; s.blitz = s.blitz.map((v) => v > 0 ? Math.max(0, v - dt) : Math.min(0, v + dt));
        if (s.lauf < zeit - 1.8 && (s.neu -= dt) <= 0) { s.neu = wahl([0.7, 0.7, 1.05]); s.noten.push({ seite: Math.random() < 0.5 ? 0 : 1, t: 0 }); if (++s.zeile % 7 === 0) sag(fuelle(wahl(['„… und der {kind} ist auch schon daaa …“', 'Strophe vier. Es gibt vierzehn.', '„Hallo, hallo, schön, dass du da bist …“', 'Eine Mutter singt die zweite Stimme. Natürlich.']))); }
        for (const n of s.noten) { n.t += dt; if (!n.weg && n.t > FALL + fenster) { n.weg = true; s.laune = klemme(s.laune - 9); ton('daneben'); } } s.noten = s.noten.filter((n) => !n.weg);
        for (const b of s.babys) { if ((b.warte -= dt) > 0) continue; b.x += Math.cos(b.r) * krabbeln * dt; b.y += Math.sin(b.r) * krabbeln * 0.75 * dt; if (((b.x - 85) / 46) ** 2 + ((b.y - 78) / 36) ** 2 > 1) { s.laune = klemme(s.laune - 15); ton('schlecht'); vibriere(40); sag(wahl(['Ein Baby ist jetzt am Wickeltaschenstapel.', 'Ein Baby leckt am Heizkörper.', 'Ein Baby hat das Klavier gefunden.'])); b.x = 85; b.y = 78; b.warte = 2; b.r = zwischen(0, 6.3); } }
        if (z.tipp) { if (z.tipp.x < 34) klatsch(0); else if (z.tipp.x > 136) klatsch(1); else { const q = s.babys.map((b) => [Math.hypot(b.x - z.tipp.x, b.y - z.tipp.y), b]).sort((a, b) => a[0] - b[0])[0]; if (q[0] < 20) schieb(q[1]); } }
        if (z.druck === 'ArrowLeft') klatsch(0); if (z.druck === 'ArrowRight') klatsch(1); if (['Space', 'ArrowUp', 'ArrowDown'].includes(z.druck)) schieb([...s.babys].sort((a, b) => Math.hypot(b.x - 85, b.y - 78) - Math.hypot(a.x - 85, a.y - 78))[0]);
        p(0, 0, B, H, '#e9d3a8'); for (let i = 0; i < 9; i++) p(0, i * 16, B, 1, '#d9bf8d'); for (let k = -36; k <= 36; k += 3) { const w = Math.round(46 * Math.sqrt(1 - (k / 37) ** 2)); p(85 - w, 78 + k, w * 2, 3, Math.abs(k) > 30 ? '#4f9fd8' : Math.floor((k + 36) / 9) % 2 ? '#bfe0f2' : '#d5ecf7'); }
        for (const q of [0, 1]) { p(LX[q] - 15, 0, 30, H, '#5b4a7a'); p(LX[q] - 13, 0, 26, H, '#6d5a90'); p(LX[q] - 15, STRICH - 1, 30, 3, s.blitz[q] > 0 ? '#9be07f' : s.blitz[q] < 0 ? '#e5706b' : '#ffc93c'); p(LX[q] - 9, STRICH + 7, 8, 12, G.S.ich.haut); p(LX[q] + 1 + (s.blitz[q] ? -2 : 1), STRICH + 7, 8, 12, G.S.ich.haut); }
        for (const n of s.noten) { const y = STRICH * n.t / FALL, a = LX[n.seite]; p(a - 7, y - 5, 14, 10, DUNKEL); p(a - 6, y - 4, 12, 8, Math.abs(n.t - FALL) < fenster ? '#9be07f' : '#fff6dc'); p(a - 1, y - 2, 3, 4, DUNKEL); }
        for (const b of s.babys) { const a = Math.round(b.x), y = Math.round(b.y), g = GAESTE[b.i + 2].look, w = b.warte > 0 ? 0 : Math.round(Math.sin(s.lauf * 10 + b.i) * 1.5), r = Math.cos(b.r) < 0 ? -1 : 1, weit = Math.hypot((b.x - 85) / 46, (b.y - 78) / 36) > 0.68; if (weit) zeig(x, 'ausruf', a, y - 17, 0.9); p(a - 8, y - 4, 16, 10, DUNKEL); p(a - 7, y - 3, 14, 8, g.oben); p(a - 6, y + 5 + w, 4, 3, g.haut); p(a + 3, y + 5 - w, 4, 3, g.haut); p(a + r * 6 - 6, y - 11, 12, 11, DUNKEL); p(a + r * 6 - 5, y - 10, 10, 9, g.haut); p(a + r * 6 - 5, y - 10, 10, 3, g.haar); p(a + r * 6 - 3, y - 5, 2, 2, DUNKEL); p(a + r * 6 + 2, y - 5, 2, 2, DUNKEL); }
        balken(p, 50, 6, 70, 7, s.laune / 100, s.laune < 35 ? '#d63f45' : '#6bb04a'); schrift(x, 'Stimmung', 52, 11.6, DUNKEL, 7);
        if (s.laune <= 0) { z.schluss = 'Das Lied wird leiser. Du auch.'; return false; } if (s.lauf >= zeit) { const ok = s.laune >= 40; z.schluss = ok ? 'Alle vierzehn Strophen!' : 'Ab Strophe drei war es eher Sprechgesang.'; return ok; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Monsterkontrolle: mit der Taschenlampe suchen. Lange genug angeleuchtet, wird aus dem Monster eine Socke
  monster(o, lvl, schwer) {
    const { schein, leuchten, zeit } = werte.monster(lvl, schwer), angst = 0.062 - level('kind:mut') * 0.0025, ALT = ['schuh', 'jacke', 'hut', 'eimer', 'kaktus', 'muetze', 'ball'];
    return { hinweis: 'Siehst du die Augen? Leuchte hin, bis das Monster zugibt, was es wirklich ist.', zeit, aufbau: (p, x, sag) => {
      const ORTE = [[22, 40], [70, 26], [128, 34], [150, 78], [30, 84], [84, 112], [122, 108]], neu = (n, ort) => ({ n, ort, x: ORTE[ort][0], y: ORTE[ort][1], hell: 0, lauf: zwischen(0, 2), als: ALT[n], t: 0 });
      const s = { l: [], rest: 4, angst: 0.1, lauf: 0, fund: [], x: 85, y: 70, n: 0 };
      const setz = () => { if (!s.rest) return; const frei = ORTE.map((_, i) => i).filter((i) => !s.l.some((m) => m.ort === i) && !s.fund.some((f) => f.ort === i)); s.l.push(neu(s.n++, wahl(frei))); s.rest--; }; setz(); setz();
      const tick = (dt, z) => {
        s.lauf += dt; s.angst = klemme(s.angst + angst * dt, 0, 1); if (z.unten || z.tasten.size) { s.x = z.x; s.y = z.y; } else if (z.x !== s.mx || z.y !== s.my) { s.x = z.x; s.y = z.y; } s.mx = z.x; s.my = z.y;
        for (const m of [...s.l]) { m.lauf += dt; const an = Math.hypot(m.x - s.x, m.y - s.y) < schein * 0.85; m.an = an; if (an) { m.hell += dt; m.t -= dt; if (m.t <= 0 && m.hell > leuchten * 0.35) { m.t = 1.3; const w = zwischen(0, 6.3); m.vx = Math.cos(w) * 26; m.vy = Math.sin(w) * 20; } m.x = klemme(m.x + (m.vx || 0) * dt, 14, 156); m.y = klemme(m.y + (m.vy || 0) * dt, 20, 116); } else m.hell = Math.max(0, m.hell - dt * 0.35);
          if (m.hell >= leuchten) { s.l = s.l.filter((q) => q !== m); s.fund.push(m); s.angst = Math.max(0, s.angst - 0.16); ton('gut'); vibriere(15); sag(fuelle({ schuh: 'Ein Schuh. Nur einer. DAS ist das Gruselige.', jacke: 'Eine Jacke am Haken. „Gute Nacht, Jacke.“', hut: 'Ein Hut. {kind} lacht schon wieder.', eimer: 'Ein Eimer. Warum ist hier ein Eimer?', kaktus: 'Ein Kaktus. Den streicheln wir nicht.', muetze: 'Die Mütze! Die sucht ihr seit März.', ball: 'Ein Ball. Er rollt weg. Langsam. Hm.' }[m.als])); setz(); } }
        const blick = (m) => m.lauf % 1.9 < 0.85;
        p(0, 0, B, H, '#8fb3c9'); p(0, 92, B, 40, '#b98a5c'); p(8, 52, 40, 42, '#e9d9b8'); p(8, 52, 40, 4, '#a97f48'); p(8, 78, 40, 20, '#d9788f'); p(112, 14, 46, 60, '#a86b3c'); p(114, 16, 20, 56, '#c08a55'); p(136, 16, 20, 56, '#c08a55'); p(60, 12, 30, 24, '#22405a'); zeig(x, 'mond', 75, 24, 1.4); p(70, 96, 36, 4, '#d9ae7c'); zeig(x, 'kloetze', 60, 100, 1.4);
        for (const f of s.fund) zeig(x, f.als, f.x, f.y, 1.9);
        for (const m of s.l) if (m.an) { const k = m.hell / leuchten; x.globalAlpha = 1 - k * 0.6; p(m.x - 10, m.y - 9 + Math.sin(s.lauf * 30) * k, 20, 18, '#5b4a7a'); p(m.x - 7, m.y - 13, 4, 5, '#5b4a7a'); p(m.x + 3, m.y - 13, 4, 5, '#5b4a7a'); for (let i = 0; i < 4; i++) p(m.x - 7 + i * 4, m.y + 4, 2, 3, '#fff'); x.globalAlpha = k; zeig(x, m.als, m.x, m.y, 1.9); x.globalAlpha = 1; balken(p, m.x - 10, m.y + 12, 20, 3, k, '#ffc93c'); }
        // Dunkelheit mit rundem Loch, zeilenweise
        const r = schein + Math.sin(s.lauf * 9) * 0.5; for (let y = 0; y < H; y += 2) { const d = Math.abs(y + 1 - s.y); if (d >= r) { p(0, y, B, 2, '#10162aee'); continue; } const w = Math.sqrt(r * r - d * d), a = Math.round(s.x - w), b = Math.round(s.x + w); if (a > 0) p(0, y, a, 2, '#10162aee'); if (b < B) p(b, y, B - b, 2, '#10162aee'); p(Math.max(0, a), y, Math.max(0, Math.min(B, b) - Math.max(0, a)), 2, '#ffe28a22'); }
        for (const m of s.l) if (!m.an && blick(m)) { p(m.x - 6, m.y - 4, 4, 4, '#ffe14d'); p(m.x + 2, m.y - 4, 4, 4, '#ffe14d'); p(m.x - 4, m.y - 3, 1, 2, '#10162a'); p(m.x + 4, m.y - 3, 1, 2, '#10162a'); }
        kind(x, 14, 133, 1.1); balken(p, 32, 121, 60, 6, s.angst, s.angst > 0.7 ? '#d63f45' : '#9277c9'); schrift(x, 'Gruseln', 34, 126, DUNKEL, 6); schrift(x, `noch ${s.rest + s.l.length}`, 162 - 30, 126, '#fff6dc', 8);
        if (!s.l.length) { z.schluss = '„Da ist ja gar nix.“'; return true; } if (s.angst >= 1) { z.schluss = '„Ich schlaf bei euch.“'; return false; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Lichterkette: Birnen verschieben, bis sich kein Kabel mehr kreuzt. Danach fehlt natürlich eine
  kette(o, lvl, schwer) {
    const { birnen, querkabel, zeit } = werte.kette(lvl, schwer), F = ['#e5484d', '#ffc93c', '#6bb04a', '#4f9fd8', '#9277c9'];
    return { hinweis: 'Zieh die Birnen auseinander, bis sich kein Kabel mehr kreuzt.', zeit, greifen: true, aufbau: (p, x, sag) => {
      const kreis = (i) => ({ x: 85 + Math.cos(i / birnen * 6.283) * 62, y: 68 + Math.sin(i / birnen * 6.283) * 44 }); const extra = []; for (let v = 0; v < 400 && extra.length < querkabel; v++) { const a = Math.floor(Math.random() * birnen), b = (a + 2 + Math.floor(Math.random() * (birnen - 3))) % birnen, neu = [Math.min(a, b), Math.max(a, b)], ring = Array.from({ length: birnen }, (_, i) => kreis(i)); if (neu[1] - neu[0] < 2 || (neu[0] === 0 && neu[1] === birnen - 1) || extra.some((e) => e.join() === neu.join()) || extra.filter((e) => e.some((q) => neu.includes(q))).length > 1 || kreuzungen(ring, [...extra, neu]).length) continue; extra.push(neu); }
      let l; do { const r = mische(Array.from({ length: birnen }, (_, i) => i)); l = r.map(kreis).map((q) => ({ x: q.x + zwischen(-5, 5), y: q.y + zwischen(-4, 4) })); } while (kreuzungen(l, extra).length < birnen);
      const s = { l, hand: -1, lauf: 0, rest: 9, dunkel: -1, klar: false, kreis }; s.rest = kreuzungen(l, extra).length; s.extra = extra;
      const linie = (a, b, f) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 1.5); for (let i = 0; i <= n; i++) p(Math.round(a.x + (b.x - a.x) * i / n) - 1, Math.round(a.y + (b.y - a.y) * i / n) - 1, 2, 2, f); };
      const tick = (dt, z) => {
        s.lauf += dt; const frisch = z.unten && !s.war; s.war = z.unten; const nah = s.l.map((q, i) => [Math.hypot(q.x - z.x, q.y - z.y), i]).sort((a, b) => a[0] - b[0])[0];
        if (frisch && nah[0] < 16) { if (s.klar) { if (nah[1] === s.dunkel) { z.schluss = 'Sie leuchtet! Alle! Gleichzeitig!'; return true; } ton('klick'); sag('Die leuchtet schon. Die dunkle!'); } else { s.hand = nah[1]; ton('klick'); } }
        if (s.hand >= 0) { if (z.unten) Object.assign(s.l[s.hand], { x: klemme(z.x, 8, 162), y: klemme(z.y, 12, 122) }); else { platz(s.l, s.hand); s.hand = -1; const n = kreuzungen(s.l, extra).length; if (n < s.rest) { ton('treffer'); vibriere(10); sag(n ? `Noch ${n} Kreuzung${n > 1 ? 'en' : ''}.` : ''); } else if (n > s.rest) sag('Jetzt ist es schlimmer. Wie jedes Jahr.'); s.rest = n; if (!n) { s.klar = true; s.dunkel = Math.floor(Math.random() * birnen); ton('gut'); sag('Entwirrt! Stecker rein … eine Birne ist locker. Tipp sie an!'); } } }
        const k = kreuzungen(s.l, extra), rot = new Set(k.flat()); p(0, 0, B, H, '#4a3140'); for (let i = 0; i < 9; i++) p(0, i * 16, B, 1, '#573a4b'); for (let i = 0; i < 12; i++) p((i * 41) % B, (i * 59) % H, 3, 1, '#3b7a3a');
        kabel(birnen, extra).forEach(([a, b], i) => linie(s.l[a], s.l[b], rot.has(i) ? '#e5706b' : '#4f8f4d')); s.l.forEach((q, i) => { const an = s.klar && i !== s.dunkel, f = s.klar && !an ? '#4d4655' : F[i % 5]; if (an) { x.globalAlpha = 0.25 + Math.sin(s.lauf * 5 + i) * 0.1; p(q.x - 11, q.y - 11, 22, 22, f); x.globalAlpha = 1; } p(q.x - 6, q.y - 6, 12, 12, DUNKEL); p(q.x - 5, q.y - 5, 10, 10, f); p(q.x - 3, q.y - 4, 3, 3, '#ffffffbb'); if (s.hand === i) { p(q.x - 9, q.y + 8, 18, 2, '#fff6dc'); } });
        if (z.taste) { p(z.x - 1, z.y - 6, 2, 12, '#fff'); p(z.x - 6, z.y - 1, 12, 2, '#fff'); } schrift(x, s.klar ? 'Welche ist dunkel?' : `Kreuzungen: ${k.length}`, 6, 10, '#fff6dc', 9);
      }; tick.s = s; return tick;
    } };
  },

  // ---- Der Turm: Essen auf einen kippligen Teller stapeln, dann einhändig zurück zum Tisch
  turm(o, lvl, schwer) {
    const { schwung, kippt, weg, mitte: TREFF } = werte.turm(lvl, schwer), mag = level('kind:essen'), ESSEN = ['platte', 'pommes', 'keks', 'gurke', 'kaese', 'tomaten', 'nudel', 'banane'];
    return { hinweis: 'Tippen lässt fallen. Stapel sieben Dinge, möglichst mittig! Es schwingt immer schneller.', zeit: 26 + weg, aufbau: (p, x, sag) => {
      const ZIEL = 7, s = { l: [], lauf: 0, hx: 30, hv: schwung, fall: null, art: 'pommes', neig: 0, v: 0, geht: false, weg: 0, fehler: 0, wo: 0, stoss: 2.5, kindt: 5 }, oben = () => 94 - s.l.length * 9.5, mitte = () => s.l.reduce((n, q) => n + q.dx, 0) / Math.max(1, s.l.length);
      const naechstes = () => { s.art = wahl(ESSEN.slice(1).filter((e) => e !== s.art)); }; naechstes();
      const tick = (dt, z) => {
        s.lauf += dt;
        if (!s.geht) {
          s.hx += s.hv * (1 + s.l.length * 0.07) * dt; if (s.hx > 142) s.hv = -Math.abs(s.hv); if (s.hx < 28) s.hv = Math.abs(s.hv); s.neig += (mitte() / 9 * (0.5 + s.l.length / ZIEL * 0.5) - s.neig) * Math.min(1, dt * 3);
          if ((z.tipp || z.druck) && !s.fall) { s.fall = { x: s.hx, y: 20, art: s.art }; ton('klick'); naechstes(); }
          if (s.fall) { s.fall.y += 190 * dt; if (s.fall.y >= oben()) { const dx = s.fall.x - 85; if (Math.abs(dx) < TREFF) { s.l.push({ art: s.fall.art, dx }); ton('treffer'); vibriere(8); if (Math.abs(dx) < 4) sag(wahl(['Perfekt. Wie im Katalog.', 'Sitzt. Der Koch nickt.'])); } else { s.fehler++; ton('daneben'); vibriere(40); sag(wahl(['Platsch. Weiße Tischdecke. Gewesen.', 'Das liegt jetzt beim Nachbartisch.'])); } s.fall = null; } }
          s.kindt -= dt; if (s.kindt <= 0) { s.kindt = zwischen(5, 7); if (s.l.length > 1 && Math.random() < 0.2 + mag * 0.05) { const i = s.l.reduce((m, q, k) => Math.abs(q.dx) > Math.abs(s.l[m].dx) ? k : m, 0), q = s.l[i]; q.dx *= 0.3; sag(fuelle('{kind} probiert etwas und rückt es gerade. „Schmeckt!“')); ton('gut'); } else sag(fuelle('{kind}: „Ist da GRÜNES dran?“')); }
          if (s.fehler >= 3 || Math.abs(s.neig) > 1) { z.schluss = 'Der Turm war kurz ein Bogen.'; return false; }
          if (s.l.length >= ZIEL && !s.fall) { s.geht = true; s.v = s.neig * 0.3; s.neig *= 0.6; ton('hinweis'); sag('Und jetzt zum Tisch! Links und rechts gegenhalten.'); }
        } else {
          const r = z.tasten.has('ArrowLeft') ? -1 : z.tasten.has('ArrowRight') ? 1 : z.unten && !z.tasten.size ? (z.x < B / 2 ? -1 : 1) : 0; s.hand = r; s.stoss -= dt; if (s.stoss <= 0) { s.stoss = zwischen(1.6, 2.6); s.v += wahl([-1, 1]) * zwischen(0.5, 0.8); sag(fuelle(wahl(['Ein Kind auf einem Roller. DRINNEN.', '{kind} hängt sich an dein Bein.', '„Entschuldigung, ist hier noch frei?“', 'Eine Stufe. Seit wann ist da eine Stufe?']))); }
          s.v += (s.neig * kippt + r * 2.6) * dt; s.v *= 1 - dt * 0.9; s.neig += s.v * dt; s.weg += dt; if (Math.abs(s.neig) > 1) { z.schluss = 'Sieben Gänge. Alle auf einmal. Auf dem Teppich.'; return false; } if (s.weg >= weg) { z.schluss = 'Abgestellt. Der Saal atmet aus.'; return true; }
        }
        const lauf = s.geht ? s.weg * 40 : 0; p(0, 0, B, H, '#f0e2c6'); for (let i = -1; i < 7; i++) { const a = i * 34 - lauf % 34; p(a, 26, 20, 26, '#dfcaa0'); p(a + 2, 28, 16, 22, '#bcd7e8'); } p(0, 100, B, 32, '#a8434a'); for (let i = -1; i < 9; i++) p(i * 24 - lauf % 24, 112, 10, 10, '#b9525a');
        const k = s.neig * 0.42, biegt = (h) => 85 + Math.sin(k) * h + (s.hand || 0) * 2; p(80, 104, 10, 28, G.S.ich.haut); p(76, 120, 18, 12, G.S.ich.oben); for (let i = -22; i <= 22; i += 2) p(85 + i, 101 + i * Math.sin(k) * 0.5, 2, 4, Math.abs(i) > 18 ? '#c9d4d8' : '#ffffff'); s.l.forEach((q, i) => zeig(x, q.art, biegt(8 + i * 9.5) + q.dx, 94 - i * 9.5 + q.dx * Math.sin(k) * 0.4, 1.7));
        if (!s.geht) { p(0, 7, B, 2, '#8a5a34'); p(s.hx - 1, 8, 2, 5, DUNKEL); if (!s.fall) zeig(x, s.art, s.hx, 20, 1.7); else zeig(x, s.fall.art, s.fall.x, s.fall.y, 1.7); schrift(x, `${s.l.length} von ${ZIEL}`, 42, 128, '#fff6dc', 9); leben(x, 3 - s.fehler, 3, 128, 124); } else { balken(p, 50, 8, 70, 6, s.weg / weg, '#6bb04a'); schrift(x, 'Tisch', 52, 13, DUNKEL, 6); for (const [q, t, a] of [[-1, '◀', 4], [1, '▶', 136]]) { p(a, 110, 30, 18, DUNKEL); p(a + 1, 111, 28, 16, s.hand === q ? '#ffc93c' : '#fff6dc'); schrift(x, t, a + 15, 122, DUNKEL, 9, true); } }
        kind(x, s.geht ? 52 : 26, 130, 1.1, s.geht ? 3 : 0, s.geht ? Math.floor(s.lauf * 6) % 3 : 0);
      }; tick.s = s; return tick;
    } };
  },
};
