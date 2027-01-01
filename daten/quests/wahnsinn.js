// Der ganz normale Wahnsinn: Situationen aus der Recherche (docs/RECHERCHE.md), auf die Spitze getrieben.
// Alle im Vorrat, also pro Spiel zufällig. Fordern vor allem die neueren Skills.
export default [
  { id: 'kurz_raus', titel: 'Nur kurz raus', ausloeser: 'zeit', vorrat: true, ab: 1, bis: 3, um: '10:00', szenen: {
    start: { text: 'Ihr geht nur kurz raus. Zehn Minuten. Gepackt hast du dafür wie für zwei Wochen. Gerade hast du {kind} fertig angezogen, da schaut es konzentriert ins Leere. Oh nein.', optionen: [
      { text: 'Zurück auf Anfang, aber mit System', spiel: { art: 'merken', symbole: ['windel', 'flasche', 'muetze', 'schnuller'] }, skill: 'logistik', dann: 'draussen', sonst: 'abend' },
      { text: 'Einfach gehen. Das wird schon.', probe: ['glueck', 4], dann: 'glueck', sonst: 'abend' } ] },
    draussen: { text: 'Ihr steht vor der Tür. Die Sonne! Andere Menschen! Nach vier Minuten fängt es an zu regnen. Ihr bleibt trotzdem. Aus Prinzip.', effekt: { luft: 50, ruhe: 12, ich: 8, zeit: 20 }, ende: 'gut' },
    glueck: { text: 'Keine Windel dabei, keine Tücher, kein Plan. Und es passiert: nichts. Du erzählst die Geschichte noch auf Familienfeiern.', effekt: { luft: 50, ruhe: 10, zeit: 15 }, ende: 'gut' },
    abend: { text: 'Endlich ist alles dran, sogar die Mütze. Aber die Zeit ist um, denn jetzt ist Hunger angesagt. Laut. Ihr steht kurz in Jacken auf dem Balkon, dann geht es in die Küche. Zählt.', effekt: { luft: 20, ruhe: -6, hunger: -25, zeit: 40 }, ende: 'egal' } } },

  { id: 'schnuller_nacht', titel: 'Einer von neun', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 6, um: '16:30', szenen: {
    start: { text: '{kind} verlangt den Schnuller. Nicht irgendeinen. DEN. Ihr besitzt neun baugleiche. Acht sind laut {kind} eine Beleidigung.', optionen: [
      { text: 'Die Spielzeugkiste umgraben', spiel: { art: 'suchen', ziel: 'schnuller' }, skill: 'spuernase', dann: 'da', sonst: 'alle' },
      { text: 'Einen der acht „ganz besonders“ überreichen', probe: ['ausreden', 4], dann: 'tausch', sonst: 'alle' } ] },
    da: { text: 'Da ist er, in deiner eigenen Hemdtasche, unter dem Berg, den du gerade umgegraben hast. {kind} nuckelt, schließt die Augen und verzeiht dir.', effekt: { naehe: 35, ruhe: 12 }, ende: 'gut' },
    tausch: { text: 'Mit Samtkissen und leiser Musik. {kind} nimmt an. Diplomatie ist zu 90 Prozent Präsentation.', effekt: { naehe: 30, ruhe: 14 }, ende: 'gut' },
    alle: { text: '{kind} hat jetzt alle neun. Einen im Mund, einen in jeder Hand, den Rest beaufsichtigt es.', effekt: { ruhe: -8, naehe: 15, zeit: 15 }, ende: 'schlecht' } } },

  { id: 'zeitumstellung', titel: 'Zeitumstellung', ausloeser: 'zeit', vorrat: true, ab: 3, bis: 10, um: '06:00', spaet: '10:00', szenen: {
    start: { text: 'Heute Nacht wurde die Uhr umgestellt. Niemand hat {kind} informiert. Es ist seit vier Uhr wach, oder seit drei, oder seit fünf. Die Uhr am Herd sagt 88:88.', effekt: { schlaf: -12 }, optionen: [
      { text: '{kind} die Sommerzeit erklären', probe: ['halbwissen', 5], dann: 'klar', sonst: 'unklar' },
      { text: 'Hinlegen und Bergwerk spielen: Alle schlafen, du zuerst', probe: ['ausreden', 4], dann: 'berg', sonst: 'unklar' },
      { text: 'Alle Uhren im Haus umstellen', spiel: { art: 'zeitpunkt', schritte: ['Herd', 'Auto', 'Diese eine im Flur'] }, skill: 'reparieren', dann: 'uhren', sonst: 'unklar' } ] },
    klar: { text: 'Mitten in der Erklärung merkst du, dass du sie nicht verstehst. Niemand versteht sie. {kind} schläft vor Langeweile ein. Ein Sieg der Wissenschaft.', effekt: { schlaf: 16, muede: 25, ruhe: 8 }, ende: 'gut' },
    berg: { text: 'Vierzig Minuten Bergwerk. Die beste Schicht deines Lebens.', effekt: { schlaf: 22, ruhe: 8, zeit: 40 }, ende: 'gut' },
    uhren: { text: 'Jede Uhr stimmt. Sogar das Auto! Es ist ein Gefühl von Macht. In sechs Monaten musst du wieder ran.', effekt: { ich: 14, ruhe: 8 }, ende: 'gut' },
    unklar: { text: '„Also ist jetzt gestern?“ Ihr frühstückt. Dann noch mal. Danach gibt es Mittag.', effekt: { ruhe: -9, essen: -1 }, ende: 'schlecht' } } },

  { id: 'babyschwimmen', titel: 'Babyschwimmen', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 4, um: '09:30', szenen: {
    start: { text: '34 Grad Wasser, elf Erwachsene im Kreis. Die Kursleiterin Solveig singt. Alle singen. Du hast deine Badehose zuletzt vor der Geburt getragen und merkst: Sie dich auch.', optionen: [
      { text: 'Aus voller Brust mitsingen', probe: ['haltung', 3], dann: 'singen', sonst: 'strophe' },
      { text: '{kind} unauffällig vor den Bauch halten', probe: ['improvisation', 3], dann: 'schild', sonst: 'strophe' } ] },
    singen: { text: '„Plitsch, platsch, Wassermatsch!“ {kind} lacht so laut, dass der ganze Kreis mitlacht. Du merkst: Keiner hier guckt. Alle halten den Bauch ein.', effekt: { ich: 14, ruhe: 10, naehe: 30, freunde: 8, zeit: 30 }, ende: 'gut' },
    schild: { text: 'Das Kind als Sichtschutz. Seit Jahrtausenden bewährt. Ihr treibt vorbei wie zwei Seerosen.', effekt: { ruhe: 10, naehe: 30, zeit: 30 }, ende: 'gut' },
    strophe: { text: 'Falsche Strophe, falsche Richtung. Du stößt mit einem Anwalt zusammen. Er trägt einen Schwimmreif in Entenform. Ihr duzt euch jetzt.', effekt: { ich: -5, freunde: 10, naehe: 20, zeit: 30 }, ende: 'egal' } } },

  { id: 'laeuse', titel: 'Es juckt', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 12, um: '15:30', szenen: {
    start: { text: 'Zettel aus der Kita: „Wir haben LÄUSE.“ Seit du das Wort gelesen hast, juckt es. Überall. Auch das Sofa. Auch jetzt, beim Lesen dieses Satzes.', optionen: [
      { text: 'Lupe, Kamm, Stirnlampe: suchen', spiel: { art: 'suchen', ziel: 'ameise' }, skill: 'spuernase', dann: 'gefunden', sonst: 'kopfkino' },
      { text: 'Nach Lehrbuch behandeln', probe: ['medizin', 5], dann: 'behandelt', sonst: 'kopfkino' } ] },
    gefunden: { text: 'Eine. Eine einzige! {kind} nennt sie Petra und möchte sie behalten. Ihr einigt euch auf ein Abschiedsfoto.', effekt: { ruhe: 12, naehe: 30, zeit: 30, xp: { medizin: 2 } }, ende: 'gut' },
    behandelt: { text: 'Shampoo, Kamm, Hörspiel, 45 Minuten. {kind} schnurrt. Du hast zum ersten Mal seit Wochen so lange neben ihm gesessen.', effekt: { ruhe: 8, naehe: 45, zeit: 45, muede: -10 }, ende: 'gut' },
    kopfkino: { text: 'Keine Laus. Trotzdem habt ihr alle Mützen eingefroren, 14 Kuscheltiere in Säcke gesteckt und {partner} auf den Balkon.', effekt: { ruhe: -12, paar: -5, zeit: 45 }, ende: 'schlecht' } } },

  { id: 'bis_morgen', titel: '„Bitte bis morgen mitbringen“', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 12, um: '18:10', szenen: {
    start: { text: 'Ganz unten im Rucksack, unter einer Mandarine von 2024, liegt ein Zettel. „Bis MORGEN: 14 leere Klorollen, ein Schuhkarton, ein Kostüm (Pilz).“ Datum: von vor drei Wochen.', optionen: [
      { text: 'Alles selbst bauen. Jetzt. Mit Heißkleber.', probe: ['basteln', 6], dann: 'pilz', sonst: 'unfall' },
      { text: 'In die Elterngruppe schreiben: „Hat zufällig jemand einen Pilz?“', probe: ['charme', 5], dann: 'gruppe', sonst: 'unfall' },
      { text: '14 volle Klorollen in leere verwandeln', probe: ['improvisation', 4], dann: 'rollen', sonst: 'unfall' } ] },
    pilz: { text: 'Eine halbe Stunde später steht im Flur ein Fliegenpilz. Er ist schön. Er ist so schön, dass {partner} ihn grüßt.', effekt: { ich: 16, ruhe: 6, schlaf: -8, zeit: 30 }, ende: 'gut' },
    gruppe: { text: 'Leopolds Mutter hat drei. Selbst gefilzt, in zwei Größen. Du sagst danke und meinst es, und das tut ein bisschen weh.', effekt: { ruhe: 14, freunde: 10 }, ende: 'gut' },
    rollen: { text: 'Im Bad steht jetzt ein loser Turm Klopapier, Höhe 1,40 Meter. {kind} umarmt ihn. Die Rollen sind leer. Auftrag erfüllt.', effekt: { ruhe: 8, naehe: 15 }, ende: 'gut' },
    unfall: { text: 'Am nächsten Tag geht {kind} als „Schuhkarton“. Es steht dazu. Es gewinnt den Sonderpreis der Jury.', effekt: { ruhe: -10, schlaf: -5, naehe: 10, zeit: 25 }, ende: 'egal' } } },

  { id: 'bruno', titel: 'Bruno kommt übers Wochenende', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '16:00', szenen: {
    start: { text: 'Der Kitabär Bruno ist zu Gast, samt Tagebuch. Bei Leopold war Bruno im Planetarium, beim Yoga und hat Sauerteig angesetzt. Bei euch sitzt er seit einer Stunde neben dem Wäschekorb.', optionen: [
      { text: 'Ein sagenhaftes Wochenende erfinden', probe: ['erzaehlen', 5], dann: 'epos', sonst: 'ehrlich' },
      { text: 'Ehrlich sein: „Bruno hat Wäsche gemacht“', probe: ['haltung', 4], dann: 'held', sonst: 'ehrlich' },
      { text: 'Bruno hat Tomatensoße abbekommen. Erst mal waschen.', spiel: { art: 'flecken' }, skill: 'flecken', dann: 'sauber', sonst: 'ehrlich' } ] },
    epos: { text: 'Bruno hat ein Regal bezwungen, einen Staubsauger gezähmt und im Flur einen neuen Kontinent entdeckt. Die Erzieherin liest es dreimal vor.', effekt: { ich: 16, naehe: 25, ruhe: 8 }, ende: 'gut' },
    held: { text: '„Bruno hat Socken sortiert. Dann lagen wir auf dem Teppich. Es war gut.“ Fünf Eltern schreiben dir privat: DANKE.', effekt: { ruhe: 14, freunde: 14, ich: 8 }, ende: 'gut' },
    sauber: { text: 'Bruno ist sauberer als bei seiner Einschulung in die Kita. Man sieht jetzt: Er ist gar nicht braun. Er ist ein Eisbär.', effekt: { ruhe: 10, naehe: 20, xp: { haltung: 1 } }, ende: 'gut' },
    ehrlich: { text: 'Ins Tagebuch schreibst du: „War schön.“ Darunter klebt ein Nudelstern. {kind} findet: bestes Wochenende.', effekt: { ruhe: -5, naehe: 20 }, ende: 'egal' } } },

  { id: 'weisses_sofa', titel: 'Das helle Sofa', ausloeser: 'aktion:kochen', vorrat: true, ab: 5, bis: 11, um: '10:00', szenen: {
    start: { text: 'Ihr habt vor der Geburt ein Sofa gekauft. Farbe: „Alabaster“. {kind} hat Heidelbeeren gegessen. Auf dem Sofa. Mit den Händen. Mit dem Sofa.', optionen: [
      { text: 'Lappen, Eimer, Gebet', spiel: { art: 'flecken' }, skill: 'flecken', dann: 'weiss', sonst: 'decke' },
      { text: 'Den Rest auch lila machen, dann passt es wieder', probe: ['improvisation', 5], dann: 'batik', sonst: 'decke' },
      { text: '{kind} vom Tatort weglocken, bevor es nachlegt', probe: ['ablenken', 4], dann: 'gerettet', sonst: 'decke' } ] },
    weiss: { text: 'Alabaster! Du weinst kurz. Dann setzt sich {partner} mit Rotwein daneben. Du sagst nur: „Nein.“', effekt: { ich: 14, ruhe: 10, zeit: 20 }, ende: 'gut' },
    batik: { text: 'Es ist jetzt ein Batiksofa. Eine Freundin ohne Kinder fragt, wo man so etwas bekommt. „Bei uns“, sagst du.', effekt: { ich: 12, freunde: 8, zeit: 25 }, ende: 'gut' },
    gerettet: { text: 'Auf dem Teppich geht es weiter. Aber der Teppich war schon lila. Seit März.', effekt: { ruhe: 8, naehe: 12 }, ende: 'gut' },
    decke: { text: 'Ihr legt eine Decke drüber. Unter der Decke liegt schon eine Decke. Darunter liegt eure Vergangenheit.', effekt: { ruhe: -8, zeit: 20 }, ende: 'schlecht' } } },

  { id: 'musikbox', titel: 'Das Lied geht nicht mehr', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 11, um: '16:20', szenen: {
    start: { text: 'Die Musikbox schweigt. Nach 4.000 Durchläufen von „Der kleine Bagger Bodo“. Du hast davon geträumt. Jetzt sieht {kind} dich an, und deine Freude fühlt sich plötzlich falsch an.', optionen: [
      { text: 'Aufschrauben', spiel: { art: 'zeitpunkt', schritte: ['Schraube 1', 'Schraube 2', 'Krümel raus', 'Kontakt!'] }, skill: 'reparieren', dann: 'bodo', sonst: 'rest' },
      { text: 'Selbst der kleine Bagger Bodo sein', probe: ['erzaehlen', 5], dann: 'live', sonst: 'rest' },
      { text: '„Bodo ist im Urlaub.“', probe: ['ausreden', 5], dann: 'urlaub', sonst: 'rest' } ] },
    bodo: { text: 'Innen: ein halber Keks und ein Legomann. Außen: BODO! Er singt lauter als je zuvor. {kind} umarmt dein Knie. Das war es wert. Sagst du dir.', effekt: { naehe: 40, ruhe: -2, ich: 10 }, ende: 'gut' },
    live: { text: 'Mit Hydraulikgeräuschen. {kind} entscheidet: „Du bist besser als der echte.“ Ab heute jeden Abend, sagt es. JEDEN.', effekt: { naehe: 45, ruhe: 8 }, ende: 'gut' },
    urlaub: { text: 'Er schickt eine Postkarte. Mit deiner Handschrift, aber das fällt nicht auf. Stille, zwei Wochen lang.', effekt: { ruhe: 18, naehe: 10 }, ende: 'gut' },
    rest: { text: 'Die Box spielt wieder. Nur noch die zweite Strophe. Rückwärts. {kind} findet es super.', effekt: { ruhe: -12, naehe: 15 }, ende: 'egal' } } },

  { id: 'versteckt', titel: 'Zu gut versteckt', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 11, um: '15:40', szenen: {
    start: { text: '„Eins, zwei, drei, ich komme!“ Normalerweise steht {kind} hinter der Gardine und ruft „HIER BIN ICH NICHT!“. Heute: Stille. Du rufst. Noch mehr Stille.', optionen: [
      { text: 'Den Wäscheberg durchsuchen', spiel: { art: 'suchen', ziel: 'muetze' }, skill: 'spuernase', dann: 'waesche', sonst: 'aufgabe' },
      { text: 'Laut sagen: „Dann esse ich das Eis eben allein.“', probe: ['ausreden', 3], dann: 'eis', sonst: 'aufgabe' } ] },
    waesche: { text: 'Eine Mütze. Darunter ein Kind. Zusammengerollt zwischen warmen Handtüchern, tief schlafend. Du setzt dich daneben und suchst noch ein bisschen weiter, ganz leise.', effekt: { ruhe: 20, naehe: 30, muede: 30, ich: 8 }, ende: 'gut' },
    eis: { text: 'Der Küchenschrank öffnet sich von innen. „Welche Sorte?“ Ihr habt kein Eis. Ihr habt jetzt ein neues Problem.', effekt: { ruhe: 4, naehe: 15, geld: -4 }, ende: 'gut' },
    aufgabe: { text: '„Ich geb auf!“ Hinter dir kichert es. {kind} ist dir die ganze Zeit hinterhergelaufen. Das war die beste Idee, die je ein Mensch hatte.', effekt: { ruhe: -5, naehe: 30 }, ende: 'egal' } } },

  { id: 'restaurant', titel: 'Einmal nett essen gehen', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 11, um: '16:40', szenen: {
    start: { text: 'Ein Lokal mit Stoffservietten. Was habt ihr euch gedacht? Bis zum Essen sind es 25 Minuten. {kind} hält genau sechs davon durch, und fünf sind um.', optionen: [
      { text: 'Aus Bierdeckeln, Salz und Hoffnung ein Programm machen', probe: ['ablenken', 5], dann: 'show', sonst: 'salz' },
      { text: 'Runde um Runde durchs Lokal gehen und alle grüßen', probe: ['charme', 4], dann: 'runde', sonst: 'salz' },
      { text: 'Vom Küchengruß eine Geschichte erzählen', probe: ['erzaehlen', 4], dann: 'gruss', sonst: 'salz' } ] },
    show: { text: 'Die Bierdeckelburg steht. Nebentisch klatscht. Das Essen kommt, und ihr esst es WARM. Nacheinander, aber warm.', effekt: { paar: 14, ich: 10, geld: -38, hunger: 60, ruhe: 8, zeit: 45 }, ende: 'gut' },
    runde: { text: 'Nach der dritten Runde kennt {kind} alle beim Vornamen. Tisch sieben bezahlt euch den Nachtisch. Tisch vier möchte adoptiert werden.', effekt: { freunde: 16, paar: 8, geld: -24, hunger: 60, zeit: 45 }, ende: 'gut' },
    gruss: { text: 'Die Olive heißt Olaf und ist weit gereist. {kind} lauscht. Dann isst es Olaf. Ohne mit der Wimper zu zucken.', effekt: { paar: 10, ruhe: 8, geld: -38, hunger: 60, zeit: 45, kxp: { essen: 2 } }, ende: 'gut' },
    salz: { text: 'Salzstreuer: leer. Tischnachbar: gewürzt. Ihr lasst euch alles einpacken und esst im Auto. Es ist eigentlich ganz gemütlich.', effekt: { ruhe: -10, geld: -40, hunger: 55, paar: 4, zeit: 30 }, ende: 'schlecht' } } },

  { id: 'ruheabteil', titel: 'Ruhebereich', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 12, um: '09:00', szenen: {
    start: { text: 'Die Bahn hat eure Plätze geändert. In den Ruhebereich. {kind} liest das Schild nicht, es ist ja noch klein, aber es SPÜRT die Stille. Und holt Luft.', optionen: [
      { text: 'Lautlos-Wettbewerb ausrufen', probe: ['verhandeln', 5], dann: 'still', sonst: 'laut' },
      { text: 'Aus dem Fenster zeigen: „KÜHE!“', probe: ['ablenken', 4], dann: 'kuehe', sonst: 'laut' },
      { text: 'Allen vorab Gummibärchen und Ohrstöpsel reichen', probe: ['charme', 5], dann: 'buffet', sonst: 'laut' } ] },
    still: { text: '{kind} schweigt vier Stationen lang, mit dicken Backen. Ein Herr im Anzug macht mit. Er verliert.', effekt: { ruhe: 20, ich: 8, zeit: 40, kxp: { geduld: 2 } }, ende: 'gut' },
    kuehe: { text: 'Der halbe Wagen schaut nach Kühen. Sie werden gezählt. 61. Es ist die schönste Fahrt, die der Ruhebereich je hatte.', effekt: { ruhe: 12, freunde: 8, zeit: 40 }, ende: 'gut' },
    buffet: { text: 'Die Ohrstöpsel benutzt niemand. Die Gummibärchen sind in Minuten weg. Jemand packt ein Kartenspiel aus.', effekt: { freunde: 16, geld: -5, ruhe: 8, zeit: 40 }, ende: 'gut' },
    laut: { text: '„WARUM SIND HIER ALLE SO LEISE? SIND DIE TRAURIG?“ Kurze Pause. Eine Stimme von hinten: „Ja.“', effekt: { ruhe: -12, ich: -4, zeit: 40, xp: { haltung: 2 } }, ende: 'schlecht' } } },

  { id: 'baby_bauch', titel: 'Wie kommt das Baby in den Bauch?', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '17:00', szenen: {
    start: { text: 'Abendbrot. Oma ist da. Onkel Jörg ist da. {kind} legt das Messer hin: „Wie kommt eigentlich das Baby in den Bauch?“ Onkel Jörg kaut plötzlich sehr langsam.', optionen: [
      { text: 'Kindgerecht, ehrlich, kurz', probe: ['halbwissen', 6], dann: 'klar', sonst: 'wirr' },
      { text: 'Ruhig zurückfragen: „Was glaubst du denn?“', probe: ['haltung', 4], dann: 'theorie', sonst: 'wirr' },
      { text: '„Das erklärt Onkel Jörg.“', probe: ['charme', 5], dann: 'joerg', sonst: 'wirr' } ] },
    klar: { text: 'Zwei Sätze, alles richtig, niemand rot. {kind}: „Aha. Kann ich noch Gurke?“ Oma drückt unter dem Tisch deine Hand.', effekt: { ich: 18, ruhe: 10, naehe: 15 }, ende: 'gut' },
    theorie: { text: '„Mit dem Aufzug.“ Alle nicken. Es ist die beste Erklärung des Abends und bleibt vorerst gültig.', effekt: { ruhe: 16, naehe: 15 }, ende: 'gut' },
    joerg: { text: 'Jörg beginnt bei den Bienen, verliert sich bei den Blumen und endet bei Steuerklassen. {kind} hat danach Mitleid mit ihm.', effekt: { ruhe: 12, freunde: 10 }, ende: 'gut' },
    wirr: { text: 'Du hast „Storch“, „Samen“ und „Bestellung“ in einem Satz benutzt. {kind} wartet seitdem auf den Paketboten.', effekt: { ruhe: -10, ich: -4 }, ende: 'schlecht' } } },

  { id: 'kaefer', titel: 'Ein Begräbnis', ausloeser: 'aktion:spielplatz', vorrat: true, ab: 8, bis: 12, um: '09:00', szenen: {
    start: { text: '{kind} hält dir einen Käfer hin. Er bewegt sich nicht. „Schläft der?“ Du schaust auf diese kleine, offene Hand und merkst: Das ist jetzt so ein Moment.', optionen: [
      { text: 'Die Wahrheit sagen, ganz sanft', probe: ['halbwissen', 4], dann: 'wahr', sonst: 'traurig' },
      { text: 'Eine Rede halten', probe: ['erzaehlen', 4], dann: 'rede', sonst: 'traurig' } ] },
    wahr: { text: '„Der ist tot. Der wacht nicht mehr auf.“ {kind} denkt nach. „Dann braucht er eine Decke.“ Ihr nehmt ein Ahornblatt.', effekt: { naehe: 45, ruhe: 14, zeit: 15, kxp: { mut: 2 } }, ende: 'gut' },
    rede: { text: '„Er war ein guter Käfer. Er krabbelte, wohin er wollte.“ Drei fremde Kinder haben ihre Mützen abgenommen. Du wolltest nicht weinen. Es war ein KÄFER.', effekt: { naehe: 40, freunde: 8, ich: 8, zeit: 20 }, ende: 'gut' },
    traurig: { text: 'Du findest keine Worte. {kind} nimmt deine Hand. „Ist nicht schlimm. Ich kann das.“ Und dann hält es die Rede.', effekt: { naehe: 45, ruhe: 6, zeit: 20, kxp: { mut: 3 } }, ende: 'gut' } } },

  { id: 'ausmisten', titel: 'Das kann weg', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '15:30', szenen: {
    start: { text: 'Die Kiste mit dem kaputten Spielzeug ist seit einem Jahr unberührt. Du trägst sie zur Tür. {kind} sieht einen Plastikarm ohne Roboter und haucht: „Mein LIEBLINGSARM.“', optionen: [
      { text: 'Dreierregel: behalten, verschenken, loslassen', probe: ['verhandeln', 6], dann: 'regel', sonst: 'mehr' },
      { text: 'Den Roboter zum Arm wiederfinden', spiel: { art: 'suchen', ziel: 'robo' }, skill: 'spuernase', dann: 'robo', sonst: 'mehr' },
      { text: 'Aus allen Resten EIN Ding bauen', probe: ['reparieren', 6], dann: 'ding', sonst: 'mehr' } ] },
    regel: { text: '{kind} verschenkt sechs Dinge. Freiwillig. An ein Kind, „das noch keinen Arm hat“. Du schaust aus dem Fenster, bis es wieder geht.', effekt: { ruhe: 16, naehe: 15, kxp: { geduld: 3 }, zeit: 20 }, ende: 'gut' },
    robo: { text: 'Wiedervereinigung nach 14 Monaten! Es wird gefeiert. Die Kiste bleibt. Du hast verloren und dabei gewonnen.', effekt: { naehe: 30, ruhe: 6, zeit: 15 }, ende: 'gut' },
    ding: { text: 'Es hat vier Räder, zwei Köpfe und einen Lieblingsarm. Es heißt „Ding“. Es kann nichts. Alle lieben es.', effekt: { ich: 14, naehe: 30, zeit: 25 }, ende: 'gut' },
    mehr: { text: 'Die Kiste steht wieder im Kinderzimmer. Daneben steht jetzt eine zweite: Dinge aus DEINEM Schrank, die {kind} retten musste.', effekt: { ruhe: -9, zeit: 20 }, ende: 'schlecht' } } },

  { id: 'schwimmkurs', titel: 'Seepferdchen', ausloeser: 'zeit', vorrat: true, ab: 10, bis: 12, um: '15:00', szenen: {
    start: { text: 'Die Umkleide: 38 Grad, ein Haken für zwölf Kinder. Du ziehst einen nassen Strumpf über einen nassen Fuß. Drinnen ruft Trainer Manni: „Wer traut sich vom Rand?“', optionen: [
      { text: 'Den Spind im Blick behalten, alle Teile, sofort', spiel: { art: 'merken', symbole: ['hose', 'schuh', 'muetze', 'jacke'] }, skill: 'logistik', dann: 'rand', sonst: 'fremd' },
      { text: '{kind} nur ansehen und nicken', probe: ['kind:mut', 4], dann: 'sprung', sonst: 'hand' } ] },
    rand: { text: 'Alles beisammen. So siehst du es: wie {kind} springt, untergeht, auftaucht, hustet und STRAHLT. Erst sucht es Luft. Dann dich.', effekt: { ruhe: 14, naehe: 35, luft: 50, zeit: 50, kxp: { mut: 2 } }, ende: 'gut' },
    sprung: { text: 'Es springt. Einfach so. Manni klebt das Abzeichen auf die Badehose. Du nähst es später an. Mit Stichen in den Finger und ohne ein Wort der Klage.', effekt: { naehe: 30, luft: 50, ich: 12, zeit: 50, kxp: { mut: 3 } }, ende: 'gut' },
    hand: { text: 'Heute nicht. {kind} setzt sich zu dir, tropfend, auf deine trockene Hose. „Nächstes Mal.“ – „Nächstes Mal“, sagst du. Und deine Hose ist jetzt auch im Kurs.', effekt: { naehe: 40, luft: 30, zeit: 50 }, ende: 'egal' },
    fremd: { text: 'Du hast ein Kind angezogen. Schnell, gründlich, mit Mütze. Es war nicht deins. Die andere Mutter ist dankbar und verwirrt.', effekt: { ruhe: -8, freunde: 8, luft: 40, zeit: 50 }, ende: 'egal' } } },

  { id: 'puzzle', titel: '999 von 1000', ausloeser: 'zeit', vorrat: true, ab: 10, bis: 13, um: '16:00', szenen: {
    start: { text: 'Drei Wochen habt ihr gepuzzelt. Ein Leuchtturm, 1000 Teile, davon 700 Himmel. Jetzt fehlt EINS. Mitten in der Tür. {kind} schaut dich an. Du schaust {partner} an. {partner} schaut den Staubsauger an.', optionen: [
      { text: 'Alles umdrehen, was eine Unterseite hat', spiel: { art: 'suchen', ziel: 'puzzle', schwer: 1 }, skill: 'spuernase', dann: 'ganz', sonst: 'luecke' },
      { text: 'Ein Teil aus Pappe nachbauen', probe: ['basteln', 6], dann: 'pappe', sonst: 'luecke' } ] },
    ganz: { text: 'Unter dem Bein des Stuhls, auf dem du seit drei Wochen sitzt. {kind} legt es ein. Klick. Ihr sagt sehr lange nichts. Dann wollt ihr alle drei sofort noch eins.', effekt: { ich: 16, paar: 12, naehe: 30, ruhe: 10 }, ende: 'gut' },
    pappe: { text: 'Die Tür ist jetzt ein bisschen schief und ein bisschen blauer. {kind}: „Das ist das schönste Teil.“', effekt: { ich: 12, naehe: 35, paar: 6 }, ende: 'gut' },
    luecke: { text: '„Da geht der Leuchtturmwärter raus“, sagt {kind}. Die Lücke bleibt. Gerahmt. Bei Besuch erklärst du sie gern.', effekt: { ruhe: -5, naehe: 25 }, ende: 'egal' } } },

  { id: 'hochzeit', titel: 'Blumenkind', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 11, um: '13:30', szenen: {
    start: { text: 'Freunde heiraten. {kind} ist Blumenkind, hat eine Aufgabe und einen Korb. Es steht am Anfang des Mittelgangs, schaut in 90 Gesichter und setzt sich hin.', optionen: [
      { text: 'Am anderen Ende hinknien und die Arme aufmachen', probe: ['beruhigen', 5], dann: 'laeuft', sonst: 'selbst' },
      { text: 'Flüstern: „Der Boden hat Hunger. Füttere ihn.“', probe: ['erzaehlen', 4], dann: 'fuettert', sonst: 'selbst' },
      { text: 'Den Korb nehmen und SELBST streuen', probe: ['haltung', 5], dann: 'du', sonst: 'selbst' } ] },
    laeuft: { text: 'Es rennt. Die Blüten fliegen, der Korb fliegt, am Ende fliegt {kind} in deine Arme. Die Braut weint. Der Organist auch.', effekt: { naehe: 45, freunde: 20, ruhe: 10, zeit: 60 }, ende: 'gut' },
    fuettert: { text: 'Blatt für Blatt. „Happ. Happ.“ Es dauert neunzehn Minuten. Niemand möchte, dass es aufhört.', effekt: { freunde: 20, naehe: 25, ruhe: 8, zeit: 60 }, ende: 'gut' },
    du: { text: 'Du schreitest. Du streust. Es gibt ein Video. Es gibt inzwischen sehr viele Kopien dieses Videos.', effekt: { freunde: 22, ich: 14, zeit: 60 }, ende: 'gut' },
    selbst: { text: '{kind} schüttet den Korb aus, setzt ihn auf und ruft: „ICH BIN EIN RITTER.“ Die Trauung geht trotzdem durch.', effekt: { freunde: 10, ruhe: -6, zeit: 60 }, ende: 'egal' } } },

  { id: 'magen_darm', titel: 'Einer nach dem anderen', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 11, um: '16:50', szenen: {
    start: { text: '{kind} sagt: „Mein Bauch ist komisch.“ Vier Wörter. {partner} wird blass. Du schaust auf den Teppich, den hellen, und weißt, dass du ihn zum letzten Mal so siehst.', optionen: [
      { text: 'Eimer! Handtücher! Stellung halten!', probe: ['medizin', 5], dann: 'eimer', sonst: 'teppich' },
      { text: 'Zu spät. Lappen.', spiel: { art: 'flecken', schwer: 1 }, skill: 'flecken', dann: 'sauber', sonst: 'teppich' } ] },
    eimer: { text: 'Gefangen. Du hältst den kleinen Kopf, streichst die Haare weg und sagst die Worte, die schon deine Mutter gesagt hat. Auf einmal kannst du das.', effekt: { naehe: 50, ruhe: 4, ich: 8, zeit: 30, merke: 'krank' }, optionen: [
      { text: 'Zwieback, Decke, Schoß', dann: 'schoss' } ] },
    sauber: { text: 'Die Wohnung riecht nach Zitrone und Tapferkeit. Dann sagt {partner}: „Mein Bauch ist auch komisch.“', effekt: { ruhe: 2, paar: 6, zeit: 30, xp: { medizin: 2 } }, optionen: [
      { text: 'Zwieback, Decke, Schoß. Für alle.', dann: 'schoss' } ] },
    schoss: { text: 'Drei unter einer Decke, ein Hörspiel, Salzstangen. Alles ist furchtbar und niemand möchte woanders sein.', effekt: { naehe: 30, paar: 12, ruhe: 10, hunger: 25 }, ende: 'gut' },
    teppich: { text: 'Der Teppich war sowieso ein Sonderangebot. Das Sofa auch. Der Flur war Altbau.', effekt: { ruhe: -14, geld: -20, naehe: 25, zeit: 40, xp: { medizin: 2, nerven: 2 } }, ende: 'schlecht' } } },

  { id: 'ohne_schlaf', titel: '„Ich bin zu groß zum Schlafen“', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 10, um: '17:15', spaet: '19:00', szenen: {
    start: { text: '{kind} hat heute den Mittagsschlaf abgeschafft. Per Ansage. Jetzt sinkt der Kopf Richtung Suppe, und wenn es JETZT einschläft, ist es um zehn wieder wach. Bis drei.', effekt: { muede: -20 }, optionen: [
      { text: 'Wachhalten mit allem, was du hast', probe: ['ablenken', 6], dann: 'wach', sonst: 'suppe' },
      { text: 'Tanzparty in der Küche', probe: ['haltung', 4], dann: 'tanz', sonst: 'suppe' },
      { text: 'Nerven behalten und fünf Minuten zulassen. Genau fünf.', probe: ['nerven', 6], dann: 'fuenf', sonst: 'suppe' } ] },
    wach: { text: 'Kalte Waschlappen, heiße Rätsel, ein Handstand. Es hält durch. Heute Abend fällt es ins Bett wie ein Baum. Und du daneben aufs Sofa.', effekt: { ruhe: 8, luft: 20, ich: 6 }, ende: 'gut' },
    tanz: { text: 'Ihr tanzt zu einem Lied von früher. {kind} steht auf deinen Füßen. Irgendwann tanzt nur noch du, und ein schwerer Kopf liegt an deiner Schulter.', effekt: { naehe: 40, ruhe: 12, ich: 14, luft: 15 }, ende: 'gut' },
    fuenf: { text: 'Fünf Minuten, sanft geweckt, gut gelaunt. Das ist vor dir noch niemandem gelungen. Man wird dir nicht glauben.', effekt: { zeit: 5, muede: 30, ruhe: 16 }, ende: 'gut' },
    suppe: { text: 'Es schläft. In der Suppe. Mit einer Nudel auf der Stirn. Ihr macht ein Foto und stellt euch auf eine lange Nacht ein.', effekt: { muede: 45, schlaf: -14, ruhe: -4 }, ende: 'schlecht' } } },

  // ---- Nur mit drei Kindern
  { id: 'unterzahl', titel: 'In Unterzahl', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 13, um: '15:30', dritt: true, szenen: {
    start: { text: 'Drei Kinder, zwei Hände. {baby} weint, {mittel} isst Knete, und {kind} hat „nur eine ganz kurze Frage“. Sie hat neun Teile.', effekt: { ruhe: -4 }, optionen: [
      { text: 'Manndeckung aufgeben, Raumdeckung!', probe: ['logistik', 6], dann: 'raum', sonst: 'flut' },
      { text: '{kind} zum Kapitän ernennen', probe: ['kind:selbst', 5], dann: 'kapitaen', sonst: 'flut' },
      { text: 'Ein Satz, der alle drei gleichzeitig stoppt', probe: ['ablenken', 6], dann: 'satz', sonst: 'flut' } ] },
    raum: { text: 'Du stehst in der Mitte wie ein Leuchtturm. Alles ist in Armlänge. Es ist laut, es klebt, und du hast ALLES IM GRIFF.', effekt: { ruhe: 16, ich: 12, naehe: 20 }, ende: 'gut' },
    kapitaen: { text: '{kind} teilt ein: „{mittel}, Knete ist aus. {baby}, pscht.“ Es klappt. Du stehst daneben und wirst nicht gebraucht. Kurz. Es ist herrlich und ein bisschen traurig.', effekt: { ruhe: 20, naehe: 25, kxp: { selbst: 3 } }, ende: 'gut' },
    satz: { text: '„Wer hat denn den Hund reingelassen?“ Stille. Drei Köpfe drehen sich. Ihr habt keinen Hund. Sie suchen ihn zwanzig Minuten.', effekt: { ruhe: 22, zeit: 20 }, ende: 'gut' },
    flut: { text: 'Du setzt dich auf den Boden. Nacheinander setzen sich alle drei auf dich. Es wird ruhiger. Irgendwo dort unten bist du.', effekt: { ruhe: -8, naehe: 45, xp: { nerven: 3 } }, ende: 'egal' } } },

  { id: 'kombi', titel: 'Das Auto mit den Schiebetüren', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 12, um: '11:00', dritt: true, ohneKind: true, szenen: {
    start: { text: 'Drei Kindersitze passen nicht ins Auto. Ihr habt es mit Seife versucht. Der Verkäufer führt euch zu einem Fahrzeug mit Schiebetüren. Er sagt „praktisch“. Ihr hört eure Jugend leise Tschüss sagen.', optionen: [
      { text: 'Knallhart verhandeln', probe: ['verhandeln', 6], dann: 'rabatt', sonst: 'voll' },
      { text: 'Die Finanzierung lesen. Auch das Kleine.', spiel: { art: 'formular', satz: 'sonderantrag' }, skill: 'buerokratie', dann: 'rabatt', sonst: 'voll' },
      { text: 'Die Seifenmethode perfektionieren', probe: ['improvisation', 7], dann: 'seife', sonst: 'voll' } ] },
    rabatt: { text: 'Fußmatten gratis! Auf der Heimfahrt öffnet {partner} per Knopfdruck die Schiebetür. Noch mal. Noch mal. Ihr seid verloren, und ihr seid glücklich.', effekt: { paar: 18, ich: 6, geld: -30, zeit: 30 }, ende: 'gut' },
    seife: { text: 'Sie passen! Alle drei! Sie passen nur nie wieder heraus. Der Wagen ist jetzt ein Zimmer.', effekt: { ruhe: 10, ich: 12, zeit: 30 }, ende: 'gut' },
    voll: { text: 'Du hast das Modell „Familienglück Plus“ unterschrieben. Mit Dachzelt. Wofür ist das Dachzelt?', effekt: { geld: -60, paar: 5, zeit: 30 }, ende: 'egal' } } },

  // ---- Folgen von Zweisamkeit
  { id: 'funke', titel: 'Ein einziger Abend', ausloeser: 'folge', ohneKind: true, szenen: {
    start: { text: 'Monatelang habt ihr nur Einkaufslisten getauscht. Dann: EIN Moment. EINER. Auf dem Waschbeckenrand liegt ein Test. Zwei Striche. {partner} flüstert: „Wir waren doch dabei fast eingeschlafen.“', effekt: { paar: 14, merke: 'erwartet', film: 'erwartet' }, optionen: [
      { text: 'Lachen, bis es hallt', dann: 'lachen' }, { text: 'Die Wahrscheinlichkeit ausrechnen', probe: ['halbwissen', 5], dann: 'quote', sonst: 'lachen' } ] },
    lachen: { text: 'Ihr sitzt auf dem Badewannenrand und lacht, und irgendwann weint ihr ein bisschen, und dann lacht ihr wieder. Willkommen, du. Gutes Timing hat in dieser Familie niemand.', effekt: { ruhe: 8, ich: 6 }, ende: 'gut' },
    quote: { text: 'Du kommst auf null Komma irgendwas. „Lotto spielen wir trotzdem nicht“, sagt {partner}. „Wir haben ja schon gewonnen.“', effekt: { paar: 10, ruhe: 8 }, ende: 'gut' } } },

  { id: 'drittes_striche', titel: 'Schon wieder zwei Striche', ausloeser: 'folge', ohneKind: true, szenen: {
    start: { text: 'Ihr starrt auf den Test. Der Test starrt zurück. „Der ist bestimmt abgelaufen.“ Ist er nicht. Das dritte Kind kündigt sich an. Ab jetzt seid ihr in der Unterzahl.', effekt: { paar: 10, merke: 'erwartet', film: 'erwartet' }, optionen: [
      { text: '„Ab drei soll es egal sein“', dann: 'egal' }, { text: 'Die Bodys vom Dachboden holen. Wieder.', probe: ['spuernase', 4], dann: 'bodys', sonst: 'egal' } ] },
    egal: { text: 'Das sagen alle. Alle, die es sagen, haben dabei dieses Flackern im Auge. Aber auch dieses Leuchten.', effekt: { ruhe: 5 }, ende: 'egal' },
    bodys: { text: 'Der kleinste ist so groß wie deine Hand. „War {kind} wirklich mal so winzig?“ Ihr bleibt viel länger auf dem Dachboden als geplant.', effekt: { ruhe: 12, paar: 10, windeln: 4 }, ende: 'gut' } } },

  { id: 'drittes_da', titel: 'Und dann waren es fünf', ausloeser: 'folge', ohneKind: true, szenen: {
    start: { text: 'Level aufgestiegen! {baby} ist da. {mittel} bringt einen Keks als Begrüßung. {kind} klopft dir auf die Schulter: „Keine Sorge. Ich kenn das schon.“', optionen: [
      { text: 'Alle fünf in ein Bett', dann: 'bett' }, { text: '{kind} die Einweisung überlassen', probe: ['kind:selbst', 5], dann: 'einweisung', sonst: 'bett' } ] },
    bett: { text: 'Zehn Füße. Du zählst sie zweimal. Irgendwer liegt auf deinem Arm, irgendwer auf deinem Gesicht. Voller wird ein Leben nicht.', effekt: { naehe: 50, ruhe: 14, paar: 10 }, ende: 'gut' },
    einweisung: { text: '„Das ist {w:Mama|Papa}. Immer zweimal rufen. Das ist {partner}, hat die Kekse. Nachts weinen hilft.“ {baby} nickt. Es hat wirklich genickt.', effekt: { ruhe: 16, naehe: 35, kxp: { selbst: 4 } }, ende: 'gut' } } },
];
