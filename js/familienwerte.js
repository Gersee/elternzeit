// Familienwerte ab dem zweiten Kind: Rituale, Familienmotto und Familienband, ohne Oberfläche (die steht in familienrat.js). Inhalte und Zahlen in daten/familienwerte.js.
import { werte, rituale, motto as rat, band } from '../daten/familienwerte.js';
import { G, level } from './zustand.js';

export const IDS = Object.keys(werte);
const aktiv = () => (G.S?.babys.length || 0) > 0;
export const mottoWert = (k, sonst) => (aktiv() && rat.wahl[G.S.motto]?.[k]) ?? sonst;
const ritual = (id) => { const r = rituale.find((q) => q.id === id); return aktiv() && level('bande:' + r.von) >= r.ab ? r : null; };
export const plus = (id, sonst = 0) => ritual(id)?.wert ?? sonst;      // Vorteil eines Rituals oder der Ersatzwert, solange es fehlt
export const preis = (id, sonst = 0) => ritual(id)?.preisWert ?? sonst; // und sein Nachteil
export const summe = () => IDS.reduce((n, k) => n + level('bande:' + k), 0);
export const rang = () => aktiv() ? Math.max(0, band.raenge.findLastIndex(([ab]) => summe() >= ab)) : 0;
export const rangName = () => band.raenge[rang()];
// So viel leichter trägt sich der Alltag: Faktor auf die Bedürfnisse aller Kinder
export const entlastung = () => 1 - rang() * band.proRang;
