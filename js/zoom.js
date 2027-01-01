// Kein Zoom durch den Browser: Das Spiel füllt den Bildschirm selbst, und ein verschobener Ausschnitt verdeckt die Anzeigen.
// Die meiste Arbeit machen der viewport in index.html, touch-action und Eingabefelder ab 16px in stil.css.
// Safari auf iOS erlaubt das Aufziehen mit zwei Fingern trotzdem, deshalb hier die eigenen Gesten von Safari.
import { ansichtZurueck } from './ui.js';
export function zoomSperre() {
  const nein = (e) => e.preventDefault();
  for (const g of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(g, nein, { passive: false });
  document.addEventListener('focusout', (e) => { if (e.target instanceof HTMLInputElement) setTimeout(() => { if (!(document.activeElement instanceof HTMLInputElement)) ansichtZurueck(); }, 50); });
}
