// Was ein Skill-Level bewirkt: eine Stelle für die Minispiele, den Aufstieg, das Menü und die Tests.
// l = Level 1-10, s = Zuschlag für die Schwierigkeit (Quest, Alter, Liegestreik ...)
import alltag from '../daten/alltag.js';
import { gesten, regeln as zwei } from '../daten/beziehung.js';
import cfg from '../daten/einstellungen.js';
import kniffe from '../daten/kniffe.js';
import { rituale } from '../daten/familienwerte.js';
import { regeln as bund } from '../daten/geschwister.js';
import { raumdeckung as team } from '../daten/familie.js';
import { verdaddeln, unordnung } from '../daten/freunde.js';
import { regeln as besonders } from '../daten/besonders.js';
import { zubereitung as tasse } from '../daten/getraenke.js';
const sonder = besonders.schnee;
// Entspanntheit: Faktor auf die Uhr, 1 = normal. Bewusst wenig pro Level
export const uhrFaktor = (l) => 1 - (l - 1) * cfg.uhrProLevel;
// Logistik: wie gut du im Schnee vorankommst (1 = wie immer) und wie lange das Aufräumen nach einem Besuch dauert
export const schneeTempo = (l, rad) => { const b = rad ? sonder.rad : sonder.tempo; return b + (1 - b) * (l - 1) * sonder.proLogistik; };
export const aufraeumZeit = (l) => unordnung.allein[0] - (l - 1) * unordnung.allein[1];
export const schneeanzugZeit = (l) => 14 - l; // kind:selbst: so viel länger dauert das Anziehen
const kl = (v, a, b) => Math.max(a, Math.min(b, v));
export const werte = {
  zeitpunkt: (l, s = 0) => ({ breite: kl(13.5 + l * 2 - s * 4, 8, 36), tempo: 100 - l * 3 + s * 9 }),
  takt: (l, s = 0) => ({ schritte: kl(10 - Math.floor(l / 2) + s, 5, 12), fenster: 0.72 + l * 0.05 - s * 0.05 }),
  merken: (l, s = 0) => ({ anzahl: kl(5 - (l >= 3) - (l >= 7) + s, 3, 6), zeigen: 380 + l * 25 - s * 40 }),
  schleichen: (l, s = 0) => ({ tempo: 16 + l * 1.7, warnung: Math.max(0.3, 0.42 + l * 0.035 - s * 0.05) }),
  formular: (l, s = 0) => ({ zeit: 9 + l * 0.8 - s }),
  zaehne: (l) => ({ kraft: 0.016 + l * 0.0014, zeit: 26 + l }),
  loeffel: (l) => ({ zeit: 24 + l }),
  anziehen: (l) => ({ zeit: 24 + l }),
  tesafilm: (l, s = 0) => ({ halt: 105 + l * 13 - s * 10, zeit: 27 + l, neu: 4.2 + l * 0.35 - s * 0.5 }),
  suchen: (l, s = 0) => ({ kram: Math.round(32.5 - l * 1.4) + s * 4, zeit: 20 + l, blitz: 0.33 + l * 0.03, finger: 2.3 + l * 0.2, wurf: 4.4 + l * 0.35 - s * 0.5 }), // blitz: ab so viel Restzeit glitzert es; wurf: Sekunden, bis das Kind etwas dazuwirft
  jonglieren: (l, s = 0) => ({ fall: 32 - l * 1.1 + s * 2, reaktion: 1.5 + l * 0.12 - s * 0.15, zeit: 15 }),
  flecken: (l, s = 0) => ({ fassung: 210 + l * 24 - s * 20, zeit: 25 + l, neu: 4 + l * 0.3 - s * 0.5 }),
  querbett: (l, s = 0) => ({ luft: Math.max(2, 3 + Math.floor(l / 2) - s), tipp: 80 - l * 5 + s * 10 }), // luft: so viele Handgriffe mehr als nötig, tipp: Sekunden, bis die Lösung blinkt
};
const zahl = (v, n = 1) => v.toFixed(n).replace('.', ',');
// Lesbar: [Bezeichnung, Wert]
const LESBAR = {
  zeitpunkt: (w) => [['Grüner Bereich', `${Math.round(w.breite)} %`], ['Zeigertempo', `${Math.round(w.tempo)}`]],
  takt: (w) => [['Wiegeschritte', `${w.schritte}`], ['Zeit pro Schritt', `${zahl(w.fenster, 2)} s`]],
  merken: (w) => [['Zu merken', `${w.anzahl} Schritte`], ['Jeder leuchtet', `${zahl(w.zeigen / 1000, 2)} s`]],
  schleichen: (w) => [['Schleichtempo', `${Math.round(w.tempo)}`], ['Vorwarnung', `${zahl(w.warnung, 2)} s`]],
  formular: (w) => [['Zeit pro Frage', `${zahl(w.zeit)} s`]],
  zaehne: (w) => [['Putzkraft', `${Math.round(w.kraft * 1000)}`], ['Zeit', `${w.zeit} s`]],
  loeffel: (w) => [['Zeit', `${w.zeit} s`]],
  anziehen: (w) => [['Zeit', `${w.zeit} s`]],
  tesafilm: (w) => [['Ziehtempo ohne Reißen', `${Math.round(w.halt)}`], ['Zeit', `${w.zeit} s`]],
  suchen: (w) => [['Kram im Weg', `${w.kram} Teile`], ['Zeit', `${w.zeit} s`], ['Es glitzert nach', `${Math.round(w.zeit * (1 - w.blitz))} s`]],
  jonglieren: (w) => [['Geduld von Chef und Kind sinkt um', `${zahl(w.fall)} pro Sekunde`], ['Reaktionszeit', `${zahl(w.reaktion)} s`]],
  flecken: (w) => [['Lappen hält', `${Math.round(w.fassung / 10)} Züge`], ['Zeit', `${w.zeit} s`]],
  querbett: (w) => [['Handgriffe Spielraum', `${w.luft}`], ['Tipp nach', `${w.tipp} s`]],
};
export const lesbar = (art, l, s) => LESBAR[art](werte[art](l, s));
// Welches Minispiel einen Skill am besten zeigt
const ART = { verhandeln: 'zaehne', basteln: 'tesafilm', buerokratie: 'formular', einbruch: 'zeitpunkt', reparieren: 'zeitpunkt', spuernase: 'suchen', flecken: 'flecken', multitasking: 'jonglieren' };
for (const a of alltag) ART[a.skill] ||= a.spiel.art;
// Kaffee und Tee: wie stark sie wirken und wie oft der Deckel drauf war
export const trankFaktor = (l) => 1 + (l - 1) * tasse.proLevel;
export const thermoChance = (l) => l < tasse.thermo ? 0 : (l - tasse.thermo + 1) * tasse.thermoProLevel;
// Was ein Skill auf welchem Level freischaltet: [[Level, Name], ...]
export const freischaltungen = (id) => [...(id === 'beziehung' ? gesten.map((g) => [g.level, g.name]) : []), ...kniffe.filter((k) => k.skill === id).map((k) => [k.level, k.name]), ...rituale.filter((q) => 'bande:' + q.von === id).map((q) => [q.ab, `Ritual „${q.name}“`]), ...(id === 'zubereiten' ? [[tasse.thermo, 'Deckel drauf']] : [])].sort((a, b) => a[0] - b[0]);
const EIGEN = {
  logistik: (l) => [['Zu Fuß schneller', `${l * 2} %`], ['Schnee bremst dich', `${Math.round((1 - schneeTempo(l)) * 100)} %`], ['Alles allein aufräumen', `${aufraeumZeit(l)} Minuten`], ['Spielraum im vollen Bett', `${werte.querbett(l).luft} Handgriffe`]],
  entspanntheit: (l) => [['Die Uhr läuft', l > 1 ? `${Math.round((1 - uhrFaktor(l)) * 100)} % langsamer` : 'noch ganz normal'], ['Am Handy hängen bleiben', `${Math.round(Math.max(verdaddeln.min, verdaddeln.basis - (l - 1) * verdaddeln.proLevel) * 100)} %`]],
  nerven: (l) => [['Geschrei kostet', `${l * 7} % weniger Ruhe`]],
  glueck: (l) => [['Gestörte Pausen', `${zahl(l * 1.5)} % seltener`]],
  magen: (l) => [['Kaltes und Bitteres wirkt zu', `${35 + l * 6} %`]],
  einhand: (l) => [['Alltag mit Kind auf dem Arm', `${l * 3} % schneller`]],
  radar: (l) => [['Zwischenfälle kommen', `${l * 4} % später`]],
  sekundenschlaf: (l) => [['Du wirst', `${zahl(l * 2.5)} % langsamer müde`]],
  beziehung: (l) => [['Überraschungen für dich', `${zahl(zwei.chance.proStufe * 50 * l)} % wahrscheinlicher`], ['Gut Gemeintes geht schief', `${zahl(zwei.panne.proDu * 100 * l)} % seltener`]],
  zubereiten: (l) => [['Jede Tasse erholt', `${Math.round((trankFaktor(l) - 1) * 100)} % mehr`], ['Kleines Kunstwerk', `${Math.round(l * tasse.kunst * 100)} %`], ['Deckel rettet die Wärme', `${Math.round(thermoChance(l) * 100)} %`]],
  'partner:aufmerksam': (l) => [['Überrascht dich', `${zahl(zwei.chance.proStufe * 50 * l)} % wahrscheinlicher`]],
  'kind:essen': (l) => [['Wird hungrig', `${l * 3} % langsamer`]],
  'kind:mut': (l) => [['Braucht Nähe', `${l * 3} % langsamer`]],
  'bande:harmonie': (l) => [['Weniger Streit', `${Math.round((l - 1) * bund.streit.harmonie * 100)} %`], ['Spielen von allein länger', `${Math.round((l - 1) * bund.laenger.harmonie)} Minuten`], ['Große helfen Kleinen', `${Math.round((bund.helfer.basis + (l - 1) * bund.helfer.harmonie) * 100)} % Chance`], ['Preis: Kichern im Bett', `plus ${Math.round(l * bund.kichern.harmonie * 100)} %`]],
  'bande:unfug': (l) => [['Spielen von allein länger', `${Math.round((l - 1) * bund.laenger.unfug)} Minuten`], ['Preis: Sie hecken etwas aus', `plus ${Math.round((l - 1) * bund.komplott.unfug * 100)} %`], ['Preis: Blödsinn bei Aufgaben', `${Math.round(Math.min(bund.bloedsinn.max, bund.bloedsinn.basis + (l - 1) * bund.bloedsinn.unfug) * 100)} % Chance`]],
  'bande:team': (l) => [['Kraft reicht pro Kind', `${zahl(100 / (team.kostet - (l - 1) * team.proLevel))} Stunden`], ['Packt an', `alle ${Math.round(team.takt[0] - (l - 1) * team.takt[1])} Minuten`], ['Kommt bei Notruf', `${Math.round(Math.min(0.9, team.notruf.chance[0] + (l - 1) * team.notruf.chance[1]) * 100)} %`]],
  'partner:sehen': (l) => [['Hilft ungefragt', `${6 + l * 7} % Chance`]],
};
for (const k of ['wickeln', 'kochen', 'einschlafen']) EIGEN['partner:' + k] = (l) => [['Übernimmt allein', `${Math.round(50 + l * 14)} Minuten, wenn alles so sitzt`]];
// Wirkung eines Skills auf diesem Level
export function wirkungVon(id, l) { id = id.replace(/^kind\d:/, 'kind:'); return EIGEN[id]?.(l) || (ART[id] ? lesbar(ART[id], l) : [['Chance bei schweren Proben', `${Math.round(Math.max(8, Math.min(95, 55 + (l - 5) * 12)))} %`]]); }
// Was erschwert eine Alltagsaufgabe gerade? Erster passender Eintrag aus alltag.js, sonst null
export function erschwernis(a, stufe, flags = {}) {
  return (a.erschwert || []).find((e) => stufe >= (e.ab ?? 1) && stufe <= (e.bis ?? 13) && (!e.wenn || flags[e.wenn]) && (!e.ausser || !flags[e.ausser])) || null;
}
