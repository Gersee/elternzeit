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
import { regeln as quatsch } from '../daten/quatsch.js';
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
  lachen: (l, s = 0) => ({ druck: 31 - l * 1.4 + s * 3.5, wechsel: 1.05 + l * 0.04 - s * 0.05, zeit: 14 }), // druck: pro Sekunde, solange der Mundwinkel zuckt, wechsel: Sekunden, bis die andere Seite anfängt
  kiste: (l, s = 0) => ({ teile: 12, zeit: 21 + l * 1.3 - s * 2 }),
  leiser: (l, s = 0) => ({ band: 0.14 + l * 0.011 - s * 0.02, zeit: 27 + l }),
  unddann: (l, s = 0) => ({ fragen: kl(5 - (l >= 4) - (l >= 7) - (l >= 10) + s, 2, 6), zeit: 6 + l * 0.5 - s * 0.5 }),
  guckmal: (l, s = 0) => ({ blick: 0.44 - l * 0.02 + s * 0.02, zeit: 20 }),
  burg: (l, s = 0) => ({ halt: l * 0.022 - s * 0.05, pause: 10 + l * 0.2 }), // halt: so viel von jeder Welle stecken die Türme weg
  schneeball: (l, s = 0) => ({ warnung: 0.42 + l * 0.05 - s * 0.08, zeit: 27 }),
  rodeln: (l, s = 0) => ({ lenkung: 2.4 + l * 0.6 - s * 0.8, strecke: 1450, platz: 36 + l * 1.5 }), // lenkung: wie schnell der Schlitten reagiert, platz: Abstand der Hindernisse
  // Nur an einem Ort, siehe drinnenspiele.js und unterwegsspiele.js
  stiefel: (l, s = 0) => ({ zeigen: 1.6 + l * 0.3 - s * 0.2, zeit: 21 + l * 1.7, paare: 6, tausch: 4.5 + l * 0.3 }), // zeigen: Sekunden zum Merken
  psst: (l, s = 0) => ({ luft: 0.95 + l * 0.09 - s * 0.12, zeit: 24 }), // luft: Sekunden vom Aufstehen bis zum Ruf
  glas: (l, s = 0) => ({ wackeln: 0.3 - l * 0.011 + s * 0.03, zeit: 22 }),
  strophen: (l, s = 0) => ({ fenster: 0.17 + l * 0.011 - s * 0.02, krabbeln: 21 - l * 0.8 + s * 2, zeit: 25 }), // fenster: so weit darf ein Klatscher danebenliegen
  monster: (l, s = 0) => ({ schein: 17 + l, leuchten: 2 - l * 0.09 + s * 0.15, zeit: 40 }),
  kette: (l, s = 0) => ({ birnen: kl(10 - (l >= 4) - (l >= 8) + s, 8, 12), querkabel: 3 - (l >= 6), zeit: 40 + l * 2.5 }),
  turm: (l, s = 0) => ({ schwung: 122 - l * 5 + s * 8, mitte: 10 + l * 0.6, kippt: 5.6 - l * 0.28 + s * 0.2, weg: 9 }), // schwung: Tempo des Essens, kippt: wie stark der Turm nachgibt
  auge: (l, s = 0) => ({ kribbeln: 0.84 - l * 0.026 + s * 0.03, tempo: 0.27, zeit: 30 }), // kribbeln: ab so viel Gefahr meldet sich der Nacken
  schlange: (l, s = 0) => ({ greift: 6 + l * 0.8 - s, tempo: 47 - l * 0.6 + s * 3, zeit: 32 + l }),
  sehen: (l, s = 0) => ({ tempo: 98 - l * 4 + s * 4, zeit: 20 + l * 1.5 }),
  zootier: (l, s = 0) => ({ verdeckt: 0.78 - l * 0.03 + s * 0.04, zeit: 9 + l * 0.8 - s, fragen: 4 }), // verdeckt: Anteil der Buchstaben, zeit: dazu 0,8 s pro Buchstabe
  tauchen: (l, s = 0) => ({ luft: 3.3 + l * 0.38 - s * 0.3, zeit: 32 }),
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
  lachen: (w) => [['Lachdruck steigt um', `${zahl(w.druck)} pro Sekunde`], ['Seitenwechsel nach', `${zahl(w.wechsel, 2)} s`]],
  kiste: (w) => [['Zeit zum Aufräumen', `${zahl(w.zeit)} s`]],
  leiser: (w) => [['Der richtige Ton', `${zahl(w.band * 100)} % breit`], ['Zeit', `${w.zeit} s`]],
  unddann: (w) => [['Rückfragen', `${w.fragen}`], ['Zeit pro Antwort', `${zahl(w.zeit)} s`]],
  guckmal: (w) => [['Der Blick wandert', `${zahl(w.blick * 100, 2)} % pro Sekunde`]],
  burg: (w) => [['Türme halten', `${zahl(w.halt * 100)} % der Welle aus`], ['Zeit zwischen den Wellen', `${zahl(w.pause)} s`]],
  schneeball: (w) => [['Zeit zum Ducken', `${zahl(w.warnung, 2)} s`]],
  rodeln: (w) => [['Schlitten gehorcht', `${Math.round(w.lenkung * 10)}`], ['Platz zwischen den Hindernissen', `${Math.round(w.platz)}`]],
  stiefel: (w) => [['Zeit zum Merken', `${zahl(w.zeigen)} s`], ['Zeit zum Suchen', `${zahl(w.zeit)} s`]],
  psst: (w) => [['Zeit bis zum Zwischenruf', `${zahl(w.luft, 2)} s`]],
  glas: (w) => [['Es wackelt', `${zahl(w.wackeln * 100)} % pro Sekunde`]],
  strophen: (w) => [['Klatscher zählt bis', `${zahl(w.fenster, 2)} s daneben`], ['Krabbeltempo', `${zahl(w.krabbeln)}`]],
  monster: (w) => [['Lichtkegel', `${w.schein}`], ['Anleuchten', `${zahl(w.leuchten, 2)} s`]],
  kette: (w) => [['Birnen an der Kette', `${w.birnen}`], ['Zeit zum Entwirren', `${w.zeit} s`]],
  turm: (w) => [['Essen schwingt', `${Math.round(w.schwung)}`], ['Teller trifft man bis', `${zahl(w.mitte)} daneben`], ['Turm kippt', `${zahl(w.kippt, 2)}`]],
  auge: (w) => [['Nacken kribbelt ab', `${Math.round(w.kribbeln * 100)} % Gefahr`]],
  schlange: (w) => [['Kinder kommen mit ab', `${zahl(w.greift + 7)} Schritten`]],
  sehen: (w) => [['Landschaft zieht vorbei', `${Math.round(w.tempo)}`]],
  zootier: (w) => [['Vom Schild verdeckt', `${Math.round(w.verdeckt * 100)} %`], ['Zeit zum Nachdenken', `${zahl(w.zeit)} s`]],
  tauchen: (w) => [['Luft reicht', `${zahl(w.luft)} s`]],
  querbett: (w) => [['Handgriffe Spielraum', `${w.luft}`], ['Tipp nach', `${w.tipp} s`]],
};
// Deeskalation: um so viele Minuten ist ein Wutanfall eher vorbei, und so viel länger dauert es, bis er ansteckt
export const wutKuerzer = (l) => (l - 1) * bund.wut.deeskalation.vorbei;
export const wutFrist = (l) => (l - 1) * bund.wut.deeskalation.frist;
export const lesbar = (art, l, s) => LESBAR[art](werte[art](l, s));
// Welches Minispiel einen Skill am besten zeigt
const ART = { verhandeln: 'zaehne', basteln: 'tesafilm', buerokratie: 'formular', einbruch: 'zeitpunkt', reparieren: 'zeitpunkt', spuernase: 'suchen', flecken: 'flecken', multitasking: 'jonglieren', haltung: 'lachen', deeskalation: 'leiser', erzaehlen: 'unddann', ablenken: 'guckmal', reflexe: 'rodeln' };
for (const a of alltag) ART[a.skill] ||= a.spiel.art;
// Kaffee und Tee: wie stark sie wirken und wie oft der Deckel drauf war
export const trankFaktor = (l) => 1 + (l - 1) * tasse.proLevel;
export const thermoChance = (l) => l < tasse.thermo ? 0 : (l - tasse.thermo + 1) * tasse.thermoProLevel;
// Was ein Skill auf welchem Level freischaltet: [[Level, Name], ...]
export const freischaltungen = (id) => [...(id === 'beziehung' ? gesten.map((g) => [g.level, g.name]) : []), ...kniffe.filter((k) => k.skill === id).map((k) => [k.level, k.name]), ...rituale.filter((q) => 'bande:' + q.von === id).map((q) => [q.ab, `Ritual „${q.name}“`]), ...(id === 'zubereiten' ? [[tasse.thermo, 'Deckel drauf']] : [])].sort((a, b) => a[0] - b[0]);
const EIGEN = {
  logistik: (l) => [['Zu Fuß schneller', `${l * 2} %`], ['Schnee bremst dich', `${Math.round((1 - schneeTempo(l)) * 100)} %`], ['Alles allein aufräumen', `${aufraeumZeit(l)} Minuten`], ['Spielraum im vollen Bett', `${werte.querbett(l).luft} Handgriffe`]],
  entspanntheit: (l) => [['Die Uhr läuft', l > 1 ? `${Math.round((1 - uhrFaktor(l)) * 100)} % langsamer` : 'noch ganz normal'], ['Am Handy hängen bleiben', `${Math.round(Math.max(verdaddeln.min, verdaddeln.basis - (l - 1) * verdaddeln.proLevel) * 100)} %`], ...lesbar('kette', l)],
  deeskalation: (l) => [...lesbar('leiser', l), ['Wutanfälle legen sich', `nach ${Math.round(bund.wut.vorbei - wutKuerzer(l))} Minuten`], ['Geschwister halten durch', `${Math.round(wutFrist(l))} Minuten länger`]],
  nerven: (l) => [['Geschrei kostet', `${l * 7} % weniger Ruhe`], ...lesbar('tauchen', l)],
  glueck: (l) => [['Gestörte Pausen', `${zahl(l * 1.5)} % seltener`]],
  magen: (l) => [['Kaltes und Bitteres wirkt zu', `${35 + l * 6} %`]],
  einhand: (l) => [['Alltag mit Kind auf dem Arm', `${l * 3} % schneller`], ...lesbar('turm', l)],
  radar: (l) => [['Zwischenfälle kommen', `${l * 4} % später`], ...lesbar('auge', l)],
  sekundenschlaf: (l) => [['Du wirst', `${zahl(l * 2.5)} % langsamer müde`]],
  beziehung: (l) => [['Überraschungen für dich', `${zahl(zwei.chance.proStufe * 50 * l)} % wahrscheinlicher`], ['Gut Gemeintes geht schief', `${zahl(zwei.panne.proDu * 100 * l)} % seltener`]],
  zubereiten: (l) => [['Jede Tasse erholt', `${Math.round((trankFaktor(l) - 1) * 100)} % mehr`], ['Kleines Kunstwerk', `${Math.round(l * tasse.kunst * 100)} %`], ['Deckel rettet die Wärme', `${Math.round(thermoChance(l) * 100)} %`]],
  'partner:aufmerksam': (l) => [['Überrascht dich', `${zahl(zwei.chance.proStufe * 50 * l)} % wahrscheinlicher`]],
  'kind:essen': (l) => [['Wird hungrig', `${l * 3} % langsamer`]],
  'kind:albern': (l) => [['Langweilt sich', `${l * 3} % langsamer`], ['Zusammen lachen füllt dein Herz um', `${quatsch.herz(l)}`], ['Preis: Quatsch kommt', l > 1 ? `${Math.round((1 - quatsch.pause(l) / quatsch.pause(1)) * 100)} % früher` : 'ab und zu']],
  'kind:mut': (l) => [['Braucht Nähe', `${l * 3} % langsamer`]],
  'bande:harmonie': (l) => [['Weniger Streit', `${Math.round((l - 1) * bund.streit.harmonie * 100)} %`], ['Spielen von allein länger', `${Math.round((l - 1) * bund.laenger.harmonie)} Minuten`], ['Große helfen Kleinen', `${Math.round((bund.helfer.basis + (l - 1) * bund.helfer.harmonie) * 100)} % Chance`], ['Preis: Kichern im Bett', `plus ${Math.round(l * bund.kichern.harmonie * 100)} %`]],
  'bande:unfug': (l) => [['Spielen von allein länger', `${Math.round((l - 1) * bund.laenger.unfug)} Minuten`], ['Preis: Sie hecken etwas aus', `plus ${Math.round((l - 1) * bund.komplott.unfug * 100)} %`], ['Preis: Blödsinn bei Aufgaben', `${Math.round(Math.min(bund.bloedsinn.max, bund.bloedsinn.basis + (l - 1) * bund.bloedsinn.unfug) * 100)} % Chance`]],
  'bande:team': (l) => [['Kraft reicht pro Kind', `${zahl(100 / (team.kostet - (l - 1) * team.proLevel))} Stunden`], ['Packt an', `alle ${Math.round(team.takt[0] - (l - 1) * team.takt[1])} Minuten`], ['Kommt bei Notruf', `${Math.round(Math.min(0.9, team.notruf.chance[0] + (l - 1) * team.notruf.chance[1]) * 100)} %`]],
  'partner:sehen': (l) => [['Hilft ungefragt', `${6 + l * 7} % Chance`]],
};
for (const k of ['wickeln', 'kochen', 'einschlafen']) EIGEN['partner:' + k] = (l) => [['Übernimmt allein', `${Math.round(50 + l * 14)} Minuten, wenn alles so sitzt`]];
const chance = (l) => ['Chance bei schweren Proben', `${Math.round(Math.max(8, Math.min(95, 55 + (l - 5) * 12)))} %`];
// Skills, die vor allem in Proben zählen und dazu ein Minispiel haben
for (const [id, art] of [['charme', 'schlange'], ['ausreden', 'monster'], ['halbwissen', 'zootier']]) EIGEN[id] = (l) => [chance(l), ...lesbar(art, l)];
// Wirkung eines Skills auf diesem Level
export function wirkungVon(id, l) { id = id.replace(/^kind\d:/, 'kind:'); return EIGEN[id]?.(l) || (ART[id] ? lesbar(ART[id], l) : [chance(l)]); }
// Was erschwert eine Alltagsaufgabe gerade? Erster passender Eintrag aus alltag.js, sonst null
export function erschwernis(a, stufe, flags = {}) {
  return (a.erschwert || []).find((e) => stufe >= (e.ab ?? 1) && stufe <= (e.bis ?? 13) && (!e.wenn || flags[e.wenn]) && (!e.ausser || !flags[e.ausser])) || null;
}
