// Figur gestalten: dieselben Felder für dich, {partner} und jedes Kind, am Anfang und später im Spiel.
import { G, saubereFigur } from './zustand.js';
import { el, schirm, schirmWeg, $ } from './ui.js';
import { figur } from './figuren.js';
import { HAUT, HAAR, OBEN, HOSE, FRISUR } from './figurwahl.js';
import { ton } from './ton.js';

export const malen = (c, f, o) => { const x = c.getContext('2d'); x.clearRect(0, 0, 24, 32); x.drawImage(figur(f, 0, 0, o), 0, 0); };
// f = Figur, w = 'ich' | 'partner' | 'kind'. neu() zeichnet die Seite neu, geschlecht(v) stellt Mama/Papa oder Mädchen/Junge um
export function figurFelder(f, w, neu, geschlecht = (v) => { f.w = v; }) {
  const c = el('canvas', { width: 24, height: 32, role: 'img', 'aria-label': 'Vorschau' }); malen(c, f, { groesse: w === 'kind' ? 3 : 0 });
  const farben = (n, feld, l) => el('div', { class: 'feld' }, el('span', {}, n), el('div', { class: 'farben' }, l.map((q, i) => { const b = el('button', { type: 'button', 'aria-label': `${n} ${i + 1}`, 'aria-pressed': String(f[feld] === q), onclick: () => { f[feld] = q; neu(); } }); b.style.background = q; return b; })));
  const wahlen = (n, feld, l) => el('div', { class: 'feld' }, el('span', {}, n), el('div', { class: 'wahl' }, l.map(([v, q]) => el('button', { type: 'button', 'aria-pressed': String(f[feld] === v), onclick: () => { if (feld === 'w') geschlecht(v); else f[feld] = v; neu(); } }, q))));
  const name = el('input', { value: f.name, maxlength: 14, autocomplete: 'off', oninput: (e) => { f.name = e.target.value; } });
  return el('div', { class: 'bogen' }, el('div', { class: 'figurwahl' }, c, el('div', { class: 'skills' }, el('label', { class: 'feld' }, el('span', {}, 'Name'), name), w === 'kind' ? wahlen('Kind', 'w', [[true, 'Mädchen'], [false, 'Junge']]) : wahlen(w === 'ich' ? 'Ich bin' : 'Das ist', 'w', [[true, 'Mama'], [false, 'Papa']]))), w === 'ich' ? wahlen('Ohne das geht morgens nichts', 'trinkt', [['kaffee', 'Kaffee'], ['tee', 'Tee']]) : null, wahlen('Frisur', 'frisur', Object.entries(FRISUR).filter(([k]) => w !== 'kind' || k !== 'glatze')), farben('Haarfarbe', 'haar', HAAR), farben('Haut', 'haut', HAUT), farben('Oberteil', 'oben', OBEN), farben('Hose', 'hose', HOSE), w !== 'kind' && !f.w ? wahlen('Bart', 'bart', [[true, 'Ja'], [false, 'Nein']]) : null);
}
// Ein Kind gestalten, mitten im Spiel. Liefert die fertige Figur. neu() lost eine neue aus, falls angegeben
export function figurEditor({ titel, text, figur: start, neu }) {
  return new Promise((fertig) => {
    let f = { ...start }; G.halt++; const zu = () => { ton('gut'); G.halt--; schirmWeg(); fertig(saubereFigur(f)); };
    const zeichne = (oben = $('schirm').scrollTop) => { schirm(el('div', { class: 'seite editor' }, el('div', {}, el('h2', {}, titel), el('p', {}, text)), figurFelder(f, 'kind', zeichne), el('div', { class: 'reihe unten' }, neu ? el('button', { class: 'knopf', type: 'button', onclick: () => { f = neu(); ton('klick'); zeichne(); } }, 'Zufall') : null, el('button', { class: 'knopf haupt', type: 'button', onclick: zu }, 'So soll es sein')))); $('schirm').scrollTop = oben; };
    zeichne(0);
  });
}
