// Minispiele, die es nur an einem Ort gibt, unterwegs: Spielplatz, Schnitzeljagd, Autofahrt, Zoo, Schwimmbad.
// Aufbau wie in chaosspiele.js.
import { B, H, zeig } from './handspiele.js';
import { schrift, balken, kind } from './chaosspiele.js';
import { gast, leben, GAESTE } from './drinnenspiele.js';
import { werte } from './wirkung.js';
import { G, level, klemme, wahl, fuelle } from './zustand.js';
import { fokusKind } from './kinder.js';
import { figur } from './figuren.js';
import { ton, vibriere } from './ton.js';
import tiere from '../daten/zootiere.js';

const DUNKEL = '#2b2634', zwischen = (a, b) => a + Math.random() * (b - a), mische = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
// Farben beim Autospiel. Die Anfangsbuchstaben stehen auf jedem Ding, damit es auch ohne Farbensehen geht
export const FARBEN = { rot: '#e5484d', blau: '#3f83c9', gelb: '#ffc93c', grün: '#58a13f', weiß: '#ffffff', lila: '#9277c9' };
export const kuerzel = (f) => f[0].toUpperCase() + (f[0] === 'g' ? f[1] : '');

export const UNTERWEGS = {
  // ---- Nur ein Auge: halten heißt reden, loslassen heißt hinschauen. Wer nur redet, hört es plumpsen
  auge(o, lvl, schwer) {
    const { kribbeln, tempo, zeit } = werte.auge(lvl, schwer), mut = level('kind:mut'), klein = !fokusKind().laeuft, BRAUCHT = 12;
    return { hinweis: 'Halten: reden. Loslassen: hinschauen. Kribbelt es im Nacken, schau schnell!', zeit, aufbau: (p, x, sag) => {
      const s = { rede: 0, gefahr: 0, v: tempo * zwischen(0.7, 1.3), lauf: 0, sieht: 0, fehler: 0, satz: 0, plumps: 0, kribbelt: false, gerettet: 0 };
      const SATZ = ['„Und dann sagt mein Chef …“', '„Nein! Das hat sie gesagt?“', '„Wir haben jetzt auch so ein Lastenrad.“', '„Schläft eures durch?“', '„Hast du schon mal wieder ein Buch …“'];
      const tick = (dt, z) => {
        s.lauf += dt; s.plumps -= dt; const redet = z.unten && s.plumps <= 0; s.kribbelt = s.gefahr > kribbeln;
        s.gefahr += s.v * dt * (redet ? 1 : 0.35);
        if (redet) { s.sieht = 0; const vor = Math.floor(s.rede / 2.4); s.rede += dt; if (Math.floor(s.rede / 2.4) > vor) sag(SATZ[s.satz++ % SATZ.length]); if (s.kribbelt && !s.war) { ton('hinweis'); vibriere(20); } s.war = s.kribbelt; }
        else if (s.plumps <= 0) { s.sieht += dt; s.rede = Math.max(0, s.rede - dt * 0.12); if (s.sieht > 0.3 && s.gefahr > 0.4) { s.gefahr = 0; s.v = tempo * zwischen(0.7, 1.35); s.gerettet++; s.war = false; ton('treffer'); sag(fuelle(klein ? wahl(['Sand, kurz vor dem Mund. Gerettet.', 'Das war ein Stein. Kein Keks.']) : wahl(['„Festhalten! Beide Hände!“', 'Ein Blick von dir, und {kind} hält sich wieder fest.', '„GUCK MAL!“ Du guckst. Gerade noch.']))); } }
        if (s.gefahr >= 1) { s.gefahr = 0; s.v = tempo * zwischen(0.7, 1.2); s.fehler++; s.plumps = 1.1; s.war = false; ton('schlecht'); vibriere(70); sag(fuelle(klein ? '{kind} kaut. Es knirscht. Du weißt, was das heißt.' : mut >= 5 ? 'Plumps. {kind} steht auf und klettert wieder hoch.' : 'Plumps. Nichts passiert. Alle gucken trotzdem.')); }
        p(0, 0, B, H, '#8fc76a'); for (let i = 0; i < 22; i++) p((i * 53) % B, (i * 31) % H, 3, 1, '#7ab356');
        // Links die Bank, rechts das Kind. Wohin du nicht schaust, das ist verschwommen
        p(2, 92, 74, 6, '#a86b3c'); p(2, 78, 74, 5, '#a86b3c'); p(8, 98, 4, 14, '#6b4226'); p(66, 98, 4, 14, '#6b4226'); x.drawImage(figur(G.S.ich, redet ? 2 : 3, 0, {}), 38, 62, 36, 48); x.drawImage(figur({ haut: '#8d5a3b', haar: '#2b2230', frisur: 'lang', oben: '#e5706b', hose: '#3b4a63' }, 3, redet ? Math.floor(s.lauf * 3) % 3 : 0, {}), 4, 62, 36, 48);
        if (redet) { p(14, 36, 44, 18, DUNKEL); p(15, 37, 42, 16, '#fff'); p(28, 53, 6, 5, '#fff'); schrift(x, ['bla', 'bla bla', 'bla!'][Math.floor(s.lauf * 2.5) % 3], 36, 48, DUNKEL, 8, true); }
        if (klein) { p(96, 82, 66, 32, '#a97f48'); p(99, 85, 60, 26, '#ecd29a'); } else { p(100, 36, 4, 78, '#8a5a34'); p(152, 36, 4, 78, '#8a5a34'); for (let i = 0; i < 6; i++) p(100, 44 + i * 12, 56, 3, '#c98e54'); p(96, 30, 64, 8, '#d63f45'); }
        const wack = s.gefahr > 0.55 ? Math.sin(s.lauf * 22) * (s.gefahr - 0.4) * 7 : 0, ky = s.plumps > 0 ? 122 : klein ? 108 : 110 - s.gefahr * 52; if (!klein && s.plumps <= 0) kind(x, 128 + wack, ky, 1.25, 1, Math.floor(s.lauf * 4) % 3); else kind(x, 128 + wack, ky, 1.25, 0); if (klein && s.gefahr > 0.3) p(128 - 2, ky - 8 - s.gefahr * 9, 5, 4, '#a97f48');
        if (redet) { for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) p(88 + i * 14, 24 + j * 12, 14, 12, ['#8fc76a', '#9fd07b', '#85bd61'][(i * 5 + j * 4 + Math.floor(s.lauf * 3)) % 3]); schrift(x, '?', 128, 78, '#ffffff', 22, true); if (s.kribbelt) { zeig(x, 'ausruf', 74, 56 + Math.sin(s.lauf * 30), 1.8); for (let i = 0; i < 3; i++) p(64 + i * 6, 66 - i * 3 + Math.sin(s.lauf * 25 + i) * 2, 4, 2, '#ffc93c'); } } else if (s.gefahr > 0.4 && s.plumps <= 0) zeig(x, 'ausruf', 150, Math.max(20, ky - 34), 1.5);
        p(0, 0, B, 14, DUNKEL); balken(p, 50, 4, 74, 6, s.rede / BRAUCHT, '#ffc93c'); schrift(x, 'Gespräch', 5, 10, '#fff6dc', 8); leben(x, 2 - s.fehler, 2, 140, 7);
        if (s.fehler >= 2) { z.schluss = 'Ihr redet nächstes Mal weiter. Im Sommer.'; return false; } if (s.rede >= BRAUCHT) { z.schluss = 'Ein ganzes Gespräch! Mit Ende!'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Alle hinter mir her: Kinder einsammeln, die Schlange wird länger und darf sich nicht selbst rammen
  schlange(o, lvl, schwer) {
    const { greift, tempo, zeit } = werte.schlange(lvl, schwer), mut = level('kind:mut'), SOLL = 7;
    return { hinweis: 'Lauf voran und sammel alle ein. Aber nicht durch die eigene Reihe!', zeit, aufbau: (p, x, sag) => {
      const s = { x: 30, y: 70, w: 0, spur: [], n: 0, da: null, fehler: 0, lauf: 0, heil: 0, weg: [] }, ABST = 12;
      const leg = () => { let a, b, v = 0; do { a = zwischen(16, 154); b = zwischen(28, 116); } while (v++ < 40 && (Math.hypot(a - s.x, b - s.y) < 45 || reihe().some((q) => Math.hypot(a - q.x, b - q.y) < 20) || Math.hypot(a - 85, b - 72) < 26)); s.da = { x: a, y: b, wer: s.n, t: 0 }; }, reihe = () => Array.from({ length: s.n }, (_, i) => s.spur[Math.max(0, s.spur.length - 1 - Math.round((i + 1) * ABST))] || { x: s.x, y: s.y }); s.reihe = reihe; leg();
      const tick = (dt, z) => {
        s.lauf += dt; s.heil -= dt; const t = { x: (z.tasten.has('ArrowRight') ? 1 : 0) - (z.tasten.has('ArrowLeft') ? 1 : 0), y: (z.tasten.has('ArrowDown') ? 1 : 0) - (z.tasten.has('ArrowUp') ? 1 : 0) }, will = t.x || t.y ? Math.atan2(t.y, t.x) : z.unten && !z.tasten.size && Math.hypot(z.x - s.x, z.y - s.y) > 5 ? Math.atan2(z.y - s.y, z.x - s.x) : null;
        if (will !== null) { let d = will - s.w; while (d > Math.PI) d -= 6.2832; while (d < -Math.PI) d += 6.2832; s.w += klemme(d, -5.2 * dt, 5.2 * dt); }
        const v = tempo * (1 + s.n * 0.035); s.x += Math.cos(s.w) * v * dt; s.y += Math.sin(s.w) * v * dt; s.x = klemme(s.x, 8, 162); s.y = klemme(s.y, 24, 124);
        const dx = (s.x - 85) / 20, dy = (s.y - 72) / 12, d = Math.hypot(dx, dy); if (d < 1) { s.x = 85 + dx / (d || 1) * 20; s.y = 72 + dy / (d || 1) * 12; s.w += dt * 4; if (s.heil <= 0 && Math.random() < dt) sag('Der Ententeich. Außen rum!'); }
        // Die Spur hat einen Punkt pro Pixel Weg, damit die Abstände gleich bleiben
        const vor = s.spur.at(-1); if (!vor) s.spur.push({ x: s.x, y: s.y }); else { const l = Math.hypot(s.x - vor.x, s.y - vor.y); for (let i = 1; i <= Math.floor(l); i++) s.spur.push({ x: vor.x + (s.x - vor.x) * i / l, y: vor.y + (s.y - vor.y) * i / l }); } if (s.spur.length > 140) s.spur.splice(0, s.spur.length - 140);
        s.da.t += dt; if (Math.hypot(s.da.x - s.x, s.da.y - s.y) < greift + 7) { s.n++; ton('treffer'); vibriere(10); sag(s.n === 1 ? fuelle('{kind} ist dabei. Immerhin eins.') : wahl([`${GAESTE[(s.da.wer + 6) % 7].name} hängt sich an.`, 'Und noch eins. Fast eine Polonaise.', '„Ich will NICHT hinter Leopold!“'])); if (s.n < SOLL) leg(); }
        const l = reihe(), i = s.heil > 0 ? -1 : l.findIndex((q, k) => k >= 2 && Math.hypot(q.x - s.x, q.y - s.y) < 7); if (i >= 0) { s.fehler++; s.heil = 1.3; s.weg = l.slice(i).map((q, k) => ({ ...q, wer: i + k, t: 0.9 })); s.n = i; ton('daneben'); vibriere(60); sag('Zusammenstoß! Alle hinten laufen zu den Ameisen.'); leg(); } for (const q of s.weg) q.t -= dt; s.weg = s.weg.filter((q) => q.t > 0);
        p(0, 0, B, H, '#8fc76a'); for (let k = 0; k < 30; k++) p((k * 47) % B, 16 + (k * 29) % 114, 3, 1, '#7ab356'); for (let k = -12; k <= 12; k += 2) { const w = Math.round(20 * Math.sqrt(1 - (k / 13) ** 2)); p(85 - w, 72 + k, w * 2, 2, '#4f9fd8'); } zeig(x, 'ente', 85 + Math.sin(s.lauf) * 7, 71, 1.2); for (const [a, b] of [[10, 22], [160, 30], [14, 122], [156, 120]]) { p(a - 8, b - 6, 16, 11, '#3b7a3a'); p(a - 6, b - 8, 10, 4, '#58a13f'); }
        const male = (wer, a, b, sch) => wer === 0 ? kind(x, a, b + 6, 0.85, 0, sch) : gast(x, wer - 1, a, b + 6, 0.8, 0, sch); const alle = [...l.map((q, k) => ({ ...q, f: () => male(k, q.x, q.y, Math.floor(s.lauf * 8 + k) % 3) })), ...s.weg.map((q) => ({ ...q, f: () => male(q.wer, q.x + (0.9 - q.t) * (q.wer % 2 ? 50 : -50), q.y, Math.floor(s.lauf * 12) % 3) })), { y: s.y, f: () => { if (!(s.heil > 0 && s.lauf % 0.16 < 0.07)) x.drawImage(figur(G.S.ich, Math.abs(Math.cos(s.w)) > 0.7 ? (Math.cos(s.w) > 0 ? 3 : 2) : Math.sin(s.w) > 0 ? 0 : 1, Math.floor(s.lauf * 7) % 3, {}), Math.round(s.x - 12), Math.round(s.y - 24), 24, 32); } }]; if (s.n < SOLL) alle.push({ y: s.da.y, f: () => { p(s.da.x - 7, s.da.y + 5, 14, 2, '#ffc93c'); male(s.n, s.da.x, s.da.y - Math.abs(Math.sin(s.lauf * 6)) * 3, 0); } }); for (const q of alle.sort((a, b) => a.y - b.y)) q.f();
        p(0, 0, B, 14, DUNKEL); schrift(x, `Kinder ${s.n} von ${SOLL}`, 6, 10.5, '#fff6dc', 9); leben(x, 3 - s.fehler, 3, 128, 7);
        if (s.fehler >= 3) { z.schluss = 'Sieben Kinder, acht Richtungen.'; return false; } if (s.n >= SOLL) { z.schluss = 'Alle da. Du zählst noch mal. Alle da!'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Ich sehe was, was du nicht siehst: das Richtige antippen, bevor es vorbei ist. Manchmal ändert das Kind seine Meinung
  sehen(o, lvl, schwer) {
    const { tempo, zeit } = werte.sehen(lvl, schwer), geduld = level('kind:geduld'), SOLL = 8;
    return { hinweis: 'Tipp an, was {kind} meint, bevor es vorbei ist!', zeit, aufbau: (p, x, sag) => {
      const NAMEN = Object.keys(FARBEN), BAHN = [40, 66, 94], s = { l: [], farbe: wahl(NAMEN), n: 0, fehler: 0, neu: 0, lauf: 0, sucht: 0, wo: null, letzte: [] }, spruch = () => sag(fuelle(wahl(['„Ich sehe was, was du nicht siehst, und das ist FARBE!“', '„Und das ist … FARBE!“', '{kind} kneift ein Auge zu. „FARBE!“'])).replace('FARBE', s.farbe)); spruch(); s.bald = 0;
      const frag = () => { s.farbe = wahl(NAMEN.filter((f) => f !== s.farbe)); s.sucht = 0; s.bald = 1; };
      const tippe = (q) => { if (!q || q.weg) return; q.weg = 0.4; if (q.farbe === s.farbe) { s.n++; q.gut = true; ton('treffer'); vibriere(10); frag(); spruch(); } else { s.fehler++; ton('daneben'); vibriere(40); sag(`„Neeein! Das ist ${q.farbe}! Ich mein was in ${s.farbe}!“`); } };
      const tick = (dt, z) => {
        s.lauf += dt; s.sucht += dt; s.neu -= dt; if (s.neu <= 0) { s.neu = zwischen(0.55, 0.85) * 46 / tempo; const bahn = [0, 1, 2].filter((i) => !s.l.some((q) => q.bahn === i && q.x > 142)); if (bahn.length) { const muss = !s.l.some((q) => !q.weg && q.farbe === s.farbe && q.x > 60) && Math.random() < 0.55; const b = wahl(bahn); s.l.push({ bahn: b, x: 186, art: wahl([['ballon', 'haus'], ['haus', 'baum', 'laster'], ['auto', 'laster', 'auto']][b]), farbe: muss ? s.farbe : wahl(NAMEN) }); } }
        for (const q of s.l) { q.x -= tempo * [0.85, 1, 1.15][q.bahn] * dt; if (q.weg) q.weg -= dt; } s.l = s.l.filter((q) => q.x > -20 && !(q.weg <= 0));
        if (s.sucht > 7 + geduld * 0.4) { const alt = s.farbe; frag(); ton('hinweis'); sag(fuelle(`„Nee. Nicht ${alt}. Doch was in ${s.farbe.toUpperCase().replace('ß', 'ẞ')}!“`)); }
        if (z.tipp) { const q = s.l.filter((r) => !r.weg).map((r) => [Math.hypot(r.x - z.tipp.x, BAHN[r.bahn] - 4 - z.tipp.y), r]).sort((a, b) => a[0] - b[0])[0]; if (q && q[0] < 19) tippe(q[1]); }
        const l = s.l.filter((q) => !q.weg && q.x < 166).sort((a, b) => a.x - b.x || a.bahn - b.bahn); if (s.wo && !l.includes(s.wo)) s.wo = null; if (z.druck === 'Space') tippe(s.wo); else if (z.druck && l.length) s.wo = l[(Math.max(0, l.indexOf(s.wo)) + (s.wo ? (['ArrowLeft', 'ArrowUp'].includes(z.druck) ? -1 : 1) : 0) + l.length) % l.length];
        p(0, 0, B, H, '#bfe0f2'); p(0, 48, B, 30, '#9fd07b'); for (let i = -1; i < 5; i++) { const a = i * 48 - (s.lauf * tempo * 0.4) % 48; p(a + 8, 40, 30, 8, '#8fc76a'); p(a + 14, 35, 18, 5, '#8fc76a'); } p(0, 76, B, 30, '#7d878c'); for (let i = -1; i < 7; i++) p(i * 30 - (s.lauf * tempo * 1.15) % 30, 78, 16, 2, '#dfe6e8');
        for (const q of s.l) { const a = Math.round(q.x), b = BAHN[q.bahn], f = FARBEN[q.farbe]; if (q === s.wo) p(a - 17, b - 20, 34, 34, '#ffffff88'); if (q.weg && q.gut) p(a - 18, b - 20, 36, 34, '#9be07f'); let bx = a, by = b;
          if (q.art === 'haus') { p(a - 12, b - 6, 24, 16, DUNKEL); p(a - 11, b - 5, 22, 14, f); p(a - 14, b - 11, 28, 6, '#6b4226'); p(a - 9, b - 15, 18, 5, '#6b4226'); p(a - 8, b + 2, 5, 7, '#6b4226'); bx = a + 4; by = b + 6; } else if (q.art === 'baum') { p(a - 2, b, 5, 11, '#6b4226'); p(a - 10, b - 16, 21, 18, DUNKEL); p(a - 9, b - 15, 19, 16, f); by = b - 4; } else if (q.art === 'ballon') { p(a - 9, b - 22, 19, 20, DUNKEL); p(a - 8, b - 21, 17, 18, f); p(a - 4, b + 1, 9, 6, '#a86b3c'); p(a - 4, b - 2, 1, 4, DUNKEL); p(a + 4, b - 2, 1, 4, DUNKEL); by = b - 9; } else { const w = q.art === 'laster' ? 16 : 12, h = q.art === 'laster' ? 15 : 8; p(a - w - 1, b - h + 5, w * 2 + 2, h + 2, DUNKEL); p(a - w, b - h + 6, w * 2, h, f); if (q.art === 'auto') { p(a - 7, b - 8, 14, 7, DUNKEL); p(a - 6, b - 7, 12, 5, '#cfe3e6'); } else p(a - w, b - h + 6, 7, 6, '#cfe3e6'); p(a - w + 3, b + 5, 6, 6, DUNKEL); p(a + w - 9, b + 5, 6, 6, DUNKEL); by = b + 5; }
          schrift(x, kuerzel(q.farbe), bx, by, ['weiß', 'gelb'].includes(q.farbe) ? '#2b2634' : '#ffffff', 7, true); if (q.weg && !q.gut) schrift(x, 'nein', a, b, '#ffffff', 9, true); }
        // Fensterrahmen und Kindersitz
        p(0, 0, B, 15, '#2f3c4a'); p(0, 106, B, 26, '#2f3c4a'); p(0, 104, B, 3, '#1f2833'); p(0, 0, 5, H, '#2f3c4a'); p(165, 0, 5, H, '#2f3c4a'); kind(x, 22, 138, 1.3, 1); p(44, 111, 82, 17, DUNKEL); p(45, 112, 80, 15, '#fff6dc'); p(49, 115, 9, 9, DUNKEL); p(50, 116, 7, 7, FARBEN[s.farbe]); schrift(x, `${s.farbe} (${kuerzel(s.farbe)})`, 62, 123, DUNKEL, 10); schrift(x, `${s.n} von ${SOLL}`, 8, 11, '#fff6dc', 9); leben(x, 3 - s.fehler, 3, 128, 8);
        if (s.fehler >= 3) { z.schluss = '„Du kannst das Spiel nicht.“'; return false; } if (s.n >= SOLL) { z.schluss = '„Jetzt du!“'; return true; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Das ist ein … äh: halb verdecktes Schild, schnelle und glaubwürdige Antwort
  zootier(o, lvl, schwer) {
    const { koepfe, zeit, fragen } = werte.zootier(lvl, schwer);
    return { hinweis: '„Was ist DAS?“ Lies, was vom Schild zu sehen ist, und antworte mit fester Stimme.', zeit: (zeit + 1.5) * fragen + 2, aufbau: (p, x, sag) => {
      const KNOPF = [66, 88, 110], s = { l: mische(tiere).slice(0, fragen), i: 0, rest: zeit, fehler: 0, lauf: 0, zeigt: 0, wo: 0, gab: -1 };
      const stelle = () => { const q = s.l[s.i]; s.antworten = mische([q.name, ...q.falsch]); s.richtig = s.antworten.indexOf(q.name); s.rest = zeit; s.gab = -1; s.koepfe = Array.from({ length: koepfe }, (_, i) => ({ wer: Math.floor(Math.random() * 7), x: 34 + (i + zwischen(0.2, 0.8)) * 102 / koepfe, w: zwischen(0, 6), v: zwischen(0.7, 1.2) })); }; stelle();
      const antworte = (i) => { if (s.zeigt > 0) return; s.gab = i; s.zeigt = 1.5; const q = s.l[s.i]; if (i === s.richtig) { ton('treffer'); vibriere(10); sag(`„${q.satz}“`); } else { s.fehler++; ton('daneben'); vibriere(50); sag(i < 0 ? '„Äh“, sagst du. Das merkt man sich.' : `Leopold dreht sich um. „Das ist ${q.name === 'Meerkatze' ? 'eine' : 'ein'} ${q.name}.“`); } };
      const tick = (dt, z) => {
        s.lauf += dt; if (s.zeigt > 0) { s.zeigt -= dt; if (s.zeigt <= 0) { if (s.fehler >= 2) { z.schluss = '„Ich frag Leopold.“'; return false; } if (++s.i >= fragen) { z.schluss = '„Du weißt ALLES.“'; return true; } stelle(); } } else if ((s.rest -= dt) <= 0) antworte(-1);
        if (z.tipp) { const i = KNOPF.findIndex((y) => z.tipp.y >= y - 1 && z.tipp.y < y + 20); if (i >= 0) antworte(i); } if (z.druck === 'Space') antworte(s.wo); else if (z.druck) { s.taste = true; s.wo = (s.wo + (['ArrowUp', 'ArrowLeft'].includes(z.druck) ? 2 : 1)) % 3; }
        const q = s.l[Math.min(s.i, fragen - 1)]; p(0, 0, B, H, '#9fd07b'); p(0, 0, B, 20, '#bfe0f2'); for (let i = 0; i < 15; i++) p(i * 12, 8, 2, 20, '#8a5a34'); p(0, 13, B, 2, '#8a5a34'); p(24, 18, 122, 26, DUNKEL); p(25, 19, 120, 24, '#fff6dc'); p(44, 44, 5, 20, '#8a5a34'); p(121, 44, 5, 20, '#8a5a34'); schrift(x, q.name, 85, 35, DUNKEL, 13, true);
        for (const k of s.koepfe) { const a = s.zeigt > 0 ? -60 : k.x + Math.sin(s.lauf * k.v + k.w) * 10; if (a < 0) continue; gast(x, k.wer, a, 57, 1.6, 1); }
        for (let i = 0; i < 3; i++) { const y = KNOPF[i], f = s.zeigt > 0 ? (i === s.richtig ? '#9be07f' : i === s.gab ? '#f0a6a0' : '#fff6dc') : s.taste && s.wo === i ? '#ffe7a0' : '#ffffff'; p(30, y, 136, 19, DUNKEL); p(31, y + 1, 134, 17, f); schrift(x, s.antworten[i], 98, y + 13, DUNKEL, 10, true); } kind(x, 15, 130, 1.2, 0); schrift(x, '?', 15, 88, '#ffffff', 14, true);
        p(0, 0, B, 7, DUNKEL); p(1, 1, 168 * klemme(s.rest / zeit, 0, 1), 5, s.rest < 2 ? '#d63f45' : '#ffc93c'); for (let i = 0; i < fragen; i++) p(4 + i * 7, 48, 5, 5, i < s.i || (i === s.i && s.zeigt > 0) ? '#58a13f' : '#ffffff88'); leben(x, 2 - s.fehler, 2, 148, 52);
      }; tick.s = s; return tick;
    } };
  },

  // ---- Ringe tauchen: runter, Ringe holen, rechtzeitig Luft schnappen. Fremde Beine sind im Weg
  tauchen(o, lvl, schwer) {
    const { luft, zeit } = werte.tauchen(lvl, schwer), mut = level('kind:mut'), RINGE = 5;
    return { hinweis: 'Zieh dich zu den Ringen. Und wieder hoch, bevor die Luft weg ist!', zeit, aufbau: (p, x, sag) => {
      const OBEN = 30, s = { x: 85, y: OBEN, luft: 1, fehler: 0, lauf: 0, n: 0, heil: 0, not: 0, kind: 9, kx: 150, ringe: mische([22, 48, 74, 100, 126, 150]).slice(0, RINGE).map((a, i) => ({ x: a, y: zwischen(112, 121), f: ['#e5484d', '#ffc93c', '#6bb04a', '#9277c9', '#f58b3c'][i] })), beine: [0, 1, 2].map((i) => ({ x: 30 + i * 52, v: wahl([-1, 1]) * zwischen(9, 16), f: ['#e5706b', '#3b7a3a', '#9277c9'][i], h: ['#f2c49b', '#8d5a3b', '#f6d5b5'][i], tief: zwischen(40, 52) })), blasen: [] };
      const tick = (dt, z) => {
        s.lauf += dt; s.heil -= dt; const v = 62 * dt;
        if (s.not > 0) { s.not -= dt; s.y = Math.max(OBEN, s.y - 120 * dt); } else if (z.unten) { const dx = z.x - s.x, dy = z.y - s.y, d = Math.hypot(dx, dy); if (d > 2) { const w = Math.min(v, d); s.x += dx / d * w; s.y += dy / d * w; s.r = dx < 0 ? 2 : 3; } } else s.y = Math.max(OBEN, s.y - 16 * dt);
        s.x = klemme(s.x, 8, 162); s.y = klemme(s.y, OBEN, 120);
        for (const b of s.beine) { b.x += b.v * dt; if (b.x < 16 || b.x > 154) { b.v = -b.v; b.x = klemme(b.x, 16, 154); } if (s.heil <= 0 && s.not <= 0 && s.y > OBEN + 7 && s.y < 24 + b.tief && Math.abs(b.x - s.x) < 11) { s.heil = 1.1; s.luft -= 0.28; s.y = Math.min(118, s.y + 9); ton('daneben'); vibriere(40); sag(wahl(['Ein fremdes Knie. „Entschuldigung!“, blubberst du.', 'Ein Fuß. Im Gesicht. Er war auch überrascht.', 'Das war nicht dein Bein.'])); } }
        if (s.y <= OBEN + 3) { s.luft = Math.min(1, s.luft + dt * 1.5); } else if (s.not <= 0) { s.luft -= dt / luft; if (Math.random() < dt * 5) s.blasen.push({ x: s.x, y: s.y - 6 }); }
        if (s.luft <= 0 && s.not <= 0) { s.not = 1.2; s.luft = 0.05; s.fehler++; ton('schlecht'); vibriere(70); sag('Wasser in der Nase. Und im Ohr. Und im Stolz.'); } for (const b of s.blasen) b.y -= 30 * dt; s.blasen = s.blasen.filter((b) => b.y > 27);
        const hol = (r) => { s.ringe = s.ringe.filter((q) => q !== r); s.n++; ton('treffer'); vibriere(12); }; if (s.not <= 0) for (const r of s.ringe) if (Math.hypot(r.x - s.x, r.y - s.y) < 11) { hol(r); sag(s.ringe.length ? wahl(['Ein Ring! Noch da. Alles noch da.', '{kind} jubelt. Unter Wasser hört man nichts. Herrlich.', 'Und noch einer.']).replace('{kind}', fokusKind().name) : 'Alle Ringe! Jetzt hoch!'); }
        s.kind -= dt; if (s.kind <= 0) { s.kind = 12; if (s.ringe.length > 2 && Math.random() < 0.15 + mut * 0.07) { hol(s.ringe[0]); sag(fuelle('{kind} taucht neben dir auf. Mit einem Ring. ALLEIN!')); } else sag(fuelle('{kind} hält das Gesicht ins Wasser. Fast.')); }
        p(0, 0, B, H, '#dfeef2'); p(0, 26, B, H, '#4fa9d0'); p(0, 70, B, H, '#3f93bd'); for (let i = 0; i < 11; i++) p(i * 16, 26, 1, H, '#ffffff18'); for (let i = 0; i < 7; i++) p(0, 26 + i * 16, B, 1, '#ffffff18'); p(0, 125, B, 7, '#2f6f8f'); for (let i = 0; i < 9; i++) p((i * 20 + Math.sin(s.lauf * 1.5 + i) * 4), 25 + Math.sin(s.lauf * 2 + i) * 1, 12, 2, '#ffffff');
        for (const r of s.ringe) { p(r.x - 6, r.y - 5, 12, 11, DUNKEL); p(r.x - 5, r.y - 4, 10, 9, r.f); p(r.x - 2, r.y - 2, 4, 5, '#3f93bd'); } for (const b of s.beine) { const w = Math.sin(s.lauf * 5 + b.x * 0.05) * 5; p(b.x - 8, 20, 16, 16, b.f); for (const k of [-1, 1]) { p(b.x + k * 4 - 3, 36, 6, b.tief - 18, b.h); p(b.x + k * 4 - 3 + w * k * 0.4, 24 + b.tief - 6, 8, 5, b.h); } }
        for (const b of s.blasen) p(b.x, b.y, 2, 2, '#ffffffcc'); kind(x, 156, 34, 0.9, 2); if (!(s.heil > 0 && s.lauf % 0.16 < 0.07)) { const r = s.r || 3, k = r === 3 ? 1 : -1, t = Math.sin(s.lauf * 12) * 2, a = Math.round(s.x), b = Math.round(s.y); if (s.y <= OBEN + 3) x.drawImage(figur(G.S.ich, 0, 0, {}), a - 12, b - 16, 24, 32); else { p(a - k * 9 - 5, b - 1 + t, 10, 3, G.S.ich.haut); p(a - k * 9 - 5, b + 3 - t, 10, 3, G.S.ich.haut); p(a - 7, b - 3, 14, 9, DUNKEL); p(a - 6, b - 2, 12, 7, G.S.ich.oben); p(a + k * 9 - 5, b - 6, 11, 11, DUNKEL); p(a + k * 9 - 4, b - 5, 9, 9, G.S.ich.haut); p(a + k * 9 - 4, b - 5, 9, 3, G.S.ich.haar); p(a + k * 11 - 2, b - 1, 4, 3, '#ffffff'); p(a + k * 15 - 3, b + 3, 7, 3, G.S.ich.haut); } }
        balken(p, 40, 5, 60, 7, s.luft, s.luft < 0.35 ? '#d63f45' : '#bfe8ff'); schrift(x, 'Luft', 18, 11.5, DUNKEL, 8); schrift(x, `${s.n}/${RINGE}`, 106, 11.5, DUNKEL, 8); leben(x, 2 - s.fehler, 2, 134, 9);
        if (s.fehler >= 2) { z.schluss = 'Der Bademeister reicht dir ein Handtuch. Schweigend.'; return false; } if (!s.ringe.length && s.y <= OBEN + 3) { z.schluss = 'Aufgetaucht. Mit allen Ringen!'; return true; }
      }; tick.s = s; return tick;
    } };
  },
};
