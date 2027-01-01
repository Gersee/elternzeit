// Familienrat: das Motto wählen und die Familienwerte nach dem zweiten Kind vorstellen. Texte in daten/familienwerte.js.
import { werte, motto as rat, einstieg } from '../daten/familienwerte.js';
import { G, herz, speichern } from './zustand.js';
import { IDS } from './familienwerte.js';
import { dialog } from './ui.js';
import { ton, vibriere } from './ton.js';
import { grosseFeier } from './anzeigen.js';

export async function familienrat() {
  const S = G.S, l = IDS, i = await dialog({ titel: rat.titel, text: rat.text, icon: 'haus', optionen: [...l.map((k) => ({ text: rat.wahl[k].name + (S.motto === k ? ' (gilt gerade)' : ''), zusatz: `${rat.wahl[k].plus}. Der Preis: ${rat.wahl[k].preis}` })), { text: S.motto ? 'Alles bleibt, wie es ist' : 'Vertagt' }] });
  if (!l[i] || l[i] === S.motto) return false; S.motto = l[i]; S.sperre.motto = 9999; herz(3); ton('gut');
  await dialog({ titel: rat.wahl[l[i]].name, text: rat.danach, icon: werte[l[i]].icon, chips: [[rat.wahl[l[i]].plus, true], [rat.wahl[l[i]].preis, false]] }); return true;
}
// Einmalig nach der Geburt des zweiten Kindes, bei alten Spielständen mit Geschwistern beim ersten Laden
export async function vorstellen() {
  const S = G.S; if (S.flags.familienwerte || !S.babys.length) return; S.flags.familienwerte = true; ton('aufstieg'); vibriere([30, 40, 60]);
  await grosseFeier({ titel: einstieg.titel, icon: 'haus', gross: einstieg.gross, spruch: einstieg.satz, klein: einstieg.klein, optionen: [{ text: einstieg.knopf }] }); await familienrat(); speichern();
}
