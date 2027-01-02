// Die acht Minispiele aus 1.13.0: gewinnbar mit menschlichem Tempo, verloren ohne Zutun, leichter mit Übung. Dazu Quatsch, Wutanfälle ohne Geschwister und alte Spielstände.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
let roh = null; globalThis.localStorage = { getItem: () => roh, setItem() {}, removeItem() {} };
const alles = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : alles, set: () => true, apply: () => alles });
globalThis.document = { createElement: () => alles, createElementNS: () => alles, getElementById: () => alles, documentElement: alles, body: alles, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const Z = await import('../js/zustand.js'), K = await import('../js/kinder.js'), C = await import('../js/chaosspiele.js'), D = await import('../js/draussenspiele.js'), B = await import('../js/geschwister.js'), W = await import('../js/wirkung.js'), P = await import('../js/spiel.js');
const { iconNamen } = await import('../js/icons.js'), { default: cfg } = await import('../daten/einstellungen.js'), Q = await import('../daten/quatsch.js'), E = await import('../daten/geschichten.js'), { alarm, regeln: r } = await import('../daten/geschwister.js');
const fig = (name) => ({ name, w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }), lv = (n) => cfg.levelXp[n - 1];
const neu = (tag = '8') => { const s = Z.neu(fig('A'), fig('B'), fig('Kim')); s.kap = s.plan.indexOf(tag); Z.G.kapitel = Z.tagDaten(s); for (const k in s.kxp) s.kxp[k] = lv(3); s.min = 600; return s; };

// Spielt ein Spiel mit 60 Bildern pro Sekunde. bot(s, z, t) setzt Finger oder Tasten. Liefert true | false
function spiele(art, lvl, bot, schwer = 0) {
  const q = ({ ...C.CHAOS, ...D.DRAUSSEN })[art]({}, lvl, schwer), p = () => {}, tick = q.aufbau(p, alles, () => {}), z = { x: 85, y: 112, unten: false, tasten: new Set(), tipp: null, druck: '' }; let t = 0;
  for (;;) { t += 1 / 60; const war = z.unten; bot(tick.s, z, t); if (z.unten && !war) z.tipp = { x: z.x, y: z.y }; const e = tick(1 / 60, z, 1 - t / q.zeit); z.tipp = null; z.druck = ''; if (e !== undefined) return e; if (t > q.zeit) return false; assert.ok(t < 120, art); }
}
// Fester Zufall, damit der Test jedes Mal dasselbe misst
const wuerfel = (n) => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const quote = (art, lvl, bot, n = 24) => { const alt = Math.random; let g = 0; try { for (let i = 0; i < n; i++) { Math.random = wuerfel(i + 1); g += spiele(art, lvl, bot()); } } finally { Math.random = alt; } return g / n; };
// Sieht alles mit Verzögerung, wie ein Mensch
const spaet = (sek) => { const l = []; return (wert) => { l.push(wert); return l.length > sek * 60 ? l.shift() : undefined; }; };
// Zieht den Finger mit begrenztem Tempo
const geh = (z, x, y, v = 260) => { const dx = x - z.x, dy = y - z.y, d = Math.hypot(dx, dy), s = v / 60; if (d <= s) { z.x = x; z.y = y; return true; } z.x += dx / d * s; z.y += dy / d * s; return false; };
const BOTS = { // Zahl = Reaktionszeit in Sekunden
  lachen: (v = 0.35) => () => { const seh = spaet(v); return (s, z) => { const q = seh(s.seite); z.unten = !!q; z.x = q < 0 ? 40 : 130; }; },
  kiste: (v = 0.85) => () => { let n = 0; return (s, z, t) => { if (t > n) { n = t + v; z.druck = ['ArrowLeft', 'ArrowRight', 'ArrowDown'][s.teil.sorte]; } }; },
  leiser: (v = 0.3) => () => { const seh = spaet(v); return (s, z) => { const q = seh(s.ziel); z.unten = true; if (q !== undefined) geh(z, 85, 116 - q * 92, 120); }; },
  guckmal: (v = 0.55) => () => { let n = 0; return (s, z, t) => { z.unten = false; if (t < n) return; const d = s.da.filter((q) => !s.alt.includes(q.id) && q.t > 0.4)[0]; if (d && s.blick > 0.25) { n = t + v; [z.x, z.y] = [[22, 26], [56, 20], [90, 27], [34, 60], [74, 58]][d.ort]; z.unten = true; } }; },
  burg: (graben = true) => () => { let hin = 1; return (s, z) => {
    if (s.kommt) { z.unten = false; return; }
    if (graben && s.graben < 0.95 && (s.t < 5 || s.turm.every((n) => n > 2))) { if (!z.grab) { z.unten = false; z.grab = geh(z, 85, 45); return; } z.unten = true; if (geh(z, hin > 0 ? 130 : 40, 45, 220)) hin = -hin; return; } z.grab = false;
    const i = s.turm.indexOf(Math.min(...s.turm)); if (s.hand) { if (geh(z, [42, 85, 128][i], 85)) z.unten = false; else z.unten = true; } else { z.unten = false; if (geh(z, 26, 119) && s.eimer <= 0 && s.turm[i] < 3) z.unten = true; } }; },
  schneeball: (v = 0.35) => () => { const seh = spaet(v); return (s, z) => { const a = seh(s.aus > 0); if (a && s.duck <= 0 && s.kind - s.du >= 1) z.druck = 'ArrowDown'; else if (s.kind - s.du >= 2 && s.aus <= 0) { z.tasten.clear(); const ziel = s.kx + s.kv * 0.42; if (Math.abs(ziel - s.ziel) < 4) z.druck = 'Space'; else z.tasten.add(ziel < s.ziel ? 'ArrowLeft' : 'ArrowRight'); } else z.tasten.clear(); }; },
  rodeln: (v = 0.2) => () => { const seh = spaet(v); let plan = 85; return (s, z) => {
    z.tasten.clear(); const l = seh(s.hin.filter((h) => !h.weg && h.y > 4 && h.y < 106).map((h) => [h.x, h.y])) || [], kosten = (x) => l.reduce((n, [a, b]) => n + (Math.abs(a - x) < 21 ? (21 - Math.abs(a - x)) * (1 + b / 30) : Math.sign(a - x) !== Math.sign(a - s.x) && b > 50 ? 30 : 0), Math.abs(x - s.x) * 0.2 + Math.abs(x - 85) * 0.03);
    for (let x = 14; x <= 156; x += 4) if (kosten(x) < kosten(plan) - 3) plan = x; const weit = plan - (s.x + s.v * 0.1); if (Math.abs(weit) > 4) z.tasten.add(weit < 0 ? 'ArrowLeft' : 'ArrowRight'); }; },
};
const nichts = () => () => {};
for (const art of Object.keys(BOTS)) test(`${art}: machbar auf Level 1, leichter auf Level 10, nichts tun verliert`, () => {
  neu(art === 'burg' ? '12' : '8'); const a = quote(art, 1, BOTS[art]()), b = quote(art, 10, BOTS[art]()); if (process.env.QUOTEN) console.log(art, a, b, quote(art, 1, nichts), quote(art, 10, nichts));
  assert.ok(a >= 0.4, `Level 1: ${a}`); assert.ok(b >= 0.8 && b >= a - 0.15, `Level 10: ${b} nach ${a}`); assert.ok(quote(art, 10, nichts, 10) <= 0.1, 'nichts tun');
});
test('Übung zählt: Wer langsam reagiert, schafft es erst mit höherem Level', () => {
  neu(); for (const [art, v] of [['lachen', 0.75], ['leiser', 0.75], ['kiste', 1.75]]) { const a = quote(art, 1, BOTS[art](v), 25), b = quote(art, 10, BOTS[art](v), 25); assert.ok(b > a + 0.2, `${art}: ${a} → ${b}`); }
  neu('12'); assert.ok(quote('burg', 1, BOTS.burg(false), 10) < 0.3, 'ohne Graben gewinnt das Meer');
});
test('Schneeballschlacht: knapp verlieren ist am schönsten, hoch gewinnen am schlimmsten', () => {
  const l = D.launeProSekunde; for (const v of [0, 1, 2]) assert.ok(l(v) > 0); assert.ok(l(-3) < l(6) && l(6) < 0 && l(-1) < 0);
});
test('Und dann?: sechs Rückfragen, drei verschiedene Antworten, genau eine stimmt', () => {
  neu(); for (let i = 0; i < 300; i++) {
    const o = E.orte[i % E.orte.length], h = E.helden[i % E.helden.length], d = E.dinge[i % E.dinge.length], f = { ...C.dichte(), ort: o, wo: o.wo, held: h, ein: h.ein, der: h.der, er: h.er, ding: d, viele: d.viele }, q = C.fragenZu(f); assert.equal(q.length, 6);
    for (const x of q) { assert.doesNotMatch(x.frage, /[[\]{}]|undefined/); assert.equal(x.antworten.length, 3); assert.equal(new Set(x.antworten.map((a) => JSON.stringify(a))).size, 3, x.frage); assert.ok(x.richtig >= 0 && x.richtig < 3); }
    const wahr = q.map((x) => x.antworten[x.richtig].text); assert.ok(wahr.includes(f.farbe) && wahr.includes(f.name) && wahr.includes(`${f.zahl}`));
  }
  for (const x of [...E.orte, ...E.helden, ...E.dinge]) assert.ok(iconNamen.includes(x.bild), x.bild); for (const a of Q.auftritte) assert.ok(iconNamen.includes(a.hut) && a.rufe.length >= 3, a.hut);
});
test('Albernheit: Quatsch erst ab einem Jahr, mit hohem Level öfter, Lachen füllt das Herz mehr', () => {
  neu('4'); assert.equal(P.quatschMacher().length, 0); const s = neu('5'); assert.equal(P.quatschMacher().length, 1); s.kindOrt = 'kita'; assert.equal(P.quatschMacher().length, 0); s.kindOrt = 'dabei';
  assert.equal(P.quatschProTag(P.quatschMacher()), 1); s.kxp.albern = lv(6); assert.equal(P.quatschProTag(P.quatschMacher()), 2);
  for (let l = 2; l <= 10; l++) { assert.ok(Q.regeln.pause(l) < Q.regeln.pause(l - 1) && Q.regeln.pause(l) > 0.4); assert.ok(Q.regeln.herz(l) > Q.regeln.herz(l - 1)); }
});
test('Wutanfall: gibt es auch beim einzigen Kind, höchstens einmal am Tag, nachts bleibt es ruhig', () => {
  const zufall = Math.random; try {
    for (const [tag, ja] of [['5', false], ['6', true], ['8', true], ['11', true], ['12', false]]) { const s = neu(tag); Math.random = () => 0; B.alarmPruefen(1); assert.equal(s.alarm.art, ja ? 'wut' : '', `Tag ${tag}`); }
    const s = neu('8'); B.alarmPruefen(1); assert.deepEqual(s.alarm.wer, [0]); s.min = s.alarm.um + 1; Math.random = () => 0.99; assert.equal(B.alarmTick(0.1, false), false); assert.deepEqual(s.alarm.wer, [0], 'steckt niemanden an'); s.min = s.alarm.von + r.wut.vorbei + 1; B.alarmTick(0.1, false); assert.equal(s.alarm.art, '', 'geht von allein vorbei');
    Math.random = () => 0; s.sperre = {}; B.alarmPruefen(1); assert.equal(s.alarm.art, '', 'nur einmal am Tag'); s.tag.wut = 0; K.insBett(K.kindNr(0)); s.tag.bettUm = 1100; s.min = 1200; B.alarmPruefen(1); assert.equal(s.alarm.art, '', 'nachts nicht');
  } finally { Math.random = zufall; }
  for (const t of alarm.wut.startAllein) assert.doesNotMatch(t, /\{leise\}/);
});
test('Deeskalation: Wut legt sich schneller und steckt später an', () => {
  const s = neu('8'); const um = (l) => { s.xp.deeskalation = lv(l); s.alarm = Z.alarmLeer(); B.schlageAlarm('wut', K.kindNr(0)); return s.alarm.um; }; assert.ok(um(10) > um(1) + 5);
  s.xp.deeskalation = lv(10); s.min = s.alarm.von + 35; B.alarmTick(0.1, false); assert.equal(s.alarm.art, ''); for (let l = 1; l <= 10; l++) assert.ok(r.wut.vorbei - W.wutKuerzer(l) >= 20);
});
test('Alte Spielstände: neue Skills bekommen einen festen Startwert, nichts springt, nichts geht verloren', async () => {
  const ordner = new URL('./spielstaende/', import.meta.url); let alt = 0;
  for (const d of (await readdir(ordner)).filter((d) => d.endsWith('.json'))) {
    roh = await readFile(new URL(d, ordner), 'utf8'); const j = JSON.parse(roh), a = Z.laden(), b = Z.laden(); assert.ok(a, d); if (Number.isFinite(j.kxp.albern)) { if (j.kurve) assert.equal(a.kxp.albern, j.kxp.albern); continue; } alt++;
    assert.equal(a.kxp.albern, lv(2), d); assert.equal(a.xp.deeskalation, b.xp.deeskalation, d); assert.ok(a.xp.deeskalation <= lv(4));
    for (const v of ['vorher', 'beginn']) { assert.equal(a[v].kxp.albern, a.kxp.albern, `${d} ${v}`); assert.equal(a[v].xp.deeskalation, a.xp.deeskalation, `${d} ${v}`); }
    for (const k of a.babys) { assert.ok(Number.isFinite(k.kxp.albern)); assert.equal(k.vorher.albern, k.kxp.albern); }
    for (const t of ['xp', 'kxp']) for (const k in j[t]) assert.equal(a[t][k], j.kurve ? j[t][k] : Z.punkteUmrechnen(j[t][k], cfg.levelXpFrueher[1]), `${d} ${k}`);
  }
  assert.ok(alt >= 5); roh = null;
});
