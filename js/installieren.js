// Komforthinweise: erklären, wo der Spielstand liegt und wie man das Spiel als App ablegt. Öffnen nur auf Knopfdruck.
import { texte as T, anleitungen } from '../daten/installieren.js';
import { dieses, alsApp } from './geraet.js';
import { laden } from './zustand.js';
import { el, oeffne, schliesse } from './ui.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';

// Chrome, Edge und Samsung melden, wenn sie direkt installieren können. Das kann auch erst kommen, wenn das Overlay schon offen ist.
let angebot = null, fertig = false, zeichne = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); angebot = e; zeichne?.(); });
addEventListener('appinstalled', () => { angebot = null; fertig = true; zeichne?.(); });

// Bittet den Browser, den Spielstand bei knappem Speicher nicht zu löschen. Firefox würde dafür nachfragen, deshalb dort nicht.
export function speicherSchuetzen() { if (!/Firefox\//.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {}); }

export function zeigeHinweis() {
  return new Promise((weiter) => {
    const a = anleitungen[dieses()], alt = laden(), inhalt = el('div', { class: 'dlg hinweis' });
    const zu = () => { zeichne = null; schliesse(); weiter(); };
    const installiere = async () => { const e = angebot; angebot = null; ton('klick'); await e.prompt().catch(() => {}); zeichne?.(); };
    zeichne = () => {
      const direkt = !!angebot && !fertig, kopf = el('header', {}, iconEl('herz', 38), el('h2', { id: 'dlgtitel' }, T.titel));
      const los = el('button', { class: 'knopf' + (direkt ? '' : ' haupt'), type: 'button', onclick: () => { ton('klick'); zu(); } }, direkt && !fertig ? 'Erst mal so spielen' : 'Alles klar');
      const mitte = fertig ? [el('p', {}, T.fertig)] : [
        el('p', {}, T.speicher), el('p', { class: 'warnung' }, a.warnung),
        a.eigenerSpeicher ? el('p', {}, alt ? T.eigenerAlt.replace('{kind}', alt.kind.name) : T.eigener) : null,
        el('p', {}, direkt ? T.knopfText : a.ohneApp ? T.ohneApp : T.app),
        direkt ? null : el('section', {}, el('h3', {}, a.name), el('ol', {}, a.schritte.map((s) => el('li', {}, s))))];
      const knopf = direkt ? el('button', { class: 'knopf haupt', type: 'button', onclick: installiere }, 'Als App installieren') : null;
      inhalt.replaceChildren(...[kopf, ...mitte, fertig ? null : el('small', {}, T.fuss), el('div', { class: 'optionen' }, knopf, los)].filter(Boolean));
      (knopf || los).focus({ preventScroll: true });
    };
    oeffne(inhalt, T.titel); document.getElementById('dlg').oncancel = (e) => { e.preventDefault(); zu(); }; zeichne();
  });
}
// Knopf für den Startbildschirm. In der installierten App gibt es nichts mehr zu erklären, dort fehlt er
export const hinweisKnopf = () => alsApp() ? null : el('button', { class: 'knopf schraffiert', type: 'button', onclick: () => { ton('klick'); zeigeHinweis(); } }, 'Komforthinweise', el('small', {}, T.knopfZeile));
