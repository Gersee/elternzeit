// Minispiele, die es nur an besonderen Orten gibt: „Burg gegen Meer“ (Strand), „Schneeballschlacht“ (Schneetag), „Rodelpartie“ (Rodelhügel).
// Aufbau wie in chaosspiele.js.
import { B, H, zeig } from './handspiele.js';
import { schrift, balken, kind } from './chaosspiele.js';
import { werte } from './wirkung.js';
import { G, level, klemme, wahl, fuelle } from './zustand.js';
import { figur } from './figuren.js';
import { ton, vibriere } from './ton.js';

const DUNKEL = '#2b2634', zwischen = (a, b) => a + Math.random() * (b - a);
// Laune bei der Schneeballschlacht, pro Sekunde. vorn = Punkte, die das Kind voraus ist. Am schönsten ist: knapp verlieren
export const launeProSekunde = (vorn) => vorn < -1 ? -11 : vorn < 0 ? -4 : vorn <= 2 ? 3 : vorn <= 3 ? -1 : -7;
// Was eine Welle mitnimmt, in Sandschichten. graben 0-1, halt = Anteil, den die Türme aushalten
export const WELLEN = [3.2, 5.6, 8.4], BRAUCHT = 4;
export const schaden = (welle, graben, halt) => WELLEN[welle] * (1 - 0.66 * graben) * (1 - halt);

export const DRAUSSEN = {
  // ---- Burg gegen Meer: Eimer auf die Türme ziehen, Graben ausheben, drei Wellen überstehen
  burg(o, lvl, schwer) {
    const { halt, pause } = werte.burg(lvl, schwer), selbst = level('kind:selbst');
    return { hinweis: 'Zieh Eimer auf die Türme und reib am Graben hin und her. Dann kommt die Welle!', zeit: pause * 3 + 8, greifen: true, aufbau: (p, x, sag) => {
      const ORTE = [42, 85, 128], GRABEN = [38, 52], EIMER = [26, 119];
      const s = { turm: [0, 0, 0], deko: [0, 0, 0], graben: 0, welle: 0, t: pause, kommt: 0, eimer: 0, hand: false, vx: null, lauf: 0, kind: 4, kx: 145, weg: 0 }, summe = () => s.turm.reduce((a, b) => a + b, 0);
      const tick = (dt, z) => {
        s.lauf += dt; s.eimer -= dt;
        if (!s.kommt) { s.t -= dt; if (s.t <= 0) { s.kommt = 1.6; s.nass = false; s.hand = false; ton('hinweis'); sag(s.welle === 2 ? 'Die große!' : 'Welle!'); } }
        else { s.kommt -= dt; if (s.kommt < 0.8 && !s.nass) { s.nass = true; let weg = Math.round(schaden(s.welle, s.graben, halt + Math.min(0.15, s.deko.reduce((a, b) => a + b, 0) * 0.04))); const vorher = summe(); while (weg-- > 0 && summe() > 0) { const i = s.turm.indexOf(Math.max(...s.turm)); s.turm[i]--; } s.weg = vorher - summe(); s.graben *= 0.2; ton(s.weg > 2 ? 'schlecht' : 'treffer'); vibriere(40); sag(s.weg ? `${s.weg} Eimer Sand hat das Meer.` : 'Hält!'); }
          if (s.kommt <= 0) { s.kommt = 0; s.welle++; s.t = pause; if (s.welle >= 3) { const ok = summe() >= BRAUCHT; z.schluss = ok ? 'Die Burg steht!' : 'Ein schöner flacher Strand.'; return ok; } } }
        // Hände: greifen und buddeln
        const frisch = z.unten && !s.war; s.war = z.unten;
        if (!s.kommt) {
          if (frisch && !s.hand && s.eimer <= 0 && Math.hypot(z.x - EIMER[0], z.y - EIMER[1]) < 22) s.hand = true;
          if (z.unten && !s.hand && z.y > GRABEN[0] - 9 && z.y < GRABEN[1] + 9) { if (s.vx !== null) s.graben = Math.min(1, s.graben + Math.min(26, Math.abs(z.x - s.vx)) / 430); s.vx = z.x; } else s.vx = null;
          if (!z.unten && s.hand) { s.hand = false; const i = ORTE.findIndex((a) => Math.abs(a - z.x) < 21); if (i >= 0 && z.y > 52 && z.y < 108) { if (s.turm[i] < 3) { s.turm[i]++; s.eimer = 0.7; ton('treffer'); vibriere(10); } else sag('Höher geht nicht. Sonst meldet sich das Bauamt.'); } }
          s.kind -= dt; if (s.kind <= 0) { s.kind = zwischen(4.5, 6.5); const i = Math.floor(Math.random() * 3); s.kx = ORTE[i] + 16; if (s.turm[i] && Math.random() < 0.45 + selbst * 0.05) { s.deko[i]++; sag(fuelle('{kind} drückt eine Muschel rein. Statisch wertvoll.')); } else if (s.turm[i] > 1) { s.turm[i]--; sag(fuelle('{kind} setzt sich auf den Turm. „Ich bin die Fahne!“')); ton('daneben'); } else sag(fuelle('{kind} gräbt auch. Woanders. In die falsche Richtung.')); }
        }
        // Malen: oben das Meer, darunter der Graben, dann die Burg
        const flut = s.kommt ? Math.sin((1.6 - s.kommt) / 1.6 * Math.PI) : 0, rand = 22 + Math.sin(s.lauf * 1.6) * 2 + flut * (26 + s.welle * 14) * (1 - s.graben * 0.35);
        p(0, 0, B, H, '#ecd29a'); for (let i = 0; i < 30; i++) p((i * 61) % B, 30 + (i * 37) % 100, 2, 1, '#d9bb7c');
        p(14, GRABEN[0], 142, 14, '#d9bb7c'); p(14, GRABEN[0], 142, Math.round(3 + 11 * s.graben), '#a97f48'); if (s.graben > 0.3) p(18, GRABEN[0] + 5, 134, Math.round(6 * s.graben), '#7e5a30');
        ORTE.forEach((a, i) => { p(a - 15, 99, 30, 3, '#cba966'); for (let n = 0; n < s.turm[i]; n++) { const br = 26 - n * 5, y = 99 - (n + 1) * 12; p(a - br / 2 - 1, y - 1, br + 2, 14, '#8f6c36'); p(a - br / 2, y, br, 12, n % 2 ? '#e3c180' : '#d8b26a'); } if (s.turm[i]) { const y = 99 - s.turm[i] * 12; for (const q of [-7, 0, 7]) p(a + q - 2, y - 4, 4, 4, '#d8b26a'); if (s.turm[i] === 3) { p(a, y - 15, 1, 11, '#6b4226'); p(a + 1, y - 15, 7, 5, '#e5484d'); } for (let n = 0; n < Math.min(3, s.deko[i]); n++) zeig(x, 'muschel', a - 7 + n * 7, 93, 0.8); } else if (s.hand) { p(a - 13, 88, 26, 1, '#8f6c36'); p(a - 1, 76, 2, 12, '#8f6c36'); } });
        kind(x, Math.min(150, s.kx), 112, 1, 0, Math.floor(s.lauf * 3) % 3); p(0, 0, B, rand, '#4f9fd8'); p(0, rand, B, 3, '#ffffff'); for (let i = 0; i < 5; i++) p((i * 37 + s.lauf * 9) % B, rand - 9 - (i % 3) * 5, 12, 1, '#9fd0ee');
        if (!s.hand) { x.globalAlpha = s.eimer > 0 ? 0.35 : 1; zeig(x, 'eimer', ...EIMER, 2.2); x.globalAlpha = 1; } else zeig(x, 'eimer', z.x, z.y - 4, 2.2); if (z.taste && !s.hand) { p(z.x - 1, z.y - 5, 2, 10, DUNKEL); p(z.x - 5, z.y - 1, 10, 2, DUNKEL); }
        balken(p, 66, 118, 96, 7, summe() / 9, summe() >= BRAUCHT ? '#6bb04a' : '#d63f45'); p(66 + 96 * BRAUCHT / 9, 116, 1, 11, DUNKEL); schrift(x, 'Burg', 68, 123.5, DUNKEL, 7); schrift(x, s.kommt ? '' : `Welle ${s.welle + 1} in ${Math.ceil(s.t)}`, 6, 11, '#ffffff', 9);
      }; tick.s = s; return tick;
    } };
  },

  // ---- Schneeballschlacht: ziehen, loslassen, ducken. Gewinnen soll am Ende knapp das Kind
  schneeball(o, lvl, schwer) {
    const { warnung, zeit } = werte.schneeball(lvl, schwer);
    return { hinweis: 'Ball nach hinten ziehen und loslassen. Duck dich! Und lass {kind} knapp gewinnen.', zeit: zeit + 1, greifen: true, aufbau: (p, x, sag) => {
      const s = { du: 0, kind: 0, laune: 55, lauf: 0, kx: 85, kv: 26, wurf: 2.4, aus: 0, kommt: 0, zieht: null, ziel: 85, ball: null, lade: 0, duck: 0, treffer: 0, kTreffer: 0 }, KNOPF = [126, 110];
      const ducke = () => { if (s.duck <= 0) { s.duck = 0.75; s.zieht = null; ton('klick'); } }, wirf = () => { if (s.lade > 0 || s.duck > 0 || s.ball) return; s.ball = { x: klemme(s.ziel, 0, B), t: 0 }; s.lade = 0.9; ton('klick'); };
      const tick = (dt, z) => {
        s.lauf += dt; s.lade -= dt; s.duck -= dt; s.treffer -= dt; s.kTreffer -= dt;
        s.kx += s.kv * dt; if (s.kx > 138) s.kv = -Math.abs(s.kv); if (s.kx < 32) s.kv = Math.abs(s.kv); if (Math.random() < dt * 0.45) s.kv = -s.kv;
        // Eingabe
        if (z.tasten.has('ArrowLeft')) s.ziel = klemme(s.ziel - 90 * dt, 8, 162); if (z.tasten.has('ArrowRight')) s.ziel = klemme(s.ziel + 90 * dt, 8, 162); if (z.druck === 'ArrowDown') ducke(); if (z.druck === 'Space') wirf();
        if (z.tipp) { if (z.tipp.x > KNOPF[0] && z.tipp.y > KNOPF[1]) ducke(); else if (s.duck <= 0) s.zieht = { x: z.tipp.x, y: z.tipp.y }; }
        if (s.zieht && !z.taste) { const dx = z.x - s.zieht.x, dy = z.y - s.zieht.y; if (z.unten) { s.ziel = klemme(85 - dx * 1.9, 8, 162); s.zug = Math.hypot(dx, dy); } else { if (s.zug > 7) wirf(); s.zieht = null; s.zug = 0; } }
        if (s.ball) { s.ball.t += dt / 0.42; if (s.ball.t >= 1) { if (Math.abs(s.ball.x - s.kx) < 15) { s.du++; s.kTreffer = 0.5; ton('treffer'); vibriere(10); sag(wahl(['Volltreffer. Die Mütze sitzt schief.', 'Pfumpf!', 'Erwischt!'])); } s.ball = null; } }
        // Das Kind holt aus, dann fliegt es
        if (s.aus > 0) { s.aus -= dt; if (s.aus <= 0) s.kommt = 0.3; } else if (s.kommt > 0) { s.kommt -= dt; if (s.kommt <= 0) { s.wurf = zwischen(1.5, 2.5); if (s.duck > 0) sag('Drüber! Der Baum hat ihn.'); else { s.kind++; s.treffer = 0.6; ton('daneben'); vibriere(40); sag(fuelle(wahl(['„HAB DICH!“ {kind} hüpft.', 'Schnee im Kragen. Langsam abwärts.', '„Noch einen!“']))); } } } else if ((s.wurf -= dt) <= 0) { s.aus = warnung; ton('hinweis'); }
        const vorn = s.kind - s.du; s.laune = klemme(s.laune + launeProSekunde(vorn) * dt);
        // Malen
        p(0, 0, B, H, '#bcd7e8'); p(0, 34, B, H, '#f4f9fc'); for (const a of [14, 46, 128, 156]) { p(a - 2, 24, 4, 12, '#6b4226'); p(a - 9, 12, 18, 7, '#3b7a3a'); p(a - 6, 5, 12, 8, '#3b7a3a'); p(a - 6, 4, 12, 2, '#fff'); p(a - 9, 11, 18, 2, '#fff'); }
        for (let i = 0; i < 24; i++) p((i * 53 + Math.sin(s.lauf + i) * 5 + B) % B, (i * 31 + s.lauf * 14) % H, 1, 1, '#ffffff');
        kind(x, s.kx, 74, 1.25, 0, Math.floor(s.lauf * 5) % 3); if (s.kTreffer > 0) { p(s.kx - 8, 44, 16, 6, '#fff'); p(s.kx - 11, 47, 22, 4, '#dbe9f2'); }
        if (s.aus > 0) { p(s.kx + 8, 40 - Math.sin(s.lauf * 20), 8, 8, '#9fb9c9'); p(s.kx + 9, 41 - Math.sin(s.lauf * 20), 6, 6, '#fff'); zeig(x, 'ausruf', s.kx, 30, 1.2); }
        for (const a of [34, 85, 136]) { p(a - 17, 70, 34, 9, '#cfe0ec'); p(a - 17, 68, 34, 3, '#ffffff'); }
        if (s.kommt > 0) { const k = 1 - s.kommt / 0.3, g = 4 + k * 20; p(s.kx + (85 - s.kx) * k - g / 2, 44 + 46 * k - g / 2, g, g, '#ffffff'); }
        if (s.ball) { const k = s.ball.t, g = 10 - k * 6; p(85 + (s.ball.x - 85) * k - g / 2, 110 - 54 * k - Math.sin(k * Math.PI) * 16 - g / 2, g, g, '#ffffff'); p(85 + (s.ball.x - 85) * k - g / 2, 110 - 54 * k - Math.sin(k * Math.PI) * 16 + g / 2, g, 1, '#9fb9c9'); }
        if ((s.zug > 7 || z.taste) && s.duck <= 0) for (let i = 1; i < 8; i++) p(85 + (s.ziel - 85) * i / 8 - 1, 110 - 54 * i / 8 - Math.sin(i / 8 * Math.PI) * 16 - 1, 2, 2, '#2f6f9f');
        if (s.duck > 0) { p(0, 78, B, 54, '#e6f0f6'); p(0, 76, B, 3, '#ffffff'); schrift(x, 'geduckt', 62, 104, '#2f6f9f', 11, true); } else if (s.lade <= 0) { const a = s.zieht ? klemme(85 + (z.x - s.zieht.x), 20, 150) : 85, b = s.zieht ? klemme(112 + (z.y - s.zieht.y), 100, 127) : 112; p(a - 7, b - 7, 14, 14, '#8fb0c4'); p(a - 6, b - 6, 12, 12, '#ffffff'); }
        if (s.treffer > 0) { for (let i = 0; i < 9; i++) p((i * 47) % B, (i * 29) % 100, 16, 12, '#ffffffdd'); }
        p(0, 0, B, 13, DUNKEL); schrift(x, fuelle(`Du ${s.du} : ${s.kind} {kind}`), 6, 10, '#fff6dc', 9); balken(p, 104, 4, 60, 5, s.laune / 100, s.laune < 35 ? '#d63f45' : '#6bb04a'); schrift(x, 'Laune', 105, 8.2, DUNKEL, 6);
        p(...KNOPF, 42, 20, DUNKEL); p(KNOPF[0] + 1, KNOPF[1] + 1, 40, 18, s.aus > 0 && s.lauf % 0.2 < 0.1 ? '#ffffff' : '#ffc93c'); schrift(x, 'Ducken', KNOPF[0] + 21, KNOPF[1] + 13, DUNKEL, 8, true);
        if (s.laune <= 0) { z.schluss = vorn < 0 ? `${s.du} : ${s.kind}. „Du bist GEMEIN!“` : 'Das macht so keinen Spaß.'; return false; }
        if (s.lauf >= zeit) { const ok = s.laune >= 60; z.schluss = ok ? `${s.du} : ${s.kind}. ${vorn > 0 ? 'Knapp verloren. Perfekt.' : 'Das nehmen alle als Sieg.'}` : `${s.du} : ${s.kind}. Hm.`; return ok; }
      }; tick.s = s; return tick;
    } };
  },

  // ---- Rodelpartie: um Bäume, Hunde und Väter lenken. Das Kind lehnt sich mit, meist falsch herum
  rodeln(o, lvl, schwer) {
    const { lenkung, strecke, platz } = werte.rodeln(lvl, schwer), lehnt = 46 - level('kind:mut') * 3.6;
    return { hinweis: 'Links und rechts drücken lenkt, in der Mitte bremst. {kind} lenkt mit. Leider.', zeit: 36, aufbau: (p, x, sag) => {
      const s = { x: 85, v: 0, eigen: 0, schub: 0, weg: 0, tempo: 40, mut: 3, hin: [], naechstes: 90, lehn: 0, lt: 1.5, lauf: 0, heil: 0, spur: [] }, Y = 96;
      const tick = (dt, z) => {
        s.lauf += dt; s.heil -= dt; s.lt -= dt;
        const finger = z.unten && !z.tasten.size ? (z.x < 57 ? -1 : z.x > 113 ? 1 : 0) : null, r = z.tasten.has('ArrowLeft') ? -1 : z.tasten.has('ArrowRight') ? 1 : finger || 0, bremst = z.tasten.has('ArrowDown') || z.tasten.has('Space') || finger === 0;
        const soll = (52 + s.weg / strecke * 34) * (bremst ? 0.5 : 1); s.tempo += (soll - s.tempo) * Math.min(1, dt * 4); s.weg += s.tempo * dt;
        if (s.lt <= 0) { s.lt = zwischen(1.1, 2); const vor = s.hin.filter((h) => h.y < Y - 8).sort((a, b) => b.y - a.y)[0]; s.lehn = Math.random() < 0.3 ? 0 : vor && Math.random() < 0.7 ? Math.sign(vor.x - s.x) || 1 : wahl([-1, 1]); if (s.lehn && Math.random() < 0.4) sag(fuelle(wahl(['„WUIIII!“', '{kind} lehnt sich rein. Falsch rein.', '„Da ist ein HUND!“', '„SCHNELLER!“', '„Ich lenke!“ Nein.']))); }
        s.eigen += (r * 125 - s.eigen) * Math.min(1, dt * lenkung); s.schub += (s.lehn * lehnt * 0.6 - s.schub) * Math.min(1, dt * 3); s.v = s.eigen + s.schub; s.x = klemme(s.x + s.v * dt, 12, B - 12);
        s.naechstes -= s.tempo * dt; if (s.naechstes <= 0 && s.weg < strecke - 130) { s.naechstes = zwischen(platz, platz + 16); const art = wahl(['baum', 'baum', 'hund', 'papa', 'schneemann']); s.hin.push({ art, x: Math.random() < 0.5 ? klemme(s.x + zwischen(-14, 14), 14, 156) : zwischen(14, 156), y: -16, dx: art === 'hund' ? wahl([-1, 1]) * 16 : 0, look: { haut: '#f2c49b', haar: '#6b4226', frisur: 'kurz', oben: wahl(['#4f9fd8', '#e5706b', '#9277c9']), hose: '#3b4a63', bart: true } }); }
        for (const h of s.hin) { h.y += s.tempo * dt; h.x += h.dx * dt; if (h.x < 12 || h.x > 158) h.dx = -h.dx; if (!h.weg && s.heil <= 0 && Math.abs(h.y - Y) < 9 && Math.abs(h.x - s.x) < 13) { h.weg = true; s.mut--; s.heil = 1.1; s.tempo *= 0.4; ton('daneben'); vibriere(70); sag({ baum: 'Der Baum war zuerst da.', hund: 'Der Hund fährt jetzt ein Stück mit.', papa: '„Entschuldigung!“ „Passt schon!“', schneemann: 'Er hatte Familie.' }[h.art]); } } s.hin = s.hin.filter((h) => h.y < H + 20);
        p(0, 0, B, H, '#f4f9fc'); for (let i = 0; i < 26; i++) p((i * 67) % B, (i * 41 + s.weg) % (H + 10) - 5, 7, 1, '#d6e6f0'); s.spur.push([s.x, s.weg]); if (s.spur.length > 60) s.spur.shift(); for (const [a, w] of s.spur) { const y = Y + 8 + s.weg - w; p(a - 6, y, 2, 2, '#c3d8e6'); p(a + 4, y, 2, 2, '#c3d8e6'); }
        const ende = strecke - s.weg; if (ende < 110) { const y = Y - ende; for (let i = 0; i < 17; i++) { p(i * 10, y, 10, 5, i % 2 ? '#22313a' : '#ffffff'); p(i * 10, y + 5, 10, 5, i % 2 ? '#ffffff' : '#22313a'); } }
        for (const h of [...s.hin].sort((a, b) => a.y - b.y)) { if (h.weg && s.lauf % 0.2 < 0.1) continue; if (h.art === 'baum') { p(h.x - 3, h.y, 6, 8, '#6b4226'); p(h.x - 12, h.y - 8, 24, 9, '#2f6632'); p(h.x - 9, h.y - 17, 18, 10, '#3b7a3a'); p(h.x - 5, h.y - 24, 10, 8, '#3b7a3a'); p(h.x - 9, h.y - 17, 18, 2, '#fff'); p(h.x - 5, h.y - 25, 10, 2, '#fff'); } else if (h.art === 'papa') x.drawImage(figur(h.look, 0, Math.floor(s.lauf * 4) % 3, {}), Math.round(h.x - 12), Math.round(h.y - 24), 24, 32); else zeig(x, h.art, h.x, h.y - 3, 2.2); }
        if (!(s.heil > 0 && s.lauf % 0.16 < 0.07)) { const q = Math.round(s.v / 22); p(s.x - 9, Y + 2, 18, 7, DUNKEL); p(s.x - 8, Y + 3, 16, 5, '#a86b3c'); p(s.x - 10, Y + 9, 2, 3, '#93a4ab'); p(s.x + 8, Y + 9, 2, 3, '#93a4ab'); x.drawImage(figur(G.S.ich, 1, 0, {}), Math.round(s.x - 12 + q), Y - 24, 24, 32); kind(x, s.x + q + s.lehn * 5, Y + 7, 0.95, 1); }
        for (const [t, a, w, an] of [['◀', 2, 40, r < 0], ['bremsen', 62, 46, bremst], ['▶', 128, 40, r > 0]]) { x.globalAlpha = 0.85; p(a, 116, w, 15, DUNKEL); p(a + 1, 117, w - 2, 13, an ? '#ffc93c' : '#fff6dc'); x.globalAlpha = 1; schrift(x, t, a + w / 2, 126.5, DUNKEL, 8, true); }
        p(0, 0, B, 12, DUNKEL); balken(p, 30, 4, 74, 5, s.weg / strecke, '#4f9fd8'); schrift(x, 'Ziel', 6, 9.5, '#fff6dc', 8); for (let i = 0; i < 3; i++) { x.globalAlpha = i < s.mut ? 1 : 0.25; zeig(x, 'herz', 124 + i * 14, 6, 1.1); } x.globalAlpha = 1;
        if (s.mut <= 0) { z.schluss = 'Im Busch. Der Busch ist weich.'; return false; } if (s.weg >= strecke) { z.schluss = '„NOCH MAL!“'; return true; }
      }; tick.s = s; return tick;
    } };
  },
};
