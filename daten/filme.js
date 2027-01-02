// Kleine Filme zwischendurch. Laufen vor einem Tag (tag: Kapitel 1-13), nach einem Ereignis (id) und sind überspringbar.
// buehne:  wohnung | schlafzimmer | strasse | park | strand | kita | auto | zelle | nacht
// akteure: wer (ich, partner, kind, baby oder Name aus kinder.js), von / nach: 0 (links) bis 100 (rechts), huepft, bauch, traegt, flach, gesicht (freut, staunt, heult, schlaeft), arme = hochgerissen
// Slapstick mit Zeitplan steht in kurzfilme.js
// dinge:   Icon-Name, x / y in Prozent (y: 0 = Boden, 100 = oben), fliegt = steigt auf, faellt = fällt herunter
// wenn:    nur zeigen, wenn dieses Merkmal gesetzt ist (siehe merke bei Quests), Eigenschaft des Kindes oder Elterntyp
export default [
  { tag: 2, szenen: [
    { dauer: 4, buehne: 'wohnung', text: '„Schlaf, wenn das Baby schläft“, haben sie gesagt.', akteure: [{ wer: 'ich', von: 10, nach: 45, gesicht: 'schlaeft' }, { wer: 'baby', von: 70, nach: 70, flach: true }], dinge: [{ icon: 'mond', x: 70, y: 60, fliegt: true }] },
    { dauer: 3.6, buehne: 'wohnung', text: '„Und bügle, wenn das Baby bügelt.“', akteure: [{ wer: 'ich', von: 45, nach: 45, huepft: true, gesicht: 'heult' }, { wer: 'baby', von: 70, nach: 70, flach: true, huepft: true }], dinge: [{ icon: 'ausruf', x: 70, y: 60 }] } ] },
  { tag: 3, szenen: [
    { dauer: 4.4, buehne: 'wohnung', text: 'Eine Studie zeigt: Mütter verlieren eine Stunde Schlaf pro Nacht, Väter 13 Minuten. Die Studie wurde von jemandem mit 13 Minuten geschrieben.', akteure: [{ wer: 'ich', von: 35, nach: 35, gesicht: 'schlaeft' }, { wer: 'partner', von: 62, nach: 62, gesicht: 'freut' }], dinge: [{ icon: 'kaffee', x: 48, y: 30 }] } ] },
  { tag: 4, szenen: [
    { dauer: 3.4, buehne: 'wohnung', text: 'Es krabbelt!', akteure: [{ wer: 'baby', von: 5, nach: 60 }, { wer: 'ich', von: 85, nach: 85, huepft: true, gesicht: 'freut', arme: true }, { wer: 'partner', von: 94, nach: 94, huepft: true, gesicht: 'freut', arme: true }] },
    { dauer: 3.4, buehne: 'wohnung', text: 'Oh nein. Es krabbelt.', akteure: [{ wer: 'baby', von: 60, nach: 125 }, { wer: 'ich', von: 85, nach: 110 }, { wer: 'partner', von: 94, nach: 40 }], dinge: [{ icon: 'dose', x: 94, y: 6 }] } ] },
  { tag: 5, szenen: [
    { dauer: 4, buehne: 'kita', text: 'Kitaplatz! Du standst seit der Pubertät auf der Warteliste.', akteure: [{ wer: 'ich', von: 5, nach: 45, gesicht: 'freut', arme: true }, { wer: 'kind', von: -8, nach: 34 }], dinge: [{ icon: 'stern', x: 50, y: 70, fliegt: true }] } ] },
  { tag: 6, szenen: [
    { dauer: 3.6, buehne: 'kita', text: 'Dreizehn Kinder, dreizehn Viren. Ein Tauschbasar.', akteure: [{ wer: 'emil', von: 15, nach: 30 }, { wer: 'mia', von: 45, nach: 38 }, { wer: 'frida', von: 60, nach: 70 }, { wer: 'kind', von: 85, nach: 78 }], dinge: [{ icon: 'monster', x: 34, y: 20, fliegt: true }, { icon: 'monster', x: 74, y: 30, fliegt: true }] },
    { dauer: 3.4, buehne: 'schlafzimmer', text: 'Du nimmst immer das, was übrig bleibt. Also alle.', akteure: [{ wer: 'ich', von: 40, nach: 40, flach: true, gesicht: 'schlaeft' }, { wer: 'partner', von: 62, nach: 62, flach: true, gesicht: 'schlaeft' }], dinge: [{ icon: 'tuch', x: 50, y: 40, faellt: true }] } ] },
  { tag: 7, szenen: [
    { dauer: 2.6, buehne: 'wohnung', text: '„Zieh bitte die Schuhe an.“', akteure: [{ wer: 'ich', von: 40, nach: 40 }, { wer: 'kind', von: 62, nach: 62 }], dinge: [{ icon: 'schuh', x: 52, y: 4 }] },
    { dauer: 3.6, buehne: 'wohnung', text: 'Vierzig Minuten später.', akteure: [{ wer: 'ich', von: 40, nach: 40, flach: true, gesicht: 'schlaeft' }, { wer: 'kind', von: 62, nach: 62, huepft: true, gesicht: 'freut', arme: true }], dinge: [{ icon: 'schuh', x: 52, y: 80, faellt: true }] } ] },
  { tag: 8, szenen: [
    { dauer: 4, buehne: 'park', text: 'Der Ratgeber sagt: „Das Kind zeigt Ihnen, wenn es so weit ist.“ Es zeigt dir gerade eine Ente.', akteure: [{ wer: 'ich', von: 40, nach: 40, gesicht: 'staunt' }, { wer: 'kind', von: 55, nach: 62, huepft: true, gesicht: 'freut' }], dinge: [{ icon: 'ente', x: 80, y: 4 }] } ] },
  { tag: 9, szenen: [
    { dauer: 4, buehne: 'nacht', text: 'Herr Möhrle, Hase, Baujahr unbekannt. Er weiß alles. Er sagt nichts.', akteure: [{ wer: 'kind', von: 50, nach: 50 }], dinge: [{ icon: 'hase', x: 64, y: 4 }, { icon: 'mond', x: 80, y: 85 }] } ] },
  { tag: 10, szenen: [
    { dauer: 4.4, buehne: 'strasse', text: 'Ein vierjähriges Kind stellt über 300 Fragen am Tag. Es ist 6:04 Uhr. Ihr seid bei 41.', akteure: [{ wer: 'ich', von: 10, nach: 75, gesicht: 'schlaeft' }, { wer: 'kind', von: 0, nach: 64, huepft: true }], dinge: [{ icon: 'frage', x: 40, y: 50, fliegt: true }, { icon: 'frage', x: 58, y: 40, fliegt: true }, { icon: 'frage', x: 25, y: 45, fliegt: true }] } ] },
  { tag: 11, szenen: [
    { dauer: 3.8, buehne: 'park', text: '„Wir laden nur ganz wenige ein“, hast du gesagt.', akteure: [{ wer: 'mia', von: -10, nach: 90 }, { wer: 'frida', von: -25, nach: 80 }, { wer: 'anton', von: -40, nach: 60 }, { wer: 'lotte', von: -55, nach: 45 }, { wer: 'emil', von: -70, nach: 30 }, { wer: 'mats', von: -90, nach: 14 }], dinge: [{ icon: 'bonbon', x: 50, y: 90, faellt: true }] } ] },
  { tag: 12, szenen: [
    { dauer: 3.8, buehne: 'auto', text: 'Zwei Wochen Erholung. Der Kofferraum wiegt mehr als das Auto.', akteure: [{ wer: 'ich', von: 30, nach: 30 }, { wer: 'partner', von: 74, nach: 74 }, { wer: 'kind', von: 52, nach: 52, huepft: true, gesicht: 'freut' }], dinge: [{ icon: 'hut', x: 50, y: 90, faellt: true }] } ] },
  { tag: 13, szenen: [
    { dauer: 3.4, buehne: 'nacht', text: '„Die Tage sind lang, aber die Jahre kurz.“ Du wolltest jeden erwürgen, der das sagt.', akteure: [{ wer: 'ich', von: 46, nach: 46 }, { wer: 'partner', von: 58, nach: 58 }], dinge: [{ icon: 'mond', x: 80, y: 85 }] },
    { dauer: 3.6, buehne: 'strasse', text: 'Sie hatten recht. Mist.', akteure: [{ wer: 'kind', von: 30, nach: 110 }, { wer: 'ich', von: 14, nach: 20, gesicht: 'heult' }, { wer: 'partner', von: 4, nach: 10 }], dinge: [{ icon: 'herz', x: 18, y: 60, fliegt: true }] } ] },
  { id: 'erwartet', szenen: [
    { dauer: 3.2, buehne: 'nacht', text: 'Ihr hattet Zeit füreinander.', akteure: [{ wer: 'ich', von: 25, nach: 46 }, { wer: 'partner', von: 78, nach: 57 }], dinge: [{ icon: 'herz', x: 51, y: 50, fliegt: true }] },
    { dauer: 3.4, buehne: 'wohnung', text: 'Die Biologie hatte auch Zeit.', akteure: [{ wer: 'ich', von: 42, nach: 42, bauchFrau: true, gesicht: 'staunt' }, { wer: 'partner', von: 58, nach: 58, bauchFrau: true, gesicht: 'staunt' }], dinge: [{ icon: 'ausruf', x: 50, y: 60 }] } ] },
  { id: 'tesafilm', szenen: [
    { dauer: 3.4, buehne: 'wohnung', text: 'Krrrrtsch.', akteure: [{ wer: 'kind', von: -5, nach: 60, huepft: true }, { wer: 'partner', von: 74, nach: 74, flach: true, gesicht: 'staunt' }], dinge: [{ icon: 'tesa', x: 40, y: 40 }, { icon: 'tesa', x: 74, y: 30 }] },
    { dauer: 3.4, buehne: 'wohnung', text: '„Alles repariert!“', akteure: [{ wer: 'kind', von: 50, nach: 50, huepft: true, gesicht: 'freut', arme: true }, { wer: 'ich', von: 110, nach: 88, gesicht: 'staunt' }], dinge: [{ icon: 'tesa', x: 20, y: 55 }, { icon: 'tesa', x: 35, y: 20 }, { icon: 'tesa', x: 66, y: 65 }, { icon: 'herz', x: 50, y: 45, fliegt: true }] } ] },
  { id: 'geschwister', szenen: [
    { dauer: 3.6, buehne: 'wohnung', text: 'Neues Familienmitglied. Der Lärm verdoppelt sich, die Arme nicht.', akteure: [{ wer: 'ich', von: 40, nach: 40, traegt: true }, { wer: 'partner', von: 54, nach: 54, gesicht: 'freut' }, { wer: 'kind', von: 74, nach: 66 }], dinge: [{ icon: 'schnuller', x: 40, y: 60, fliegt: true }] } ] },
  { id: 'drittes', szenen: [
    { dauer: 3.8, buehne: 'wohnung', text: 'Nummer drei. Ihr stellt von Manndeckung auf Raumdeckung um.', akteure: [{ wer: 'ich', von: 36, nach: 36, traegt: true }, { wer: 'partner', von: 52, nach: 52, gesicht: 'staunt' }, { wer: 'kind', von: 90, nach: 70, huepft: true }, { wer: 'baby', von: 100, nach: 80 }], dinge: [{ icon: 'schnuller', x: 36, y: 60, fliegt: true }, { icon: 'herz', x: 56, y: 62, fliegt: true }] } ] },
  { id: 'knast', szenen: [
    { dauer: 3.4, buehne: 'zelle', text: 'So hattest du dir die Elternzeit nicht vorgestellt.', akteure: [{ wer: 'ich', von: 50, nach: 50, gesicht: 'staunt' }], dinge: [{ icon: 'hase', x: 70, y: 55, fliegt: true }] } ] },
  { id: 'beute', szenen: [
    { dauer: 3.4, buehne: 'nacht', text: 'Auftrag erfüllt. Kein Gericht der Welt würde dich verurteilen. Hoffentlich.', akteure: [{ wer: 'ich', von: 5, nach: 105 }], dinge: [{ icon: 'hase', x: 50, y: 20, fliegt: true }, { icon: 'mond', x: 80, y: 85 }] } ] },
  { id: 'fest_weihnachten', szenen: [
    { dauer: 3.8, buehne: 'nacht', text: 'Heiligabend. Seit Oktober hört {kind} jedes Geräusch auf dem Dach.', akteure: [{ wer: 'kind', von: 50, nach: 50, huepft: true, gesicht: 'staunt' }], dinge: [{ icon: 'stern', x: 62, y: 80 }, { icon: 'mond', x: 82, y: 85 }] },
    { dauer: 3.8, buehne: 'wohnung', text: '„Nächstes Jahr machen wir es ganz ruhig.“ Sagt ihr. Jedes Jahr. Im Laufen.', akteure: [{ wer: 'ich', von: -5, nach: 105 }, { wer: 'partner', von: 105, nach: -5 }], dinge: [{ icon: 'baum', x: 50, y: 18 }] } ] },
  { id: 'fest_geburtstag', szenen: [
    { dauer: 3.4, buehne: 'schlafzimmer', text: '4:48 Uhr. „BIN ICH SCHON DREI?“', akteure: [{ wer: 'ich', von: 38, nach: 38, flach: true, gesicht: 'schlaeft' }, { wer: 'kind', von: 52, nach: 52, huepft: true, gesicht: 'freut', arme: true }, { wer: 'partner', von: 68, nach: 68, flach: true, gesicht: 'schlaeft' }], dinge: [{ icon: 'ausruf', x: 52, y: 60 }] },
    { dauer: 3.8, buehne: 'wohnung', text: 'Vor drei Jahren passte es in eine Armbeuge. Jetzt passt es kaum noch in den Tag.', akteure: [{ wer: 'ich', von: 38, nach: 38, gesicht: 'freut' }, { wer: 'kind', von: 62, nach: 50, huepft: true }], dinge: [{ icon: 'bonbon', x: 46, y: 90, faellt: true }, { icon: 'herz', x: 44, y: 45, fliegt: true }] } ] },
  // Besuchstag. gast = Figur des Gastes, die Texte der Ankunft stehen beim Gast in hausgast.js
  { id: 'gast_ankunft', szenen: [
    { dauer: 4.4, buehne: 'wohnung', text: 'Gestern Abend. Es klingelt.', akteure: [{ wer: 'gast', von: -8, nach: 30, gesicht: 'freut' }, { wer: 'ich', von: 58, nach: 58, gesicht: 'staunt' }, { wer: 'partner', von: 72, nach: 72, gesicht: 'staunt' }], dinge: [{ icon: 'glocke', x: 14, y: 72 }, { icon: 'ausruf', x: 65, y: 66 }] },
    { dauer: 4.4, buehne: 'wohnung', text: 'Er bleibt. Den ganzen Tag.', akteure: [{ wer: 'gast', von: 46, nach: 46, gesicht: 'freut', arme: true }, { wer: 'kind', von: 60, nach: 60, huepft: true, gesicht: 'freut' }, { wer: 'ich', von: 80, nach: 80 }, { wer: 'partner', von: 92, nach: 92 }], dinge: [{ icon: 'reden', x: 46, y: 66, fliegt: true }] } ] },
  { id: 'gast_ende', szenen: [
    { dauer: 3.8, buehne: 'wohnung', text: 'Winken. Lächeln. Weiter winken. Nicht aufhören, bevor die Tür zu ist.', akteure: [{ wer: 'gast', von: 34, nach: -14 }, { wer: 'kind', von: 52, nach: 48, huepft: true, arme: true }, { wer: 'ich', von: 64, nach: 64, gesicht: 'freut', arme: true }, { wer: 'partner', von: 78, nach: 78, gesicht: 'freut', arme: true }] },
    { dauer: 3.8, buehne: 'wohnung', text: 'Klack.', akteure: [{ wer: 'ich', von: 42, nach: 42, flach: true, gesicht: 'schlaeft' }, { wer: 'partner', von: 66, nach: 66, flach: true, gesicht: 'schlaeft' }], dinge: [{ icon: 'ruhe', x: 50, y: 50, fliegt: true }] },
    { dauer: 4, buehne: 'wohnung', text: 'Nur ihr. Nur euer Krach. Wie schön der klingt.', akteure: [{ wer: 'ich', von: 38, nach: 42, gesicht: 'freut' }, { wer: 'kind', von: 50, nach: 50, huepft: true, gesicht: 'freut', arme: true }, { wer: 'partner', von: 66, nach: 58, gesicht: 'freut' }], dinge: [{ icon: 'paar', x: 50, y: 62, fliegt: true }, { icon: 'herz', x: 40, y: 50, fliegt: true }, { icon: 'herz', x: 60, y: 50, fliegt: true }] } ] },
  { id: 'weihnachten', szenen: [
    { dauer: 4.6, buehne: 'wohnung', text: 'Drei Menschen in einem Pappkarton. Kurs: Grönland. Sicht: hervorragend.', akteure: [{ wer: 'ich', von: 38, nach: 42, gesicht: 'freut' }, { wer: 'kind', von: 50, nach: 54, huepft: true, gesicht: 'freut', arme: true }, { wer: 'partner', von: 62, nach: 66, gesicht: 'freut' }], dinge: [{ icon: 'baum', x: 84, y: 18 }, { icon: 'herz', x: 52, y: 60, fliegt: true }, { icon: 'stern', x: 84, y: 52 }] } ] },
];
