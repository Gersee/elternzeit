// Minispiel „Quer im Bett“: Kinder, Große und Kuscheltiere drehen und schieben, bis alle hineinpassen.
// Keine Uhr. Dafür schlafen die Kinder mit jedem Handgriff leichter. Rechnung in bettplan.js, Inhalte in daten/querbett.js.
import { el, oeffne, schliesse, warte, spielKopf } from './ui.js';
import { G, klemme } from './zustand.js';
import { kindNr } from './kinder.js';
import { pauseKnopf } from './pause.js';
import { iconCanvas } from './icons.js';
import { ton, vibriere } from './ton.js';
import { werte } from './wirkung.js';
import { bett } from '../daten/querbett.js';
import { baue, loese, drehe, einpassen, felderVon, masse, imBett, ueberlappt, fertig } from './bettplan.js';

const F = 20, OBEN = 14, DUNKEL = '#2b2634'; // F = Pixel pro Feld
// o.kinder: Nummern der Kinder, die schon im Bett liegen. Wer aufgibt, hinterlässt o.aufgegeben = true
export function querbett(titel, o, lvl, schwer) {
  return new Promise((ende) => {
    const S = G.S, leute = [S.partner, S.ich], kinder = (o.kinder || [0]).map(kindNr), plan = baue(leute.map((q) => q.w ? 3 : 4), kinder.map((q) => q.stufe)), { B } = plan, w = werte.querbett(lvl, schwer), budget = plan.kosten + w.luft;
    // Wer noch nicht liegt, wartet unter dem Bett, auf einem quer gehaltenen Handy daneben
    const neben = innerHeight <= 480 && innerWidth > innerHeight, W = neben ? 232 : 176, H = neben ? 104 : 182, X0 = neben ? 8 : (W - B * F) / 2, rechts = (W - X0) / F - 0.1, unten = (H - OBEN) / F - 0.05;
    const teile = plan.teile, figur = (t) => t.art === 'gross' ? leute[t.wer] : kinder[t.wer].figur, name = (t) => t.art === 'kram' ? t.name : t.art === 'gross' && t.wer ? 'du' : figur(t).name, gross1 = (s) => s[0].toUpperCase() + s.slice(1);
    teile.filter((t) => t.art === 'gross').forEach((t, i, l) => { if (neben) { t.x = B + 0.5; t.y = i ? 2.2 : 0; } else { t.x = (4 - X0) / F + (i ? masse(l[0])[0] + 0.2 : 0); t.y = bett.laenge + 0.75; } });
    let rest = budget, aktiv = -1, griff = null, zeit = 0, tipp = null, aus = false, an = true, t0 = performance.now(), gewackelt = 0;
    const c = el('canvas', { width: W * 3, height: H * 3, 'aria-label': `${titel}: Teile antippen und ziehen`, class: neben ? 'querbett neben' : 'querbett' }), x = c.getContext('2d'), info = el('p', { class: 'info', role: 'status' }), band = el('b'), schlaf = el('span'), sofa = el('button', { class: 'knopf', type: 'button', onclick: () => { o.aufgegeben = true; schluss(false, 'Na gut. Das Sofa.'); } }, 'Aufgeben: ab aufs Sofa');
    oeffne(el('div', { class: 'spiel', tabindex: -1, autofocus: true }, el('h2', {}, titel), pauseKnopf(), spielKopf(), info, c, el('div', { class: 'schlaftiefe' }, schlaf, el('div', { class: 'uhrband' }, band)), sofa), titel);
    x.scale(3, 3); x.imageSmoothingEnabled = false;
    const maus = globalThis.matchMedia?.('(pointer: fine)').matches;
    info.textContent = `Tippen dreht, Ziehen verschiebt. Alle müssen rein, auch ${name(teile.find((t) => t.art === 'kram') || teile[0])}.${maus ? ' Tasten: Pfeile, Leertaste dreht, Enter wechselt.' : ''}`;

    // ---- Regeln
    const zeigRest = () => { band.style.width = klemme(rest / budget * 100) + '%'; schlaf.textContent = rest > 1 ? `Noch ${rest} Handgriffe am Kind` : rest ? 'Noch ein Handgriff am Kind!' : 'Wach!'; }; zeigRest();
    const gleich = (a, b) => a.x === b.x && a.y === b.y && a.rot === b.rot;
    function kostet(t) { if (t.art !== 'kind') return; rest--; gewackelt = 0.5; zeigRest(); if (rest <= 2) ton('daneben'); }
    function lage() {
      const raus = teile.find((t) => !imBett(t, B)), quer = teile.find((t) => t.art === 'gross' && t.rot && imBett(t, B)), auf = ueberlappt(teile, B)[0];
      if (auf) { const [a, b] = auf.map((i) => teile[i]), du = name(a) === 'du'; return `${gross1(name(a))} ${du ? 'liegst' : 'liegt'} auf ${name(b) === 'du' ? 'dir' : b.dativ || name(b)}.`; }
      if (quer) return name(quer) === 'du' ? 'Du willst mit dem Kopf aufs Kissen. Einmal drehen.' : `${name(quer)} braucht den Kopf auf dem Kissen. Einmal drehen.`;
      return raus ? name(raus) === 'du' ? 'Du stehst noch davor.' : `Noch draußen: ${name(raus)}.` : '';
    }
    function pruefe() { if (aus) return; if (fertig(teile, B)) return void schluss(true); if (rest <= 0) return void schluss(false, 'Zwei Augen gehen auf.'); info.textContent = lage(); }
    function dreh(i) { if (aus || i < 0) return; const t = teile[i], n = drehe(t, B); aktiv = i; if (t.felder.length === 1) return; teile[i] = zurecht(n); kostet(t); ton('klick'); vibriere(8); pruefe(); }
    // Mitte im Bett: ganz hinein. Sonst bleibt es daneben liegen, aber im Bild
    function zurecht(t) {
      const [a, b] = masse(t), mx = t.x + a / 2, my = t.y + b / 2; if (mx > -0.2 && mx < B + 0.2 && my > -0.5 && my < bett.laenge + 0.2) return einpassen(t, B);
      const x0 = neben ? B + 0.4 : -X0 / F + 0.1, y0 = neben ? 0 : bett.laenge + 0.3; return { ...t, x: klemme(t.x, x0, Math.max(x0, rechts - a)), y: klemme(t.y, y0, Math.max(y0, unten - b)) };
    }
    function legAb(i, von) { const t = teile[i] = zurecht(teile[i]); if (!gleich(t, von)) { kostet(t); ton('treffer'); vibriere(8); } pruefe(); }
    async function schluss(ok, text) {
      if (aus) return; aus = true; griff = null; sofa.disabled = true; document.removeEventListener('keydown', taste, true); info.textContent = ok ? 'Alle drin. Nicht mehr bewegen!' : text; ton(ok ? 'gut' : 'schlecht'); vibriere(ok ? 20 : 80); await warte(ok ? 1300 : 900); an = false; schliesse(); ende(ok);
    }

    // ---- Finger, Maus, Tasten
    const ort = (e) => { const r = c.getBoundingClientRect(), s = Math.min(r.width / W, r.height / H); return [((e.clientX - r.left - (r.width - W * s) / 2) / s - X0) / F, ((e.clientY - r.top - (r.height - H * s) / 2) / s - OBEN) / F]; };
    // Das nächste Teil unter dem Finger, mit etwas Nachsicht. Bei Gleichstand das oberste
    const treffer = ([a, b]) => { let beste = -1, d = 0.45; reihenfolge().forEach((i) => felderVon(teile[i]).forEach(([p, q]) => { const t = teile[i], e = Math.hypot(Math.max(0, Math.abs(a - t.x - p - 0.5) - 0.5), Math.max(0, Math.abs(b - t.y - q - 0.5) - 0.5)); if (e < d || e === 0 && d === 0) { d = e; beste = i; } })); return beste; };
    c.addEventListener('pointerdown', (e) => { e.preventDefault(); if (aus || griff) return; const p = ort(e), i = treffer(p); if (i < 0) return; bestaetige(); if (aus) return; aktiv = i; griff = { i, p, id: e.pointerId, von: teile[i], zieht: false }; try { c.setPointerCapture(e.pointerId); } catch { /* egal */ } });
    c.addEventListener('pointermove', (e) => { if (!griff || e.pointerId !== griff.id) return; const [a, b] = ort(e), dx = a - griff.p[0], dy = b - griff.p[1]; if (!griff.zieht && Math.hypot(dx, dy) < 0.35) return; griff.zieht = true; teile[griff.i] = { ...griff.von, x: griff.von.x + dx, y: griff.von.y + dy }; });
    c.addEventListener('pointerup', (e) => { if (!griff || e.pointerId !== griff.id) return; const g = griff; griff = null; if (g.zieht) legAb(g.i, g.von); else dreh(g.i); });
    c.addEventListener('pointercancel', (e) => { if (!griff || e.pointerId !== griff.id) return; teile[griff.i] = griff.von; griff = null; });
    // Mit Tasten darf man schieben, so viel man will: Gezählt wird erst beim Loslassen, also beim Drehen, Wechseln oder wenn alles passt
    let tastVon = null;
    function bestaetige() { if (!tastVon) return; const von = tastVon; tastVon = null; legAb(aktiv, von); }
    const taste = (e) => {
      if (aus || griff || document.activeElement === sofa && ['Enter', 'Space'].includes(e.code)) return; const r = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
      if (!r && !['Enter', 'Space', 'KeyE'].includes(e.code)) return; e.preventDefault(); if (e.repeat && !r) return;
      if (!r) { bestaetige(); if (aus) return; if (e.code === 'Enter' || aktiv < 0) { aktiv = (aktiv + 1) % teile.length; info.textContent = `Dran: ${name(teile[aktiv])}`; ton('klick'); } else dreh(aktiv); return; }
      if (aktiv < 0) aktiv = 0; const t = teile[aktiv]; tastVon ||= t; const [a, b] = masse(t), hinaus = neben ? r[0] > 0 && t.x + a >= B : r[1] > 0 && t.y + b >= bett.laenge, hinein = neben ? r[0] < 0 : r[1] < 0;
      teile[aktiv] = !imBett(t, B) ? hinein ? einpassen(neben ? { ...t, x: B } : { ...t, y: bett.laenge }, B) : zurecht({ ...t, x: t.x + r[0], y: t.y + r[1] }) : hinaus ? zurecht(neben ? { ...t, x: B + 1 } : { ...t, y: bett.laenge + 1 }) : einpassen({ ...t, x: t.x + r[0], y: t.y + r[1] }, B); if (fertig(teile, B)) bestaetige();
    };
    document.addEventListener('keydown', taste, true);

    // ---- Malen
    const p = (a, b, c1, d, f) => { x.fillStyle = f; x.fillRect(Math.round(a), Math.round(b), Math.round(c1), Math.round(d)); };
    // Kinder unten, Kram oben: So verschwindet nichts, und niemand weckt aus Versehen ein Kind, weil er die Ente greifen wollte
    const reihenfolge = () => { const r = { kind: 0, gross: 1, kram: 2 }, h = griff?.i ?? -1; return teile.map((_, i) => i).sort((a, b) => (a === h) - (b === h) || r[teile[a].art] - r[teile[b].art] || a - b); };
    function maleBett() {
      p(0, 0, W, H, '#39505f'); for (let i = 0; i < H; i += 12) p(0, i, W, 1, '#33485a'); p(X0 - 6, 2, B * F + 12, 11, DUNKEL); p(X0 - 5, 3, B * F + 10, 9, '#8a5a34'); p(X0 - 5, 3, B * F + 10, 2, '#a87344');
      p(X0 - 4, OBEN - 2, B * F + 8, bett.laenge * F + 6, DUNKEL); p(X0 - 3, OBEN - 1, B * F + 6, bett.laenge * F + 4, '#c9b48d'); p(X0, OBEN, B * F, bett.laenge * F, '#f4ead2');
      for (let j = 0; j < bett.laenge; j++) for (let i = 0; i < B; i++) { if (j) { if ((i + j) % 2) p(X0 + i * F, OBEN + j * F, F, F, '#e9dcbd'); } else { p(X0 + i * F + 1, OBEN + 1, F - 2, F - 3, '#cfdfe8'); p(X0 + i * F + 2, OBEN + 2, F - 4, F - 6, '#ffffff'); } }
    }
    function maleKopf(l, a, b, richtung, wach, klein) { // Mitte a/b, richtung: so oft gedreht, 0 = Scheitel oben
      x.save(); x.translate(Math.round(a), Math.round(b)); x.rotate(richtung * Math.PI / 2); const r = klein ? 7 : 8;
      p(-r, -r + 1, r * 2, r * 2 - 2, DUNKEL); p(-r + 1, -r, r * 2 - 2, r * 2, DUNKEL); p(-r + 1, -r + 1, r * 2 - 2, r * 2 - 2, l.haut);
      if (l.frisur !== 'glatze') { p(-r + 1, -r + 1, r * 2 - 2, 4, l.haar); p(-r + 1, -r + 4, 2, 3, l.haar); p(r - 3, -r + 4, 2, 3, l.haar); if (l.frisur === 'lang') { p(-r + 1, -r + 4, 2, r + 2, l.haar); p(r - 3, -r + 4, 2, r + 2, l.haar); } if (l.frisur === 'dutt') { p(-3, -r - 2, 6, 3, DUNKEL); p(-2, -r - 1, 4, 3, l.haar); } if (l.frisur === 'locken') for (const i of [-r, -2, r - 3]) p(i, -r, 3, 3, l.haar); }
      if (wach) { p(-4, -1, 2, 3, DUNKEL); p(2, -1, 2, 3, DUNKEL); } else { p(-5, 1, 3, 1, DUNKEL); p(2, 1, 3, 1, DUNKEL); } p(-5, 3, 2, 1, '#f09a86'); p(3, 3, 2, 1, '#f09a86'); p(-1, 4, 2, 1, '#8f2f3b'); if (l.bart) p(-r + 2, r - 4, r * 2 - 4, 3, l.haar), p(-1, 4, 2, 1, '#8f2f3b');
      x.restore();
    }
    function maleTeil(t, i, t1) {
      const f = felderVon(t), hoch = griff?.zieht && griff.i === i ? 2 : 0, wackelt = t.art === 'kind' && gewackelt > 0 ? Math.round(Math.sin(t1 / 25)) : 0, ax = X0 + t.x * F + wackelt, ay = OBEN + t.y * F - hoch, n = f.length, rand = t.art === 'gross' ? 3 : 4, mitte = (q) => [ax + q[0] * F, ay + q[1] * F];
      if (hoch) { x.globalAlpha = 0.25; for (const q of f) { const [a, b] = mitte(q); p(a + 3, b + 6, F - 4, F - 4, '#000000'); } x.globalAlpha = 1; }
      if (t.art === 'kram') {
        const [b, h] = masse(t); p(ax + 1, ay + 1, b * F - 2, h * F - 2, i === aktiv ? '#ffc93c' : DUNKEL); p(ax + 2, ay + 2, b * F - 4, h * F - 4, n > 1 ? t.icon === 'buch' ? '#e5706b' : '#8fb7d6' : '#d9c8a0'); if (n > 1) p(ax + 4, ay + 4, b * F - 8, h * F - 8, t.icon === 'buch' ? '#fff6dc' : '#b6d3e8');
        x.drawImage(iconCanvas(t.icon), Math.round(ax + b * F / 2 - 7.5), Math.round(ay + h * F / 2 - 7.5), 15, 15); return;
      }
      const l = figur(t), farbe = (k) => k === 0 || k < (n + 1) / 2 || t.pose === 'Seestern' ? l.oben : l.hose, nachbarn = []; f.forEach((a, k) => f.forEach((b, m) => { if (k < m && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) nachbarn.push([k, m]); }));
      const koerper = (g, farb) => { f.forEach((q, k) => { const [a, b] = mitte(q); p(a + rand - g, b + rand - g, F - 2 * rand + 2 * g, F - 2 * rand + 2 * g, farb || farbe(k)); }); for (const [k, m] of nachbarn) { const [a, b] = mitte(f[k]), [c1, d] = mitte(f[m]), quer = b === d; p(Math.min(a, c1) + (quer ? F / 2 : rand - g), Math.min(b, d) + (quer ? rand - g : F / 2), quer ? F : F - 2 * rand + 2 * g, quer ? F - 2 * rand + 2 * g : F, farb || farbe(k)); } };
      koerper(i === aktiv ? 2 : 1, i === aktiv ? '#ffc93c' : DUNKEL); koerper(0);
      if (t.art === 'kind') f.forEach((q, k) => { if (k) { const [a, b] = mitte(q); p(a + 7, b + 6, 2, 2, '#ffffff'); p(a + 11, b + 11, 2, 2, '#ffffff'); } });
      for (const k of t.pose === 'Seestern' ? [2, 3] : [n - 1]) { const [a, b] = mitte(f[k]), v = nachbarn.find((q) => q.includes(k)), u = f[v[0] === k ? v[1] : v[0]], dx = f[k][0] - u[0], dy = f[k][1] - u[1]; p(a + F / 2 - 3 + dx * 5, b + F / 2 - 3 + dy * 5, 6, 6, l.haut); }
      const [kx, ky] = mitte(f[0]), h = [f[0][0] - f[1][0], f[0][1] - f[1][1]], wach = aus && !rest && t.art === 'kind' || t.art === 'gross' && !(imBett(t, B) && !t.rot); maleKopf(l, kx + F / 2, ky + F / 2, h[1] < 0 ? 0 : h[0] > 0 ? 1 : h[1] > 0 ? 2 : 3, wach, t.art === 'kind');
      if (t.art === 'kind' && !wach) { const s = (t1 / 1400 + i * 0.37) % 1; x.globalAlpha = 1 - s; x.fillStyle = '#2f6f9f'; x.font = '700 9px "Pixelify Sans", monospace'; x.fillText(rest <= 2 ? 'hm?' : 'z', Math.round(kx + F / 2 + 4 + s * 3), Math.round(ky + 2 - s * 9)); x.globalAlpha = 1; }
    }
    function bild(t) {
      if (!an) return; const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; requestAnimationFrame(bild); if (G.pausiert) return;
      gewackelt -= dt; if (!aus) zeit += dt; if (!tipp && !aus && !griff && !tastVon && zeit >= w.tipp) { tipp = loese(teile, B)?.teile.filter((q) => q.art === 'gross') || []; if (tipp.length) info.textContent = 'Moment. Da, wo es blinkt, wäre Platz für euch Große.'; }
      maleBett();
      if (griff?.zieht) { const z = zurecht(teile[griff.i]); if (imBett(z, B)) { x.globalAlpha = 0.35; for (const [a, b] of felderVon(z)) p(X0 + (z.x + a) * F + 1, OBEN + (z.y + b) * F + 1, F - 2, F - 2, '#4d8f35'); x.globalAlpha = 1; } }
      for (const i of reihenfolge()) maleTeil(teile[i], i, t);
      for (const [a, b] of griff?.zieht ? [] : ueberlappt(teile, B)) { const in2 = felderVon(teile[b]).map(([q, r]) => `${teile[b].x + q},${teile[b].y + r}`); for (const [q, r] of felderVon(teile[a])) if (in2.includes(`${teile[a].x + q},${teile[a].y + r}`)) { const a1 = X0 + (teile[a].x + q) * F, b1 = OBEN + (teile[a].y + r) * F; x.strokeStyle = '#d63f45'; x.lineWidth = 2; x.strokeRect(a1 + 1, b1 + 1, F - 2, F - 2); x.beginPath(); x.moveTo(a1 + 4, b1 + 4); x.lineTo(a1 + F - 4, b1 + F - 4); x.moveTo(a1 + F - 4, b1 + 4); x.lineTo(a1 + 4, b1 + F - 4); x.stroke(); } }
      if (tipp && Math.floor(t / 450) % 2) for (const q of tipp) { x.strokeStyle = '#4d8f35'; x.lineWidth = 2; for (const [a, b] of felderVon(q)) x.strokeRect(X0 + (q.x + a) * F + 2, OBEN + (q.y + b) * F + 2, F - 4, F - 4); }
    }
    requestAnimationFrame(bild);
  });
}
