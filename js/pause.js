// Pause auf Knopfdruck: hält alles an, auch Minispiele, Filme, Meldungen und Musik. Für Störungen aus der echten Welt.
// Alles, was von allein weiterläuft, fragt G.pausiert ab: die Bildschleifen selbst, der Rest über warte() in ui.js.
import { G, speichern, wahl } from './zustand.js';
import { $, el } from './ui.js';
import { eingabeStopp } from './eingabe.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';

const SAETZE = ['Die Uhr steht, alle stehen still. Auch das Kind. Genieß den Anblick.', 'Geh ruhig. Hier läuft nichts weg. Das gibt es nur im Spiel.', 'Jemand hat gerufen, oder? Alles wartet hier auf dich.'];
// Normale Dialoge und Einblendungen warten ohnehin oder sind gleich vorbei
const geht = () => !G.pausiert && !!G.S && document.body.classList.contains('imSpiel') && $('blende').hidden && (!$('dlg').open || !!$('dlg').querySelector('.spiel'));
export function pausiere() {
  if (!geht()) return false; const d = $('pausebild');
  G.pausiert = true; eingabeStopp(); if (!G.schau) speichern();
  d.replaceChildren(el('div', { class: 'dlg' }, iconEl('pause', 72), el('h2', { id: 'pausetitel' }, 'Pause'), el('p', {}, wahl(SAETZE)), el('button', { class: 'knopf haupt', type: 'button', onclick: weiter }, 'Weiter geht’s')));
  d.oncancel = (e) => { e.preventDefault(); weiter(); }; d.showModal(); return true;
}
export function weiter() { if (!G.pausiert) return; $('pausebild').close(); G.pausiert = false; ton('klick'); }
export const pauseKnopf = () => el('button', { class: 'pauseknopf', type: 'button', 'aria-label': 'Spiel pausieren', onclick: (e) => { e.stopPropagation(); pausiere(); } }, iconEl('pause', 28));
// P schaltet um, außer wenn gerade Buchstaben getippt werden (G.schreibt). Während der Pause bekommt das Spiel darunter keine Tastendrücke, auch Minispiele nicht
export function pauseStart() {
  addEventListener('keydown', (e) => {
    if (e.code === 'KeyP' && !(G.schreibt && !G.pausiert) && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) { if (G.pausiert) weiter(); else if (!pausiere()) return; e.preventDefault(); e.stopImmediatePropagation(); } else if (G.pausiert) e.stopImmediatePropagation();
  }, true);
}
