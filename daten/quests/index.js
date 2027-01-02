// Sammelt alle Sonderquests. Neue Datei? Hier eintragen.
//
// AUFBAU EINER QUEST
//   id, titel      eindeutiger Name und Überschrift
//   ausloeser      'zeit'            sobald die Uhrzeit aus kapitel.js erreicht ist
//                  'aktion:wickeln'  nach dieser Alltagsaufgabe (siehe alltag.js)
//                  'tuer'            beim Verlassen des Hauses mit Kind
//                  'abend'           kurz nachdem das Kind abends eingeschlafen ist
//                  'folge'           nur als Folge eines Schauplatzes
//                  'nacht'           nachts, 'date' = am geplanten Abend zu zweit
//                  'meilenstein'     wenn ein jüngeres Kind so weit ist, siehe daten/geschwister.js. meilenstein: true = dasselbe mit anderem Auslöser
//   vorrat         true = wird ausgelost, von Kapitel ab bis Kapitel bis, frühestens um (Uhrzeit, wird leicht gestreut).
//                  Jede kommt höchstens einmal pro Spiel, viele in einem Spiel gar nicht.
//   wenn           Bedingung: { skill: ['einbruch', 4] } | { eigen: 'autoschlaefer' } | { typ: 'planer' } | { merke: 'name' }
//   kitaZeit       true = nur, während das Kind in der Kita ist
//   zweit / dritt  true = nur, wenn es ein zweites / drittes Kind gibt
//   unmoeglich     true = gehört zu den absurden Situationen: eigener Lostopf, höchstens cfg.absurd.max pro Spiel, eigener Teil im Album.
//                  Braucht satz (was das Kind verlangt), icon, absurde und vernünftige Wege und ein Nachspiel in daten/nachspiele.js
//   ohneKind       true = darf auch kommen, wenn das Kind schläft oder in der Kita ist
//   szenen         start ist immer die erste. Jede Szene hat text und eines davon:
//   Spiele: zeitpunkt (schritte), merken (4 symbole), takt, schleichen, formular (satz), zaehne, loeffel, anziehen, tesafilm, suchen (ziel: Icon), flecken. Alle: schwer 0-3
//     optionen     [{ text, dann, sonst, effekt }] und wahlweise
//                  probe: ['skill', schwierigkeit 1-10]   auch 'kind:essen', 'partner:kochen' (siehe familie.js) oder 'bande:harmonie'
//                  spiel: { art, ... }   Minispiel        schauplatz: 'id'   eigene Karte
//                  absurd: true = der unmögliche Weg (nur für die Übersicht und den Test)
//     gehe         Ort aus js/welt.js, dazu hinweis und dann
//     ende         'gut' | 'schlecht' | 'egal'
//   effekt         schlaf ruhe ich paar freunde | hunger windel muede naehe luft | geld windeln tuecher essen
//                  zeit (Minuten) | xp: { skill: n } | kxp / pxp: dasselbe für Kind und Partner | kind: 'dabei' 'schlaeft' 'kita' 'partner' | teleport: 'ort' | merke: 'name' | film: 'id' aus filme.js
//
// Unter Geschwistern: {gross} {klein} = die zwei, um die es geht, {g:Schwester|Bruder} nach {gross}, {k:sie|er} nach {klein}. {kind} ist immer das Kind, um das es gerade geht
// PLATZHALTER      {ich} {kind} {partner} {baby} (jüngstes Kind) {mittel} (mittleres von dreien)   {w:Mama|Papa} je nach Spielfigur   {p:sie|er} je nach Partnerfigur
import baby from './baby.js';
import kleinkind from './kleinkind.js';
import kita from './kita.js';
import vorschule from './vorschule.js';
import vorrat from './vorrat.js';
import umfeld from './umfeld.js';
import wahnsinn from './wahnsinn.js';
import geschwister from './geschwister.js';
import elternkraft from './elternkraft.js';
import unmoeglich from './unmoeglich.js';
import absurdes from './absurdes.js';
import nacht from './nacht.js';
import feste from './feste.js';
import hausgast from './hausgast.js';
export default [...baby, ...kleinkind, ...kita, ...vorschule, ...geschwister, ...vorrat, ...umfeld, ...wahnsinn, ...unmoeglich, ...absurdes, ...elternkraft, ...feste, ...hausgast, ...nacht];
