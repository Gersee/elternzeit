// Stadtplan: die ganze Stadt auf einen Blick, mit Gebäuden, dir und deinem Ziel. Die Uhr steht, solange er offen ist.
// Welche Orte erscheinen, steht in stadt() in karte.js (k.plan).
import { G } from './zustand.js';
import { el, oeffne, schliesse } from './ui.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';

const T = 16;
function malePlan(k) {
  const c = el('canvas', { width: k.b * T, height: k.h * T, role: 'img', 'aria-label': 'Stadtplan' }), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(k.bild(), 0, 0); for (const d of [...k.dinge].sort((a, b) => a.sort - b.sort)) d.mal(x, d.x, d.y); return c;
}
// Ort auf dem Plan in Prozent, am Rand bleibt er sichtbar
export const lage = (k, p) => [p.x / (k.b * T), p.y / (k.h * T)].map((v) => Math.max(2, Math.min(98, v * 100)));
// Gehört das Ziel zu einem Ort auf dem Plan? Alles in der Wohnung ist "Zuhause"
export const zielOrt = (k, ziel) => !ziel ? null : k.innen(ziel.x, ziel.y) ? k.plan.find((o) => o.id === 'haustuer') : k.plan.find((o) => { const e = k.orte[o.id]; return Math.hypot(e.x - ziel.x, e.y - ziel.y) < 24; }) || null;
export function zeigePlan(ich, ziel) {
  if (G.halt || G.schau || G.pausiert) return; const k = G.stadt, z = zielOrt(k, ziel), setz = (e, p) => { const [a, b] = lage(k, p); e.style.left = a + '%'; e.style.top = b + '%'; return e; };
  return new Promise((fertig) => {
    const zu = () => { ton('klick'); schliesse(); fertig(); }, orte = [...k.plan].sort((a, b) => a.name.localeCompare(b.name, 'de')); ton('klick');
    oeffne(el('div', { class: 'dlg' }, el('header', {}, iconEl('karte', 38), el('h2', { id: 'dlgtitel' }, 'Stadtplan')),
      el('div', { class: 'plan' }, malePlan(k), k.plan.map((o) => setz(el('i', { class: 'ort' + (o === z ? ' ziel' : ''), title: o.name }, iconEl(o.icon, 20)), o)), setz(el('i', { class: 'du', title: 'Du' }), ich)),
      el('ul', { class: 'legende-plan' }, el('li', {}, el('i', { class: 'du' }), 'Du bist hier'), orte.map((o) => el('li', { class: o === z ? 'ziel' : '' }, iconEl(o.icon, 24), el('span', {}, o.name, o === z ? ' (dein Ziel)' : '')))),
      el('div', { class: 'optionen' }, el('button', { class: 'knopf haupt', type: 'button', onclick: zu }, 'Alles klar'))), 'Stadtplan');
  });
}
