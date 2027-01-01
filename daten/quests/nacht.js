// Nachtereignisse. Jede Nacht kommt eines, das zum Alter passt (ab/bis = Kapitel).
export default [
  { id: 'n_stillstand', titel: '02:13 Uhr', ausloeser: 'nacht', ab: 1, bis: 3, szenen: {
    start: { text: 'Hunger. Schon wieder. Du könntest schwören, das war vor zehn Minuten. Es war vor zehn Minuten.', optionen: [
      { text: 'Aufstehen', dann: 'auf' }, { text: 'Schlafend stellen', probe: ['ausreden', 3], dann: 'stellen', sonst: 'ertappt' } ] },
    auf: { text: 'Fläschchen im Halbschlaf. Beinahe hättest du die Katze gefüttert. Ihr habt keine Katze.', effekt: { schlaf: -10, naehe: 20, paar: 5, xp: { kochen: 1 } }, ende: 'egal' },
    stellen: { text: '{partner} steht auf. Dein gleichmäßiger Atem war eine schauspielerische Leistung.', effekt: { schlaf: 8, paar: -6 }, ende: 'gut' },
    ertappt: { text: '„Du schnarchst nur, wenn du wach bist“, sagt {partner}.', effekt: { schlaf: -10, paar: -8 }, ende: 'schlecht' } } },
  { id: 'n_atmet_es', titel: '03:40 Uhr', ausloeser: 'nacht', ab: 2, bis: 5, szenen: {
    start: { text: '{kind} schläft seit sieben Stunden durch. Zum ersten Mal! Du liegst hellwach da. Es ist zu still.', optionen: [
      { text: 'Nachsehen, ob es atmet', probe: ['einschlafen', 3], dann: 'atmet', sonst: 'geweckt' }, { text: 'Vertrauen und weiterschlafen', probe: ['entspanntheit', 4], dann: 'zen', sonst: 'gruebeln' } ] },
    atmet: { text: 'Es atmet. Du stehst noch zehn Minuten da und atmest mit.', effekt: { schlaf: -3, ruhe: 14 }, ende: 'gut' },
    geweckt: { text: 'Jetzt atmet es sehr laut. Sehr, sehr laut. Super gemacht.', effekt: { schlaf: -12, naehe: 10 }, ende: 'schlecht' },
    zen: { text: 'Du schläfst. Einfach so. Buddha wäre neidisch, der hatte aber auch die Familie verlassen.', effekt: { schlaf: 12 }, ende: 'gut' },
    gruebeln: { text: 'Du grübelst bis fünf über Schulranzen. Schulranzen!', effekt: { schlaf: -9, ruhe: -5 }, ende: 'schlecht' } } },
  { id: 'n_elternbett', titel: '01:27 Uhr', ausloeser: 'nacht', ab: 5, bis: 11, szenen: {
    start: { text: 'Kleine Füße tapsen heran. {kind} legt sich zwischen euch, quer, in Form eines H. Du hast noch elf Zentimeter Matratze.', optionen: [
      { text: 'Liegen bleiben und kuscheln', dann: 'kuscheln' }, { text: 'Ins Kinderbett umziehen', dann: 'umzug' }, { text: 'Zurücktragen', probe: ['einschlafen', 5], dann: 'zurueck', sonst: 'kuscheln' } ] },
    kuscheln: { text: 'Ein Fuß im Gesicht, ein Knie in der Niere, eine kleine Hand auf deiner Wange. Das mit der Hand rettet alles.', effekt: { schlaf: -8, naehe: 40, ruhe: 8 }, ende: 'egal' },
    umzug: { text: 'Du schläfst auf 70 mal 140 Zentimetern, unter einem Feuerwehrauto. Erstaunlich gut.', effekt: { schlaf: 5, paar: -4 }, ende: 'gut' },
    zurueck: { text: 'Abgelegt. Gedreht. Geschlichen. {partner} hebt im Dunkeln den Daumen.', effekt: { schlaf: 8, paar: 8 }, ende: 'gut' } } },
  { id: 'n_lego', titel: '02:51 Uhr', ausloeser: 'nacht', ab: 7, bis: 12, szenen: {
    start: { text: 'Auf dem Weg zum Bad. Barfuß. Im Dunkeln. Du trittst auf einen Legostein. Acht Noppen. Du darfst jetzt nicht schreien.', optionen: [
      { text: 'Nicht schreien', probe: ['nerven', 5], dann: 'still', sonst: 'schrei' } ] },
    still: { text: 'Eine einzelne Träne. Kein Ton. In dir ist ein Stern erloschen, aber alle schlafen.', effekt: { ruhe: -2, ich: 8, xp: { nerven: 3 } }, ende: 'gut' },
    schrei: { text: 'Das Wort. Laut. „Was heißt das?“, fragt {kind} aus dem Dunkeln.', effekt: { schlaf: -10, ruhe: -8, xp: { nerven: 2 } }, ende: 'schlecht' } } },
  { id: 'n_monster', titel: '00:48 Uhr', ausloeser: 'nacht', ab: 7, bis: 11, szenen: {
    start: { text: '„Unter meinem Bett ist ein Monster.“ {kind} steht mit Taschenlampe im Türrahmen. „Es heißt Uwe.“', optionen: [
      { text: 'Uwe förmlich des Hauses verweisen', probe: ['buerokratie', 4], dann: 'verweis', sonst: 'uwe' },
      { text: 'Blumensprüher, Aufschrift: ANTI-MONSTER-SPRAY', probe: ['basteln', 4], dann: 'spray', sonst: 'uwe' } ] },
    verweis: { text: '„Uwe, Sie haben bis 1 Uhr Zeit.“ {kind} überwacht den Auszug. Alles rechtsgültig.', effekt: { schlaf: 4, naehe: 25 }, ende: 'gut' },
    spray: { text: 'Riecht nach Lavendel, wirkt sofort. {kind} sprüht vorsichtshalber auch dich ein.', effekt: { schlaf: 3, naehe: 30, xp: { basteln: 1 } }, ende: 'gut' },
    uwe: { text: 'Uwe bleibt. Du schläfst auf dem Boden davor, als Türsteher. Uwe schnarcht.', effekt: { schlaf: -9, naehe: 35 }, ende: 'egal' } } },
  { id: 'n_schaf', titel: '04:04 Uhr', ausloeser: 'nacht', ab: 1, bis: 8, szenen: {
    start: { text: 'Aus der Spielzeugkiste, im Dunkeln, ungefragt: „HALLO! WOLLEN WIR SPIELEN?“ Das Plastikschaf ist erwacht. Es hat keinen Ausschalter.', optionen: [
      { text: 'Batterien raus. Winziger Kreuzschlitz.', probe: ['einbruch', 3], dann: 'raus', sonst: 'lauter' }, { text: 'In Decken wickeln und ins Gefrierfach', dann: 'frost' } ] },
    raus: { text: 'Mit Haarnadel und Zorn. Das Fach springt auf. Du spürst ein Talent, über das man nicht spricht.', effekt: { schlaf: 3, xp: { einbruch: 3 } }, ende: 'gut' },
    lauter: { text: '„DU BIST MEIN BESTER FREUND!“, ruft das Schaf. Es war der Lautstärkeregler.', effekt: { schlaf: -9, ruhe: -6, xp: { einbruch: 1 } }, ende: 'schlecht' },
    frost: { text: 'Dumpf, zwischen Erbsen und Fischstäbchen: „MÄH.“ Dann Ruhe.', effekt: { schlaf: 2, ruhe: 5 }, ende: 'gut' } } },
  { id: 'n_durst', titel: '23:52 Uhr', ausloeser: 'nacht', ab: 6, bis: 12, szenen: {
    start: { text: '„Durst.“ Glas gebracht. „Zu kalt.“ „Zu warm.“ „Falscher Becher.“ „Pipi.“ „Wie heißen alle Dinos?“', optionen: [
      { text: 'Alle Dinos aufzählen, sehr langsam', probe: ['beruhigen', 5], dann: 'dinos', sonst: 'fehler' }, { text: '„Letzte Frage, dann Betriebsschluss“', probe: ['verhandeln', 5], dann: 'schluss', sonst: 'fehler' } ] },
    dinos: { text: 'Bei Pachycephalosaurus ist Ruhe. Leider willst du jetzt selbst wissen, wie viele noch fehlen.', effekt: { schlaf: 4, naehe: 20 }, ende: 'gut' },
    schluss: { text: '„Hast du mich lieb?“ „Bis zum Mond.“ „Und zurück?“ „Das war schon Frage zwei.“ Kichern. Licht aus.', effekt: { schlaf: 5, naehe: 30, ruhe: 8 }, ende: 'gut' },
    fehler: { text: '„Triceratops hat DREI Hörner, {w:Mama|Papa}.“ Es folgt ein Vortrag bis halb zwei.', effekt: { schlaf: -9 }, ende: 'schlecht' } } },
  { id: 'n_zahnfee', titel: 'Die Zahnfee hat kein Kleingeld', ausloeser: 'nacht', ab: 11, bis: 12, szenen: {
    start: { text: 'Der erste Wackelzahn liegt unter dem Kissen. Im Portemonnaie: ein Fünfziger und eine Büroklammer.', optionen: [
      { text: 'Schuldschein der Zahnfee, mit Siegel', probe: ['buerokratie', 5], dann: 'schein', sonst: 'fuenfzig' }, { text: 'Das Sparschwein des Kindes anzapfen', probe: ['einbruch', 5], dann: 'schwein', sonst: 'fuenfzig' } ] },
    schein: { text: '„Einzulösen ab 9 Uhr, zzgl. Glitzer.“ {kind} ist beeindruckt, dass Feen Briefköpfe haben.', effekt: { ich: 12, naehe: 15 }, ende: 'gut' },
    schwein: { text: 'Du bestiehlst dein Kind, um es zu beschenken. Volkswirtschaftlich ist das ein Nullsummenspiel mit Feenstaub.', effekt: { naehe: 20, xp: { einbruch: 2 } }, ende: 'gut' },
    fuenfzig: { text: '„FÜNFZIG EURO!“ Um sieben Uhr weiß es die ganze Straße. Der Elternchat hat 212 neue Nachrichten.', effekt: { geld: -50, ruhe: -8 }, ende: 'schlecht' } } },
];
