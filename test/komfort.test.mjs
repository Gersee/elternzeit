// Tempo, Entspanntheit, Pause, Stadtplan, Zoom und der Editor für ein neues Spiel.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const speicher = new Map(), hoerer = {}, elemente = {};
globalThis.localStorage = { getItem: (k) => speicher.get(k) ?? null, setItem: (k, v) => speicher.set(k, String(v)), removeItem: (k) => speicher.delete(k) };
// Gerade genug Browser für die Pause
function element() { const klassen = new Set(); return { hidden: false, open: false, kinder: [], style: {}, classList: { add: (k) => klassen.add(k), contains: (k) => klassen.has(k) }, setAttribute() {}, addEventListener() {}, append() {}, replaceChildren() {}, querySelector() { return this.spiel || null; }, showModal() { this.open = true; }, close() { this.open = false; }, getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }; }
globalThis.document = { createElement: element, getElementById: (i) => (elemente[i] ||= element()), body: element(), hidden: false, addEventListener() {} };
globalThis.addEventListener = (n, f) => (hoerer[n] ||= []).push(f); const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), W = await import('../js/wirkung.js'), U = await import('../js/ui.js'), Spiel = await import('../js/spiel.js'), P = await import('../js/pause.js'), Plan = await import('../js/stadtplan.js'), F = await import('../js/figurwahl.js'), { stadt } = await import('../js/karte.js'), { iconNamen } = await import('../js/icons.js'), { default: cfg } = await import('../daten/einstellungen.js');
const { G } = Z, f = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }, lies = (p) => readFile(new URL('../' + p, import.meta.url), 'utf8');

test('Tempo: verständliche Namen, Normal ist ruhiger als früher, gespeicherte Einstellungen gelten weiter', () => {
  assert.deepEqual(Object.values(cfg.tempo).map((t) => t.name), ['Langsam', 'Normal', 'Schnell']);
  const { gemuetlich: l, normal: n, schnell: s } = cfg.tempo; assert.ok(l.faktor < n.faktor && n.faktor < 1 && s.faktor > 1);
  for (const t of ['gemuetlich', 'normal', 'schnell']) { speicher.set('elternzeit-optionen', JSON.stringify({ tempo: t })); Z.optionenLaden(); assert.equal(Z.opt.tempo, t); assert.equal(U.tempoFaktor(), cfg.tempo[t].faktor); }
  speicher.set('elternzeit-optionen', '{"tempo":"quatsch"}'); Z.opt.tempo = 'normal'; Z.optionenLaden(); assert.equal(Z.opt.tempo, 'normal'); speicher.clear();
});
test('Entspanntheit: Die Uhr läuft pro Level ein wenig langsamer, nie zu langsam, und nicht in Pausen', () => {
  assert.equal(W.uhrFaktor(1), 1); for (let l = 1; l < 10; l++) { const d = W.uhrFaktor(l) - W.uhrFaktor(l + 1); assert.ok(d > 0 && d <= 0.03, `Level ${l}`); } assert.ok(W.uhrFaktor(10) >= 0.8);
  const s = Z.neu(f, f, f, { typ: 'planer' }); s.xp.entspanntheit = 0; const a = Spiel.minutenIn(1), p = Spiel.minutenIn(1, true); assert.ok(Math.abs(a - 60 / cfg.sekundenProStunde) < 1e-9);
  s.xp.entspanntheit = cfg.levelXp[9]; assert.ok(Spiel.minutenIn(1) < a); assert.equal(Spiel.minutenIn(1, true), p);
});
test('Alte Spielstände: Startlevel für Entspanntheit ist fest, nicht zufällig, und wird nicht als Fortschritt gemeldet', async () => {
  const ordner = new URL('spielstaende/', import.meta.url);
  for (const d of await readdir(ordner)) {
    const roh = await readFile(new URL(d, ordner), 'utf8'), hat = Number.isFinite(JSON.parse(roh).xp.entspanntheit); speicher.set('elternzeit-spielstand', roh);
    const werte = new Set(Array.from({ length: 25 }, () => Z.laden().xp.entspanntheit)), s = Z.laden(); assert.equal(werte.size, 1, d); if (hat) continue;
    assert.ok(Z.levelAus(s.xp.entspanntheit) <= 4, d); assert.equal(s.vorher.xp.entspanntheit, s.xp.entspanntheit, d); assert.ok(!s.bekannt.includes('entspanntheit'), 'wird erst im Spiel entdeckt');
  } speicher.clear();
});
test('Pause hält Spiel und Wartezeiten an, auch im Minispiel, aber nicht doppelt über Dialogen', async () => {
  const $ = U.$; G.S = null; $('blende').hidden = true; assert.equal(P.pausiere(), false, 'kein Spiel, keine Pause');
  Z.neu(f, f, f); document.body.classList.add('imSpiel'); $('dlg').open = true; assert.equal(P.pausiere(), false, 'Dialoge warten ohnehin');
  $('dlg').spiel = {}; assert.equal(P.pausiere(), true); assert.ok(G.pausiert && $('pausebild').open); assert.ok(speicher.has('elternzeit-spielstand'), 'beim Pausieren wird gespeichert'); assert.equal(P.pausiere(), false);
  let fertig = false; const w = U.warte(20).then(() => { fertig = true; }); await new Promise((r) => setTimeout(r, 200)); assert.equal(fertig, false);
  P.pauseStart(); const taste = (code) => { const e = { code, weg: 0, still: 0, preventDefault() { this.weg++; }, stopImmediatePropagation() { this.still++; } }; hoerer.keydown.at(-1)(e); return e; };
  const leer = taste('Space'); assert.ok(leer.still && !leer.weg, 'Leertaste erreicht das Spiel nicht, aber den Knopf'); taste('KeyP'); assert.equal(G.pausiert, false); await w; assert.ok(fertig);
  taste('KeyP'); assert.equal(G.pausiert, true); P.weiter(); G.S = null; speicher.clear();
});
test('Stadtplan zeigt jedes Gebäude, gut unterscheidbar, und findet das Ziel', () => {
  const k = stadt(), ids = k.plan.map((o) => o.id); for (const id of ['haustuer', 'supermarkt', 'kinderarzt', 'rathaus', 'polizei', 'cafe', 'buero', 'kita', 'schule', 'spielplatz', 'teich']) assert.ok(ids.includes(id), id);
  assert.equal(new Set(k.plan.map((o) => o.icon)).size, ids.length, 'jedes Symbol nur einmal');
  for (const o of k.plan) { assert.ok(k.orte[o.id] && o.name && iconNamen.includes(o.icon), o.id); for (const q of k.plan) if (q !== o) assert.ok(Math.hypot(o.x - q.x, o.y - q.y) > 6.5 * 16, `${o.id} und ${q.id} überdecken sich`); for (const v of Plan.lage(k, o)) assert.ok(v > 2 && v < 98); }
  assert.equal(Plan.zielOrt(k, k.orte.supermarkt).id, 'supermarkt'); assert.equal(Plan.zielOrt(k, k.orte.herd).id, 'haustuer'); assert.equal(Plan.zielOrt(k, null), null); assert.equal(Plan.zielOrt(k, { x: 600, y: 400 }), null);
});
test('Neues Spiel: Der Partner hat das andere Geschlecht, bis man es selbst festlegt', () => {
  for (const w of [true, false]) {
    const D = { ich: F.zufallsFigur(w), partner: F.zufallsFigur(!w), partnerFest: false, partnerGesehen: false };
    F.stelleUm(D, 'ich', !w); assert.equal(D.ich.w, !w); assert.equal(D.partner.w, w); F.stelleUm(D, 'ich', w); assert.equal(D.partner.w, !w);
    D.partnerGesehen = true; D.partner.name = 'Kim'; const haar = D.partner.haar; F.stelleUm(D, 'ich', !w); assert.equal(D.partner.w, w); assert.equal(D.partner.name, 'Kim'); assert.equal(D.partner.haar, haar, 'selbst Gestaltetes bleibt');
    F.stelleUm(D, 'partner', !w); assert.equal(D.partner.w, D.ich.w, 'gleiches Geschlecht geht'); F.stelleUm(D, 'ich', w); F.stelleUm(D, 'ich', !w); assert.equal(D.partner.w, !w, 'eigene Wahl bleibt');
  }
});
test('Kein Zoom: viewport gesperrt, Eingabefelder groß genug für iOS, kein Doppeltipp-Zoom', async () => {
  const html = await lies('index.html'), css = await lies('css/stil.css'); assert.match(html, /name="viewport" content="[^"]*maximum-scale=1, user-scalable=no/);
  const feld = /\.feld input \{([^}]*)\}/.exec(css)[1]; assert.ok(Number(/font-size: (\d+)px/.exec(feld)[1]) >= 16); assert.doesNotMatch(css, /font:[^;}]*\/[\d.]+ inherit/, 'ungültige Kurzschreibweise, der Browser ignoriert sie'); assert.doesNotMatch(css, /touch-action: (manipulation|auto)/);
});
