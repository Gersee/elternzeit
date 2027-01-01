// Ihr zwei: was du für den anderen tun kannst (gesten) und womit {partner} dich überrascht (ueberraschungen).
// Die Logik steht in js/beziehung.js. {ptrank} ist das Lieblingsgetränk von {partner}.

// ---- Stellschrauben
export const regeln = {
  takt: 30,          // so oft (Spielminuten) kann {partner} auf eine Idee kommen
  proTag: 2,
  abstand: 40,       // Ruhe nach der letzten Quest
  // Chance je Gelegenheit = basis + stufe * proStufe + Partnerschaft über "ab" + Nachklang. stufe = Mittel aus deinem Level "Zu zweit bleiben" und dem Level "Denkt an dich"
  chance: { basis: 0.005, proStufe: 0.011, paarAb: 30, proPaar: 0.0006, proNachklang: 0.0006, min: 0.01, max: 0.22 },
  // Gut gemeint, aber Eltern: Chance, dass etwas dazwischenkommt
  panne: { basis: 0.5, proPartner: 0.035, proDu: 0.012, min: 0.15, max: 0.5 },
  // Paarmoment = alles, was die Partnerschaft auf einen Schlag um mindestens "ab" füllt, egal ob Geste, Lob, Überraschung oder Quest.
  // Er trainiert euch beide: du und er = [[ab so viel Partnerschaft, Punkte], ...], das Größte zuerst. {partner} lernt höchstens erProTag Punkte am Tag, also Schritt für Schritt.
  moment: { ab: 4, du: [[25, 3], [12, 2], [0, 1]], er: [[20, 2], [0, 1]], erProTag: 4, nachklang: 0.5 },
  nachklangUeberNacht: 0.6, // so viel von deinen Gesten wirkt am nächsten Tag noch nach
  geschafft: { paar: 8, luft: 30 },
};

// ---- Was du tun kannst. Mit jedem Level in "Zu zweit bleiben" kommen neue Ideen dazu.
// level: ab diesem Level | sperre: Minuten bis zum nächsten Mal | hall: zusätzlicher Nachklang, macht Überraschungen wahrscheinlicher
// ohneKind: true = nur, wenn das Kind schläft oder betreut ist | stoer: Chance, dass etwas dazwischenkommt (dann wirkt es halb)
export const gesten = [
  { id: 'kuss', name: 'Ein Kuss, sechs Sekunden lang', level: 1, zusatz: 'Zählt innerlich mit. Nicht laut.', sperre: 240, hall: 6, effekt: { paar: 6, zeit: 1 },
    gut: ['Eins, zwei, drei. Bei vier fällt euch beiden ein, wie das mal war. Bei sechs habt ihr vergessen zu zählen.', 'Sechs Sekunden sind sehr lang, wenn man sonst nur „Tschüss, Müll!“ ruft. Und sehr kurz.'],
    stoer: 0.3, stoert: 'Bei Sekunde vier schiebt sich ein kleiner Kopf dazwischen. „Ich auch.“ Ihr küsst jetzt zu dritt.' },
  { id: 'zuhoeren', name: '„Wie war dein Tag?“ Und dann zuhören', level: 2, zusatz: '20 Minuten, ohne einen einzigen Lösungsvorschlag', sperre: 400, hall: 12, effekt: { paar: 11, ruhe: 3, zeit: 20 },
    gut: ['Dir lagen drei Lösungen auf der Zunge. Du hast „Das klingt anstrengend“ gesagt. {partner} atmet aus, als hätte jemand ein Fenster geöffnet.', '{partner} erzählt. Du nickst. Dann fragt {p:sie|er} dich dasselbe. Du hattest vergessen, dass du auch einen Tag hattest.'],
    stoer: 0.3, stoert: '„Und dann hat die Kollegin …“ „ICH HAB EINEN POPEL!“ Ihr verschiebt das Ende der Geschichte. Den Anfang hast du dir gemerkt, das zählt.' },
  { id: 'danke', name: 'Danke sagen, für etwas ganz Bestimmtes', level: 3, zusatz: 'Nicht „für alles“. Für die Sache mit den Feuchttüchern', sperre: 400, hall: 14, effekt: { paar: 9, zeit: 2, pxp: { sehen: 1 } },
    gut: ['„Danke, dass du die Nagelschere zurück in die Schublade gelegt hast.“ {partner} bleibt stehen. Jemand hat es bemerkt. JEMAND HAT ES BEMERKT.', '„Du hast heute Nacht gar nicht geseufzt, als du aufgestanden bist. Das war schön.“ {partner} legt sich die Hand aufs Herz und dann den Geschirrspüler ein.'] },
  { id: 'trank', name: '{ptrank} bringen, genau richtig', level: 3, zusatz: 'Mit der guten Tasse, der ohne Dinosaurier', sperre: 300, hall: 10, effekt: { paar: 9, zeit: 8, xp: { zubereiten: 2 } },
    gut: ['Genau die richtige Farbe, genau die richtige Menge. {partner} hält die Tasse mit beiden Händen und sagt eine Weile nichts. Es ist ein gutes Nichts.', 'Du stellst die Tasse hin und gehst einfach wieder. Keine Bitte, keine Frage. {partner} schaut dir nach wie einem Regenbogen.'],
    stoer: 0.2, stoert: 'Auf dem Weg hat {kind} einen Keks hineingetunkt. Und die Hand. {partner} trinkt trotzdem und nennt es „Familienrezept“.' },
  { id: 'zettel', name: 'Einen Zettel in die Jackentasche stecken', level: 4, zusatz: 'Wirkt später. Dafür lange', sperre: 1440, hall: 30, effekt: { paar: 6, zeit: 3 },
    gut: ['„Ich würde dich wieder nehmen. Auch müde.“ Irgendwann steht jemand an einer Haltestelle und grinst in seine Jacke.', 'Du malst ein Herz. Es sieht aus wie eine Kartoffel. Darunter steht: „Für dich, von Herzen. Oder von Kartoffeln.“'] },
  { id: 'teamsitzung', name: 'Teamsitzung mit Keksen', level: 5, zusatz: '30 Minuten, alles aus beiden Köpfen auf einen Zettel', sperre: 1440, hall: 16, ohneKind: true, effekt: { paar: 12, ruhe: 14, zeit: 30, pxp: { sehen: 3 } },
    gut: ['Auf dem Zettel stehen 41 Dinge. Vier davon waren keinem bewusst, sieben streicht ihr, den Rest teilt ihr auf. Dein Kopf ist plötzlich so leer, dass es hallt.', 'Tagesordnungspunkt 1: Kekse. Punkt 2: Wer denkt an die Gummistiefel? {partner} sagt: „Ich. Ab jetzt immer.“ Du beantragst Protokoll.'],
    stoer: 0.15, stoert: 'Ihr kommt bis Punkt 3. Dann ruft jemand nach Wasser. Aber die Kekse sind weg, und die Gummistiefel auch: erledigt.' },
  { id: 'freiabend', name: '„Heute hast du frei. Ich mache alles“', level: 5, zusatz: 'Kostet dich Ruhe, schenkt {partner} den Abend', sperre: 1440, hall: 36, effekt: { paar: 16, ruhe: -7, zeit: 15 },
    gut: ['{partner} steht im Flur und weiß nicht, wohin mit so viel Freiheit. Zwanzig Minuten später hörst du Musik aus der Badewanne. Alte Musik. Eure.', '{partner} liest. Ein Buch. Aus Papier. Ab und zu lacht es hinter den Seiten, und du wischst sehr zufrieden einen Tisch ab.'] },
  { id: 'tanz', name: 'Küchentanz, ein Lied lang', level: 6, zusatz: 'Geht auch mit Kind auf dem Arm', sperre: 400, hall: 16, effekt: { paar: 14, naehe: 20, luft: 10, zeit: 5 },
    gut: ['Das Lied lief, als ihr euch kennengelernt habt. Die Nudeln kochen über. Niemand dreht sich um.', '{partner} führt. Du führst auch. Ihr dreht euch in entgegengesetzte Richtungen und trefft euch am Kühlschrank wieder. Applaus.'] },
  { id: 'frage', name: 'Eine Frage, die nichts mit dem Kind zu tun hat', level: 7, zusatz: '45 Minuten, und niemand sagt „Windel“', sperre: 1440, hall: 28, ohneKind: true, effekt: { paar: 24, ich: 8, zeit: 45 },
    gut: ['„Wovon träumst du gerade?“ Erst kommt „Von Schlaf“. Dann kommt lange nichts. Dann kommt ein kleines Boot, ein See und ein Plan, den du noch nie gehört hast.', '„Was möchtest du können, wenn du sechzig bist?“ {partner} sagt: „Cello.“ Zwölf gemeinsame Jahre, und du lernst gerade jemanden kennen.'],
    stoer: 0.2, stoert: 'Ihr haltet eine halbe Stunde durch. Dann sagt jemand: „Guck mal, wie es heute gelacht hat“, und ihr schaut Videos. Auch das seid ihr.' },
  { id: 'picknick', name: 'Picknick auf dem Wohnzimmerteppich', level: 8, zusatz: '60 Minuten, eine Decke, alle Kerzen', sperre: 1440, hall: 34, ohneKind: true, effekt: { paar: 30, ruhe: 10, essen: -1, zeit: 60 },
    gut: ['Käse, Trauben, eine Lichterkette vom Kindergeburtstag. Ihr liegt auf dem Rücken und seht an die Decke, als wäre sie Italien.', 'Nach zehn Minuten findet {partner} unter der Decke einen Bauklotz, nach zwanzig einen halben Zwieback. Ihr nennt es den zweiten Gang.'],
    stoer: 0.25, stoert: 'Zwei kleine Füße stehen am Rand der Decke. „Ist das ein Fest?“ Ja. Ist es. Du hebst die Decke an.' },
  { id: 'brief', name: 'Einen echten Brief schreiben', level: 9, zusatz: 'Mit Stift. {partner} hebt ihn für immer auf', sperre: 2880, hall: 60, effekt: { paar: 30, ich: 6, zeit: 25 },
    gut: ['Zwei Seiten. Du hast geschrieben, was du siehst, wenn {partner} nicht merkt, dass du hinsiehst. {partner} liest es im Stehen, setzt sich, liest es noch mal.', '„Liebe Grüße“ kam dir als Schluss zu wenig vor. Da steht jetzt: „Mit dir. Immer wieder.“ Der Brief wohnt ab heute in {p:ihrer|seiner} Nachttischschublade.'] },
  { id: 'blick', name: 'Ein Blick quer durch den Raum', level: 10, zusatz: 'Mehr braucht ihr nicht mehr', sperre: 240, hall: 25, effekt: { paar: 18, ruhe: 6 },
    gut: ['Zwischen euch: ein schreiendes Kind, ein Wäscheberg, umgekippter Saft. Ihr seht euch an. Eine Augenbraue. Alles gesagt. Beide lachen.', 'Ihr nickt gleichzeitig. {partner} nimmt den Lappen, du das Kind. Wer euch zusieht, glaubt an Telepathie.'] },
];

// ---- Womit {partner} dich überrascht
// stufe: so eingespielt müsst ihr sein (Mittel aus beiden Skills) | ab / bis: Kapitel | zeit: wann am Tag
// wo: 'hier' = {partner} ist zu Hause, 'weg' = {partner} arbeitet und meldet sich, 'frei' = {partner} nimmt sich tagsüber frei und kommt früher | kind: 'dabei', 'schlaeft' oder leer = egal
// art: 'geste' (passiert sofort), 'auszeit' ({partner} nimmt das Kind, minuten lang; weg: true = beide verlassen das Haus),
//      'kita' (bringt das Kind hin), 'abend' (Babysitter, ihr geht aus)
// gewicht: wie gern {partner} diese Idee nimmt (sonst 1) | selten: mit dieser Chance wird wirklich etwas daraus (sonst immer) | nebenbei: zählt nicht zu proTag
// panne: geht schief, bleibt aber lieb gemeint. Auszeiten außer Haus haben stattdessen Anrufe (unten)
export const ueberraschungen = [
  { id: 'nachricht', nebenbei: true, selten: 0.6, art: 'geste', icon: 'reden', stufe: 1, ab: 1, bis: 13, zeit: ['09:30', '16:00'], wo: 'weg', titel: 'Nachricht von {partner}', effekt: { paar: 9, ruhe: 4 },
    texte: ['„Sitze in einer Besprechung und denke an dich. Alle denken, ich lächle wegen der Quartalszahlen.“', '„Nur so: Du machst das großartig. Und wo ist eigentlich die Fernbedienung?“', 'Ein Foto von einer Wolke. Darunter: „Sieht aus wie {kind}, wenn es Gurke probiert.“ Sie tut es wirklich.'] },
  { id: 'fruehstueck', selten: 0.6, art: 'geste', icon: 'kaffee', stufe: 1, ab: 1, bis: 13, zeit: ['06:20', '08:20'], wo: 'hier', titel: '{trank} ans Bett', effekt: { schlaf: 6, ruhe: 8, paar: 9 },
    texte: ['{partner} steht mit einer Tasse vor dir. „{trank}. Warm. Trink, ich stehe Schmiere.“ Du trinkst. Er ist WARM. Im Flur hält jemand mit ausgebreiteten Armen ein Kind auf.'],
    panne: { texte: ['{trank} ans Bett! Auf den letzten zwei Metern kreuzte {kind} die Flugbahn. Im Becher sind noch drei Schlucke, auf {partner} der Rest. Es waren die besten drei Schlucke der Woche.'], effekt: { ruhe: 4, paar: 8 } } },
  { id: 'gekocht', gewicht: 2, art: 'geste', icon: 'topf', stufe: 1, ab: 1, bis: 13, zeit: ['17:10', '19:45'], wo: 'hier', titel: '„Ich habe schon mal für dich gekocht“', effekt: { paar: 12, ruhe: 9, hunger: 45 },
    texte: ['Der Tisch ist gedeckt. Es gibt dein Lieblingsessen und daneben, sauber getrennt, Nudeln ohne alles. {partner} sagt: „Setz dich. Du stehst heute nicht mehr auf.“ Du stehst nur zweimal auf.', 'Es duftet bis ins Treppenhaus. {partner} trägt eine Schürze und Stolz. „Ist nur was Kleines.“ Es ist Lasagne. LASAGNE ist nie was Kleines.'],
    panne: { texte: ['{partner} hat für dich gekocht! Dann kam die Sache mit der Windel, dann das Telefon, dann der Rauchmelder. Es gibt jetzt Butterbrote bei Kerzenlicht. Die Kerzen waren ohnehin für den Rauch.', '„Überraschung! Curry!“ {kind} hat beim Würzen geholfen. Mit Zimt. Mit sehr viel Zimt. Ihr bestellt Pizza, und {partner} bekommt einen Kuss für den Mut.'], effekt: { paar: 9, hunger: 30, ruhe: 3 } } },
  { id: 'abnehmen', art: 'auszeit', icon: 'paar', stufe: 1, ab: 1, bis: 13, zeit: ['17:10', '19:10'], minuten: 50, wo: 'hier', kind: 'dabei', titel: '„Gib mal her, ihr zwei hattet genug Tag“', effekt: { ruhe: 6, paar: 5 },
    texte: ['{partner} nimmt dir {kind} ab, einfach so, noch mit einem Schuh am Fuß. „Eine Stunde. Mach was Schönes. Oder mach nichts. Nichts ist auch schön.“'], ja: 'Danke. Du bist ein Geschenk', nein: 'Bleibt hier, wir kuscheln zu dritt', zurueck: 'Eine ganze Stunde. {partner} ist zerzaust, {kind} strahlt. Auf beiden klebt derselbe Sticker.' },
  { id: 'waesche', art: 'geste', icon: 'hose', stufe: 2, ab: 2, bis: 13, zeit: ['17:30', '22:00'], wo: 'hier', titel: 'Der Wäscheberg ist weg', effekt: { ruhe: 12, paar: 8 },
    texte: ['Wo der Berg war, ist ein Sessel. Du hattest vergessen, dass ihr einen Sessel habt. {partner} lehnt daneben wie neben einem erlegten Mammut.'],
    panne: { texte: ['{partner} hat ALLES gewaschen. Auch den roten Strampler. Ihr seid jetzt eine Familie in Rosa. Auf dem Foto seht ihr aus wie eine sehr glückliche Band.'], effekt: { paar: 9, ruhe: 5 } } },
  { id: 'einkauf', art: 'geste', icon: 'moehre', stufe: 2, ab: 1, bis: 13, zeit: ['17:10', '20:30'], wo: 'hier', titel: '„War noch kurz einkaufen“', effekt: { windeln: 4, tuecher: 4, essen: 4, paar: 7, ruhe: 5 },
    texte: ['Zwei volle Taschen. Windeln in der RICHTIGEN Größe. Und ganz unten, unter den Möhren, deine Lieblingsschokolade. Versteckt. Vor allen. Du liebst diesen Menschen.'],
    panne: { texte: ['Fünf Sorten Käse, eine Ananas, Grillkohle. Der Zettel lag auf der Kommode. „Aber guck, ANANAS!“ Ihr esst Käse mit Ananas. Es wird ein großartiger Abend.'], effekt: { essen: 6, paar: 8 } } },
  { id: 'ausschlafen', selten: 0.6, art: 'auszeit', icon: 'bett', stufe: 2, ab: 2, bis: 13, zeit: ['06:10', '07:05'], minuten: 65, wo: 'hier', kind: 'dabei', titel: '„Bleib liegen. Ich hab’s“', effekt: { schlaf: 16, paar: 7 },
    texte: ['{partner} zieht dir die Decke bis ans Kinn und trägt {kind} hinaus. „Wir machen Frühstück. Du machst die Augen zu.“ Die Tür schließt sich. Leise. LEISE.'], ja: 'Mmmpf (das heißt danke)', nein: 'Kommt lieber beide mit unter die Decke', zurueck: '{partner} und {kind} haben gefrühstückt. Die Küche auch.' },
  { id: 'kitaweg', art: 'kita', icon: 'kita', stufe: 2, ab: 7, bis: 13, zeit: ['07:20', '08:25'], wo: 'hier', kind: 'dabei', titel: '„Ich bringe {kind} heute hin“', effekt: { ruhe: 12, ich: 8, paar: 8 },
    texte: ['{partner} hat die Brotdose gepackt, BEIDE Handschuhe gefunden und sogar an den Turnbeutel gedacht. Zwei Hände winken von der Ecke. Du stehst in einer stillen Wohnung und hörst den Kühlschrank summen. Ein schönes Lied.', '{partner} trägt den Rucksack, {kind} trägt einen Stock, beide tragen Mützen. Die Tür fällt zu. Es ist noch nicht acht, und du hast zwei freie Hände.'],
    panne: { texte: ['Sie sind los! Zwei Minuten später klingelt es: der Rucksack. Drei Minuten später: der Hase. Dann: „Ist heute Mottotag?“ Aber dann sind sie wirklich los. Zu Fuß, als Piraten.'], effekt: { ruhe: 5, paar: 8 } } },
  { id: 'musik', art: 'geste', icon: 'paar', stufe: 3, ab: 2, bis: 13, zeit: ['17:30', '21:30'], wo: 'hier', titel: 'Euer Lied', effekt: { paar: 16, ruhe: 6, naehe: 15 },
    texte: ['Aus der Küche kommt ein Lied, das ihr seit Jahren nicht gehört habt. {partner} streckt dir die Hand hin. An der Hand klebt Marmelade. Du nimmst sie trotzdem. Vielleicht deshalb.'],
    panne: { texte: ['Euer Lied! Nach vier Takten übernimmt der Lautsprecher die Kinderplaylist. Ihr tanzt engumschlungen zum Lied vom Bagger. Es ist jetzt auch euer Lied.'], effekt: { paar: 12, luft: 15, ruhe: 3 } } },
  { id: 'freunde', art: 'auszeit', icon: 'reden', stufe: 3, ab: 3, bis: 13, zeit: ['17:10', '18:45'], minuten: 90, wo: 'hier', kind: 'dabei', titel: '„Du rufst jetzt deine Leute an“', effekt: { freunde: 22, ich: 6, paar: 6 },
    texte: ['{partner} drückt dir dein Telefon in die Hand. Es klingelt schon. „Ich habe alle vorgewarnt. Ihr habt anderthalb Stunden. {kind} und ich bauen solange eine Stadt.“ Am anderen Ende sagt jemand deinen Vornamen.'], ja: 'Du hast an meine Freunde gedacht?', nein: 'Morgen. Heute baue ich mit', zurueck: 'Die Stadt steht. Sie hat drei Bürgermeister und keine einzige Toilette. {partner} ist einer davon.' },
  { id: 'spielplatz', art: 'auszeit', icon: 'schaukel', stufe: 3, ab: 4, bis: 13, zeit: ['17:10', '18:00'], minuten: 85, weg: true, wo: 'hier', kind: 'dabei', titel: '„Wir zwei gehen auf den Spielplatz“', effekt: { paar: 6, ruhe: 5 },
    texte: ['{partner} hat die Matschhose schon in der Hand. „Du kommst nicht mit. Das ist kein Vorschlag, das ist ein Geschenk.“ {kind} winkt dir zum Abschied mit einer Schaufel.'], ja: 'Viel Spaß! Ich rühre mich nicht', nein: 'Da komme ich aber mit', zurueck: 'Sandig, hungrig, glücklich. {kind} erzählt alles gleichzeitig. {partner} leert am Eingang zwei Schuhe aus. Es entsteht eine Düne.' },
  { id: 'bad', art: 'geste', icon: 'stern', stufe: 4, ab: 2, bis: 13, zeit: ['19:30', '22:15'], wo: 'hier', kind: 'schlaeft', titel: 'Ein Bad, nur für dich', effekt: { ich: 18, ruhe: 14, schlaf: 4, paar: 9, zeit: 30 },
    texte: ['Die Wanne ist voll, die Gummitiere sitzen in Reih und Glied auf dem Klodeckel, mit dem Gesicht zur Wand. An der Tür hängt ein Schild: „Besetzt. Von einem Menschen.“'],
    panne: { texte: ['Ein Bad, nur für dich! Das warme Wasser reicht bis zu den Knöcheln, der Rest steckt in der Spülmaschine. Ihr sitzt auf dem Wannenrand, vier Füße im Wasser, und lacht, bis ihr „Pssst!“ sagen müsst.'], effekt: { paar: 15, ruhe: 8, zeit: 20 } } },
  { id: 'kopf', art: 'geste', icon: 'buch', stufe: 5, ab: 4, bis: 13, zeit: ['17:30', '22:00'], wo: 'hier', titel: '„Hab ich schon erledigt“', effekt: { ruhe: 20, paar: 14 },
    texte: ['Der Termin bei der Kinderärztin. Das Geschenk für Samstag. Die Anmeldung, die seit drei Wochen in deinem Kopf wohnt. {partner} sagt dreimal „Hab ich schon“ und hakt deine unsichtbare Liste ab, als hätte {p:sie|er} sie immer gesehen.'],
    panne: { texte: ['{partner} hat den Arzttermin gemacht! Das Geschenk besorgt! Die Anmeldung abgegeben! Den Termin hattest du auch gemacht. Ihr habt jetzt zwei. Einer ist für {kind}, den anderen nehmt ihr als Ausflug.'], effekt: { ruhe: 10, paar: 12 } } },
  { id: 'grosserausflug', selten: 0.3, art: 'auszeit', icon: 'auto', stufe: 5, ab: 5, bis: 13, zeit: ['10:00', '15:40'], minuten: 130, weg: true, wo: 'frei', kind: 'dabei', titel: '„{kind} und ich machen heute einen Ausflug“', effekt: { paar: 9, ruhe: 8, ich: 6 },
    texte: ['{partner} steht mitten am Tag in der Tür und hat sich freigenommen. Das Auto ist gepackt. Brote, Wechselsachen, Sonnencreme, der Hase. {partner} hat an ALLES gedacht. „Zwei Stunden mindestens. Und du rufst nicht an.“ Der Wagen biegt um die Ecke. Du winkst noch eine Weile der Straße.'], ja: 'Fahrt! Fahrt, bevor ich weine', nein: 'Rutscht mal. Ich komme mit', zurueck: 'Sie haben Enten gesehen, einen Kran und „einen Mann mit Hut“. {kind} schläft fast im Stehen. {partner} sagt: „Das machen wir jetzt öfter.“' },
  { id: 'babysitter', gewicht: 5, art: 'abend', icon: 'paar', stufe: 4, ab: 4, bis: 13, zeit: ['18:10', '19:10'], wo: 'hier', kind: 'dabei', titel: '„Ich habe einen Babysitter besorgt“', effekt: { paar: 36, ich: 12, ruhe: 14, geld: -35 },
    texte: ['{partner} trägt ein Hemd. Mit Knöpfen. „In zehn Minuten kommt Lena von nebenan. Der Tisch ist auf halb acht bestellt. {kind} kennt sie, {kind} liebt sie, und du ziehst jetzt Schuhe an, die man nicht mit Klett zumacht.“'], ja: 'Ich habe noch Schuhe?', nein: 'Lieb von dir! Aber heute bitte nur Sofa',
    zurueck: 'Zwei Gänge, ein Nachtisch, zwei Löffel. Ihr habt euch Geschichten erzählt, die der andere noch nicht kannte. Zu Hause sitzt Lena im Flur und liest. {kind} schläft. „War ganz einfach“, sagt sie. Ihr nickt sehr langsam.' },
  { id: 'fotobuch', art: 'geste', icon: 'bild', stufe: 6, ab: 5, bis: 13, zeit: ['19:30', '22:30'], wo: 'hier', kind: 'schlaeft', titel: 'Ein Paket, und drauf steht dein Name', effekt: { paar: 24, ich: 10, ruhe: 8, zeit: 20 },
    texte: ['Ein Fotobuch. Auf fast allen Bildern bist du. Wie du schläfst mit Kind auf dem Bauch, wie du lachst mit Brei im Haar. {partner} hat all das gesehen. Die ganze Zeit.'] },
  { id: 'massage', gewicht: 2, art: 'geste', icon: 'paar', stufe: 6, ab: 1, bis: 13, zeit: ['19:45', '22:30'], wo: 'hier', kind: 'schlaeft', titel: 'Eine Nackenmassage. Einfach so', effekt: { ruhe: 24, schlaf: 6, ich: 8, paar: 18, zeit: 20 },
    texte: ['„Setz dich mal da hin.“ Zwei warme Hände auf deinen Schultern. {partner} findet den Knoten vom Elternabend, den Knoten vom Kindersitz und einen, der älter ist als das Kind. Du sagst etwas. Es ist kein Wort. Es ist „Hnnng“.', '{partner} stellt sich hinter dich, sagt nichts und drückt genau dort, wo seit Monaten die Wickeltasche hängt. Deine Schultern sinken um vier Zentimeter. Du bist jetzt kleiner und glücklicher.'],
    panne: { texte: ['Nackenmassage! Das Öl ist Sonnencreme, Lichtschutzfaktor 50, mit Sand. Nach drei Minuten schläft {partner} ein, im Stehen, die Stirn auf deiner Schulter. Auch das drückt an der richtigen Stelle.'], effekt: { ruhe: 11, paar: 14, zeit: 10 } } },
  { id: 'freiertag', selten: 0.25, art: 'auszeit', icon: 'stern', stufe: 7, ab: 6, bis: 13, zeit: ['10:00', '15:30'], minuten: 160, weg: true, wo: 'frei', kind: 'dabei', titel: 'Ein Gutschein ohne Kleingedrucktes', effekt: { ich: 16, ruhe: 10, paar: 12 },
    texte: ['Auf einer Karte, mit Wachsmaler: „Gutschein über EINEN FREIEN TAG. Gilt ab jetzt.“ Unterschrieben von {partner} und einem sehr langen Strich. „{kind} und ich besuchen Oma. Oma hat Kuchen. Du hast: nichts vor.“'], ja: 'Ich rahme das ein. Später. Erst frei', nein: 'Oma? Kuchen? Ich bin dabei', zurueck: 'Oma lässt grüßen, in Form von sechs Dosen. {kind} trägt Lippenstift. Keiner weiß, woher. Alle sagen: „War schön.“' },
];

// ---- Gut gemeint: der Anruf, wenn {partner} mit dem Kind unterwegs ist
// Drei Antworten: am Telefon helfen (probe: dein Skill), zutrauen (Skill von {partner}) oder heimkommen lassen
export const anruf = {
  titel: 'Das Telefon. {partner} ruft an', vertrauen: '„Ihr zwei schafft das. Ich weiß es“', heim: '„Kommt heim. Ihr fehlt mir eh schon“',
  weiter: 'Der Ausflug geht weiter.', effektHilfe: { paar: 5 }, effektVertrauen: { paar: 8, ruhe: 4 }, effektHeim: { paar: 6, naehe: 10 }, effektDaneben: { paar: 4, ruhe: -3 },
  daheim: ['{partner} trägt {kind}, {kind} trägt beide Mützen. „War kürzer als geplant.“ „War trotzdem toll!“, ruft es von oben. Du hattest 20 Minuten für dich. Und jemanden, der es versucht hat.', 'Sie sind wieder da. {partner} hebt entschuldigend die Hände, an jeder klebt etwas anderes. Der Plan war zu schön für die Wirklichkeit. Du nimmst beide in den Arm.'],
  gruende: [
    { ab: 1, bis: 6, hilf: ['„Nimm den Schal. Der Schal kann alles“', 'improvisation', 3], vertraut: ['partner:wickeln', 3], text: '„Kurze Frage. Ganz ruhig bleiben. Wie viele Windeln hattest du eingepackt? Null? Gut. Das deckt sich mit meiner Zählung.“', ja: 'Der Schal wird zur Windel, die Mütze zur Tasche. Passanten klatschen. Es geht weiter.', klappt: '{partner} hat im Drogeriemarkt eine Packung gekauft, auf der Parkbank gewickelt und dabei telefoniert. Dir wird warm ums Herz.' },
    { ab: 4, bis: 13, hilf: ['„Gib mir das Kind mal ans Telefon“', 'beruhigen', 4], vertraut: ['partner:einschlafen', 3], text: 'Man hört nichts außer Geschrei. Dann {partner}: „Der Hase! Hase ist im Auto! Auto ist im Parkhaus! Parkhaus ist ZU!“', ja: 'Du singst ins Telefon. Der Parkhauswächter singt mit. Dann schließt er auf. Der Hase winkt.', klappt: '{partner} hat aus einer Serviette einen Ersatzhasen gefaltet. Er heißt Serviette. {kind} liebt Serviette.' },
    { ab: 5, bis: 13, hilf: ['„Sag, der Automat muss jetzt schlafen“', 'ausreden', 4], vertraut: ['partner:aufmerksam', 3], text: '„Wir stehen seit vierzig Minuten vor einem Kaugummiautomaten. Es gibt kein Vor und kein Zurück. Leute bringen uns Wasser.“', ja: '„Der Automat hat Gute Nacht gesagt.“ Stille. Dann eine kleine Stimme: „Schlaf gut, Automat.“ Sie gehen weiter.', klappt: '{partner} hat sich danebengesetzt und gewartet. Einfach so. Nach drei Minuten sagt {kind}: „Komm, {partner}. Wir haben noch was vor.“' },
    { ab: 4, bis: 13, hilf: ['„Linke Jackentasche, innen“', 'spuernase', 4], vertraut: ['partner:sehen', 3], text: '„Alles super! Nur eine Kleinigkeit: Hast du zufällig den Autoschlüssel? Ich frage für uns.“', ja: 'Linke Jackentasche, innen. Neben einem Stein und einer halben Brezel. „Woher WUSSTEST du das?“', klappt: '{partner} hat den Schlüssel gefunden. Im Sand. Mit einem Sieb. {kind} durfte „Schatz!“ rufen.' },
    { ab: 5, bis: 13, hilf: ['„Kühlen, pusten, Eis. In dieser Reihenfolge“', 'medizin', 4], vertraut: ['partner:einschlafen', 4], text: '„Es ist NICHTS passiert. Aber falls dich jemand fragt: Das Knie war schon so. Und es möchte nur von dir gepustet werden.“', ja: 'Du pustest ins Telefon. Am anderen Ende wird es still. „Jetzt ist es besser.“ Ferndiagnose, Fernheilung.', klappt: '{partner} hat gepustet, geklebt und dem Knie einen Namen gegeben. Es heißt Günther und darf jetzt rutschen.' },
    { ab: 7, bis: 13, hilf: ['„Der Hund hat auch Feierabend“', 'verhandeln', 4], vertraut: ['partner:aufmerksam', 4], text: '„Wir haben jetzt vielleicht einen Hund. Ich erkläre das gleich. {kind} hat ihm schon ein Bett gemacht. In MEINER Jacke.“', ja: 'Der Hund gehört einer Dame namens Frau Petersen. Ihr dürft ihn mittwochs grüßen. Alle sind einverstanden, auch der Hund.', klappt: '{partner} findet das Herrchen, bekommt die Jacke zurück und ein Dankeschön. Mit Haaren.' },
    { ab: 3, bis: 9, hilf: ['„Ersatzhose: unterm Sitz, hinten links“', 'logistik', 3], vertraut: ['partner:wickeln', 4], text: '„Es war nur EINE Pfütze. Also, sie war tief. Wir sind jetzt beide drin gewesen. Ich, um es rauszuholen. Dachte ich.“', ja: 'Unterm Sitz liegt alles: Hose, Socken, sogar ein Handtuch. „Du bist unheimlich“, sagt {partner}. Es klingt sehr verliebt.', klappt: '{partner} trägt jetzt Socken auf den Händen und {kind} einen Pulli als Hose. Sie nennen es „Mode“ und gehen weiter.' },
  ],
};
// Der Anruf beim Essen zu zweit
export const abendanruf = {
  titel: 'Lena ruft an', hilf: ['Ganz ruhig erklären, wie das geht', 'beziehung', 3], heim: 'Nachtisch einpacken, heimfahren',
  ja: 'Du erklärst es in drei Sätzen. Im Hintergrund wird es ruhig. {partner} hat solange deinen Nachtisch bewacht und nur ein bisschen probiert.',
  nein: 'Ihr haltet noch fünf Minuten durch. Dann steht ihr gleichzeitig auf, lacht und lasst euch das Essen einpacken. Ihr esst es im Auto, vor der Haustür. Mit Kerze. Auf dem Armaturenbrett.',
  daheim: 'Ihr fahrt heim, Nachtisch auf dem Schoß. {kind} steht im Schlafanzug in der Tür: „Ich hab euch gefehlt.“ Zu dritt esst ihr das Tiramisu. Also: ihr zwei. Es schläft auf halbem Weg zum Löffel ein.',
  gruende: ['„Alles gut! Nur: Welcher von den neun Hasen ist DER Hase?“', '„Es sagt, es darf bei euch immer bis Mitternacht aufbleiben. Stimmt das?“', '„Wir haben alle Strophen gesungen. Es sagt, es gibt noch eine zwölfte.“', '„Es schläft nicht ein, weil ich falsch atme.“'],
  effekt: { paar: 18, ruhe: 4, geld: -20 },
};
// Wie oft {partner} gerade auf Ideen kommt, fürs Menü. Ab diesem Wert gilt der Satz
export const stimmung = [[0.17, 'Ihr seid gerade richtig gut. Rechne mit allem. Auch mit Lasagne.'], [0.1, 'Es läuft zwischen euch. Da liegt etwas in der Luft, und ausnahmsweise ist es keine Windel.'], [0.05, 'Ihr seid ein Team. Mit ein paar schönen Gesten würde {partner} öfter auf Ideen kommen.'], [0, 'Gerade redet ihr vor allem über Uhrzeiten. Ein Kuss wäre ein Anfang.']];
