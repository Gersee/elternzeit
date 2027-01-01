import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { erkenne } from '../js/geraet.js';
import { anleitungen } from '../daten/installieren.js';
const A = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko)', I = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)', M = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)', W = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)';
const FAELLE = [
  [`${I} Version/26.0 Mobile/15E148 Safari/604.1`, 5, 'ios-safari'], [`${M} Version/26.0 Safari/605.1.15`, 5, 'ios-safari'], [`${M} Version/26.0 Safari/605.1.15`, 0, 'desktop-safari'],
  [`${I} CriOS/140.0 Mobile/15E148 Safari/604.1`, 5, 'ios-andere'], [`${I} Mobile/15E148 Instagram 300.0`, 5, 'eingebettet'], [`${I} Mobile/15E148`, 5, 'eingebettet'],
  [`${A} Chrome/140.0.0.0 Mobile Safari/537.36`, 5, 'android-chrome'], [`${A} SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36`, 5, 'android-samsung'], ['Mozilla/5.0 (Android 15; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0', 5, 'android-firefox'], [`${A} Chrome/140.0.0.0 Mobile Safari/537.36 EdgA/140.0`, 5, 'android-andere'],
  ['Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 Version/4.0 Chrome/140.0 Mobile Safari/537.36', 5, 'eingebettet'],
  [`${W} Chrome/140.0.0.0 Safari/537.36`, 0, 'desktop-chrome'], [`${W} Chrome/140.0.0.0 Safari/537.36`, 10, 'desktop-chrome'], [`${W} Chrome/140.0.0.0 Safari/537.36 Edg/140.0`, 0, 'desktop-edge'], ['Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0', 0, 'desktop-firefox'],
  ['Mozilla/5.0 (Mobile; rv:48.0) Gecko/48.0 Firefox/48.0 KAIOS/2.5', 1, 'mobil-andere'], ['', 0, 'desktop-andere'],
];
test('Gerät und Browser führen zur passenden Anleitung', () => {
  for (const [ua, finger, soll] of FAELLE) assert.equal(erkenne({ ua, finger }), soll, ua);
  assert.deepEqual([...new Set(FAELLE.map((f) => f[2]))].sort(), Object.keys(anleitungen).sort(), 'jede Anleitung ist erreichbar');
  for (const [k, a] of Object.entries(anleitungen)) assert.ok(a.name && a.warnung && a.schritte.length >= 2, k);
});
test('App-Symbole sind da und haben die angegebene Größe', async () => {
  const lies = (p) => readFile(new URL('../' + p, import.meta.url)), m = JSON.parse(await lies('manifest.webmanifest'));
  for (const [p, g] of [['icons/app-180.png', 180], ...m.icons.filter((i) => i.type === 'image/png').map((i) => [i.src, parseInt(i.sizes, 10)])]) { const b = await lies(p); assert.equal(b.readUInt32BE(16), g, p); assert.equal(b.readUInt32BE(20), g, p); }
});
test('Komforthinweise: Knopf nur im Browser, nicht in der App', async () => {
  let app = false; globalThis.addEventListener = () => {}; globalThis.matchMedia = () => ({ matches: app }); globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  globalThis.document = { createElement: () => ({ addEventListener() {}, setAttribute() {}, append(...t) { this.text = t.map((x) => x.text ?? x).join('|'); }, getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }), getElementById: () => null, hidden: false };
  const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
  const { hinweisKnopf } = await import('../js/installieren.js'); assert.equal(hinweisKnopf().text, 'Komforthinweise|So bleibt dein Spielstand sicher'); app = true; assert.equal(hinweisKnopf(), null);
});
