// Neue Version da? Auf dem Startbildschirm lädt das Spiel von allein neu, mitten im Spiel erscheint oben eine Leiste.
// Ohne Service Worker: Verglichen wird daten/version.js auf dem Server mit der laufenden Version.
// Apps auf dem Homescreen werden oft nur aufgeweckt statt neu gestartet, deshalb auch bei jeder Rückkehr prüfen.
import version from '../daten/version.js';
import { G, speichern } from './zustand.js';
import { $, el } from './ui.js';

const MERKER = 'elternzeit-aktualisiert', PAUSE = 60_000, TAKT = 30 * 60_000;
export const lies = (text) => /^export default '(\d+\.\d+\.\d+)';/m.exec(text)?.[1] || '';
export function neuer(a, b) { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; }
// Alle Dateien der eigenen Seite, die gerade geladen sind. Die Startseite gehört immer dazu
export const dateien = (namen, seite) => { const u = new URL(seite); u.hash = ''; return [...new Set([u.href, ...namen.filter((n) => n.startsWith(u.origin + '/') && !/\/daten\/version\.js\?/.test(n))])]; };

const merke = (v) => { try { sessionStorage.setItem(MERKER, v); return true; } catch { return false; } };
const gemerkt = () => { try { return sessionStorage.getItem(MERKER); } catch { return null; } };
let letzte = 0, gefunden = '', verschoben = '', beschaeftigt = false;

function leiste(...inhalt) {
  const b = $('update'); b.replaceChildren(...inhalt); b.hidden = !inhalt.length; document.body.classList.toggle('mitLeiste', !b.hidden);
  if (!b.hidden) document.body.style.setProperty('--leisteHoch', b.offsetHeight + 'px');
}
const knopf = (text, tu, aus) => el('button', { type: 'button', onclick: tu, disabled: !!aus }, text);
function zeige(text = `Version ${gefunden} ist da.`) { leiste(el('span', {}, text), knopf('Aktualisieren', () => aktualisiere()), knopf('Später', () => { verschoben = gefunden; leiste(); })); }

// Erst speichern, dann alle Dateien frisch holen, dann neu laden. Der Zwischenspeicher des Browsers würde sonst Altes und Neues mischen
async function aktualisiere() {
  if (beschaeftigt) return;
  if (G.S && (G.halt || G.schau)) return zeige('Erst noch diesen Moment zu Ende bringen, dann aktualisieren.');
  beschaeftigt = true; if (G.S) G.halt++;
  try {
    if (G.S && !speichern()) return zeige('Dein Spielstand lässt sich gerade nicht speichern. Deshalb bleibt alles, wie es ist.');
    leiste(el('span', {}, `Version ${gefunden} wird geladen …`));
    await Promise.all(dateien(performance.getEntriesByType('resource').map((e) => e.name), location.href).map(async (u) => { const a = await fetch(u, { cache: 'reload' }); if (!a.ok && a.status !== 404) throw new Error(a.status); await a.arrayBuffer(); }));
    merke(gefunden); location.reload(); await new Promise(() => {});
  } catch { zeige('Gerade keine Verbindung. Das Spiel läuft normal weiter.'); } finally { beschaeftigt = false; if (G.S) G.halt--; }
}
const ruhig = () => !G.S && !$('dlg').open && !!document.querySelector('#schirm:not([hidden]) .titel');
export async function pruefe() {
  if (document.hidden || beschaeftigt || Date.now() - letzte < PAUSE) return; letzte = Date.now();
  try { const a = await fetch('daten/version.js?frisch', { cache: 'no-store' }); if (!a.ok) return; const v = lies(await a.text()); if (!v || !neuer(v, version)) return; gefunden = v; } catch { return; } // ohne Netz: nächstes Mal
  // Hat das automatische Laden schon einmal nichts gebracht, entscheidet die Hand
  if (ruhig() && gemerkt() !== gefunden && merke(gefunden)) return aktualisiere();
  if (verschoben !== gefunden) zeige();
}
export function updateWache() {
  if (gemerkt() === version) { try { sessionStorage.removeItem(MERKER); } catch { /* egal */ } leiste(el('span', {}, `Aktualisiert auf Version ${version}. Dein Spielstand ist noch da.`)); setTimeout(() => { if (!gefunden) leiste(); }, 5000); }
  pruefe(); addEventListener('visibilitychange', pruefe); addEventListener('pageshow', pruefe); addEventListener('online', pruefe); setInterval(pruefe, TAKT);
}
