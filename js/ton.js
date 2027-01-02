// Alle Töne werden live erzeugt, es gibt keine Audiodateien.
import { G, opt } from './zustand.js';
let ac = null, musikAn = false, naechste = 0, schritt = 0, stimmung = 'tag';
const f = (n) => 440 * 2 ** ((n - 69) / 12);
export function tonBereit() { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); } catch { return; } } if (ac.state === 'suspended') ac.resume().catch(() => {}); }
function note(n, t, d, typ = 'square', v = 0.05, ziel) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f(n), t); if (ziel) o.frequency.exponentialRampToValueAtTime(f(ziel), t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
}
const LAUTE = {
  klick: [[76, 0, 0.05]], gut: [[72, 0, 0.09], [76, 0.08, 0.09], [79, 0.16, 0.16]], schlecht: [[60, 0, 0.14], [56, 0.13, 0.25]], level: [[67, 0, 0.1], [72, 0.1, 0.1], [76, 0.2, 0.1], [84, 0.3, 0.35]],
  aufstieg: [[60, 0, 0.1], [64, 0.09, 0.1], [67, 0.18, 0.1], [72, 0.27, 0.2], [67, 0.45, 0.1], [72, 0.55, 0.5], [76, 0.55, 0.5], [79, 0.55, 0.6]],
  treffer: [[84, 0, 0.07]], daneben: [[50, 0, 0.12]], hinweis: [[79, 0, 0.08], [79, 0.12, 0.08]], quest: [[74, 0, 0.1], [69, 0.1, 0.1], [74, 0.2, 0.22]], hupe: [[62, 0, 0.18], [66, 0, 0.18]], kuss: [[88, 0, 0.12]],
  // Für die Filme. [Ton, Beginn, Dauer, Zielton, Klangart]
  knack: [[90, 0, 0.04], [52, 0.03, 0.07]], plumps: [[52, 0, 0.16, 33, 'triangle']], huch: [[64, 0, 0.16, 83, 'sine']], pfeif: [[96, 0, 0.9, 60, 'sine']], hopp: [[60, 0, 0.1, 76, 'sine']], wusch: [[40, 0, 0.9, 74, 'sawtooth'], [74, 0.8, 0.7, 34, 'sawtooth']],
  bremse: [[86, 0, 0.14, 81, 'sawtooth']], zirp: [[103, 0, 0.05, 0, 'sine'], [103, 0.1, 0.05, 0, 'sine'], [103, 0.2, 0.05, 0, 'sine']], schnarch: [[38, 0, 0.5, 45, 'sawtooth'], [50, 0.6, 0.4, 62, 'sine']], tusch: [[48, 0, 0.14], [48, 0.16, 0.5], [55, 0.16, 0.5], [60, 0.16, 0.5]],
  sirene: [[69, 0, 0.4, 88, 'sawtooth'], [88, 0.4, 0.35, 74, 'sawtooth'], [74, 0.75, 0.35, 90, 'sawtooth'], [90, 1.1, 0.5, 70, 'sawtooth']],
};
export function ton(name) {
  if (!opt.ton || !ac) return; const t = ac.currentTime + 0.01;
  if (name === 'weinen') { for (let i = 0; i < 3; i++) note(79 + i % 2, t + i * 0.28, 0.24, 'triangle', 0.045, 72); return; }
  for (const [n, s, d, ziel, art] of LAUTE[name] || []) note(n, t + s, d, art || (name === 'kuss' ? 'sine' : 'square'), art === 'sawtooth' ? 0.022 : 0.04, ziel);
}
export const toene = ['weinen', ...Object.keys(LAUTE)];
const LIED = { tag: [[60, 64, 67, 72, 71, 67, 64, 67], [57, 60, 64, 69, 67, 64, 60, 64], [53, 57, 60, 65, 64, 60, 57, 60], [55, 59, 62, 67, 65, 62, 59, 62]], action: [[57, 69, 64, 69, 60, 72, 64, 69], [55, 67, 62, 67, 59, 71, 62, 67], [53, 65, 60, 65, 57, 69, 60, 65], [52, 64, 59, 64, 56, 68, 59, 62]], nacht: [[64, 0, 67, 0, 72, 0, 67, 0], [62, 0, 65, 0, 71, 0, 65, 0], [60, 0, 64, 0, 69, 0, 64, 0], [62, 0, 67, 0, 71, 0, 67, 0]] };
export const musikJetzt = () => (musikAn ? stimmung : null);
export function musik(s) { stimmung = s; musikAn = !!s; }
setInterval(() => {
  if (!ac || !musikAn || !opt.musik || document.hidden || G.pausiert || ac.state !== 'running') { naechste = 0; return; }
  if (naechste < ac.currentTime) naechste = ac.currentTime + 0.05;
  const dt = { tag: 0.23, action: 0.15, nacht: 0.4 }[stimmung];
  while (naechste < ac.currentTime + 0.3) {
    const takt = LIED[stimmung][Math.floor(schritt / 8) % 4], n = takt[schritt % 8];
    if (n) note(n + 12, naechste, dt * 0.9, 'triangle', 0.022);
    if (schritt % 4 === 0) note(takt[0] - 12, naechste, dt * 3, 'triangle', 0.03);
    naechste += dt; schritt++;
  }
}, 120);
export const vibriere = (ms) => { if (opt.wackeln) try { navigator.vibrate?.(ms); } catch { /* nicht verfügbar */ } };
