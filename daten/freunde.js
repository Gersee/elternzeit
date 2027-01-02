// Freunde: Möglichkeiten für Menschen, die dich beim Vornamen nennen. Jede füllt "Freunde", jede hat einen Haken, und jeder Haken hängt an einer Fähigkeit.
// Die Logik steht in js/freunde.js.

// ---- Treffen an Orten in der Welt. Auch die Schneeaktionen in daten/besonders.js sind so aufgebaut.
// ort: Station | ab / bis: Kapitel | von / um: früheste und späteste Uhrzeit | minuten: Dauer, sperre: Minuten bis zum nächsten Mal
// kind: 'dabei' = nur mit Kind, 'ohne' = nur ohne, '' = egal | kitaZeit: true = nur an Kita-Tagen, abends: true = erst, wenn das Kind im Bett liegt
// text, wege: [Antwort, Skill, Wert, klappt, klappt nicht] | gut / schlecht: Wirkung, zusätzlich zur Dauer
export const treffen = [
  { id: 'zaun', icon: 'reden', ort: 'haustuer', ab: 1, bis: 13, von: '08:00', um: '20:00', name: 'Am Gartenzaun plaudern', haken: 'Nah, aber Herr Yilmaz hat Zeit', kind: '', sperre: 360, minuten: 12,
    text: 'Herr Yilmaz steht am Zaun und hat Zeit. Er hat IMMER Zeit. Er fragt, wie es dir geht, und meint es so. Nach fünf Minuten holt er Luft für die Geschichte mit der Regenrinne.', wege: [
      ['Herzlich bleiben, langsam rückwärtsgehen', 'charme', 3, 'Du nickst dich Zentimeter für Zentimeter zur Tür. Er winkt, du winkst, alle sind glücklich. In deiner Hand: Tomaten.', 'Du stehst mit der Klinke in der Hand da. Die Regenrinne ist von 1987. Ihr seid bei 1991.'],
      ['„Ich glaube, da weint jemand“', 'ausreden', 3, 'Es weint niemand. Herr Yilmaz zwinkert. Er hat selbst vier großgezogen.', '„Ich höre nichts“, sagt er. Ihr lauscht beide. Sehr lange. Dann: „Also, die Regenrinne.“'],
      ['Einfach zuhören', 'nerven', 4, 'Die Geschichte hat ein Ende! Und es ist gut! Du erzählst sie abends {partner} weiter.', 'Du nickst im Stehen ein. Er erzählt es jetzt der Hecke. Die Hecke nickt auch.'] ],
    gut: { freunde: 13, ruhe: 4 }, schlecht: { freunde: 9, ruhe: -5, zeit: 30 } },
  { id: 'bank', icon: 'bank', ort: 'spielplatz', ab: 4, bis: 13, von: '08:30', um: '18:30', name: 'Zu den anderen Eltern auf die Bank', haken: 'Mit Kind möglich, aber es wird verglichen', kind: 'dabei', sperre: 300, minuten: 30,
    text: 'Auf der Bank sitzen drei Erwachsene und trinken aus Bechern. Jemand rückt. Du sitzt. Dann fällt der Satz: „Leopold macht das ja schon seit einem halben Jahr.“', wege: [
      ['Lächeln und nachschenken', 'haltung', 4, '„Toll!“, sagst du und meinst den Kaffee. Die Frau neben dir flüstert: „Meiner isst Sand.“ Ihr seid jetzt befreundet.', '„Meins kann auch schon …“ Du hörst dich reden. Es ist gelogen. Alle wissen es. {kind} isst Sand.'],
      ['Mit einer Statistik kontern', 'halbwissen', 4, '„Die Forschung sagt: Spätzünder leben länger.“ Zustimmendes Nicken. Die Forschung bist du.', 'Leopolds Mutter IST die Forschung. Sie hat einen Lehrstuhl.'],
      ['Ein Auge aufs Kind, ein Ohr für die Bank', 'multitasking', 4, 'Du lachst an der richtigen Stelle und fängst dabei {kind} von der Rutsche. Ohne hinzusehen. Applaus mit Bechern.', 'Du nickst {kind} zu und rufst Jonas’ Mutter: „NICHT IN DEN MUND!“ Sie legt den Keks zurück.'] ],
    gut: { freunde: 17, luft: 30, ich: 3 }, schlecht: { freunde: 9, luft: 25, ruhe: -9 } },
  { id: 'kitatuer', icon: 'kita', ort: 'kita', ab: 5, bis: 12, von: '07:30', um: '17:00', name: 'Quatschen vor der Kita', haken: 'Liegt am Weg, aber es werden Listen herumgereicht', kind: '', kitaZeit: true, sperre: 300, minuten: 15,
    text: 'Vor der Kita steht das kleine Grüppchen, das nie weggeht. Es wird gelacht. Du stellst dich dazu, du lachst auch. Dann zieht jemand ein Klemmbrett hervor. Eine LISTE.', wege: [
      ['„Ich bringe Servietten mit!“', 'verhandeln', 4, 'Servietten! Der beste Posten von allen! Die Gruppe verbeugt sich vor einem Profi.', '„Die Servietten sind weg. Wir hätten noch: Hüpfburg.“ Du bist jetzt Hüpfburg.'],
      ['Auf einen Vogel zeigen', 'ablenken', 4, '„Ist das ein Eichelhäher?“ Alle sehen hoch. Das Klemmbrett wandert weiter. Du hast elf Minuten über Serien geredet.', 'Es ist eine Taube. Alle kennen Tauben. Du backst vier Bleche. Ohne Nüsse, ohne Ei, ohne Mehl.'],
      ['Einfach mal Nein sagen', 'haltung', 5, '„Nein, diesmal nicht.“ Stille. Dann sagt eine: „Das geht?“ Zwei weitere streichen sich durch. Du bist eine Bewegung.', '„Nein …türlich gern.“ Es ist einfach so aus dir herausgekommen.'] ],
    gut: { freunde: 15, ich: 4 }, schlecht: { freunde: 11, ruhe: -7, geld: -9, zeit: 20 } },
  { id: 'kinderwagen', icon: 'ente', ort: 'teich', ab: 1, bis: 5, von: '09:00', um: '18:00', name: 'Mit Jule um den Teich schieben', haken: 'Tut doppelt gut, kostet aber Beine', kind: 'dabei', sperre: 400, minuten: 45,
    text: 'Jule hat auch so eins. Ihr schiebt nebeneinander, Runde um Runde, und redet in halben Sätzen. Dann weint eins. Dann weinen beide. Aus Solidarität.', wege: [
      ['Weiterlaufen, schneller wippen', 'beruhigen', 3, 'Runde vier. Beide schlafen. Ihr auch fast. Jule sagt: „Morgen wieder?“ Es ist der schönste Satz des Tages.', 'Ihr wippt im Takt. Dem falschen. Jetzt weint auch Jule. Ihr lacht, aber erst später.'],
      ['Wickeln im Team, auf der Bank', 'wickeln', 3, 'Vier Hände, zwei Kinder, eine Parkbank, 58 Sekunden. Ein Jogger bleibt stehen und salutiert.', 'Ihr habt die Kinder danach richtig zugeordnet. Die Hosen nicht.'],
      ['Jule dein Leid klagen', 'entspanntheit', 2, '„Ich auch“, sagt Jule. Zwei Wörter. Besser als jeder Ratgeber.', 'Du klagst, Jule klagt, die Ente geht. Ihr fühlt euch verstanden und völlig erschöpft.'] ],
    gut: { freunde: 24, luft: 25, ruhe: 6, schlaf: -6 }, schlecht: { freunde: 15, luft: 18, ruhe: -5, schlaf: -9 } },
  { id: 'spieleabend', icon: 'laptop', ort: 'schreibtisch', ab: 1, bis: 13, von: '19:30', um: '22:00', name: 'Spieleabend mit allen, online', haken: 'Viele Freunde auf einmal, aber der Schlaf zahlt', kind: '', abends: true, sperre: 1440, minuten: 50,
    text: 'Sechs Kacheln, sechs müde Gesichter, ein Spiel. Es ist wie früher, nur mit Babyfon. Nach fünfzig Minuten sagt jemand die gefährlichsten drei Worte der Welt: „Eine Runde noch?“', wege: [
      ['„Ich bin raus. Ich liebe euch“', 'haltung', 4, 'Du klappst den Rechner zu, gewonnen hast du sowieso. Im Bett grinst du noch eine Weile an die Decke.', '„Eine Runde.“ Es werden vier. Fünfzig Minuten später verteidigst du eine Burg gegen Kim. Es ist dir SEHR wichtig.'],
      ['Die schnelle Runde mit Kurzregeln', 'verhandeln', 4, 'Zehn Minuten, neue Regeln, alle brüllen vor Lachen. Auf stumm. Das Babyfon ist stolz auf euch.', 'Die Kurzregeln müssen erst besprochen werden. Das dauert länger als das Spiel.'] ],
    gut: { freunde: 30, ich: 10, schlaf: -5 }, schlecht: { freunde: 26, ich: 5, schlaf: -16, zeit: 50 } },
];

// ---- Telefonieren, am Sofa. Danach liegt das Handy in deiner Hand, und das ist das Problem.
// sog: erhöht die Chance, hängen zu bleiben | gewinn: wirkt beim ganzen Gespräch, mit Kind dabei je nach Glück nur halb
export const kontakte = [
  { id: 'nachricht', name: 'Eine Sprachnachricht an Kim', minuten: 8, sog: 0.12, gewinn: { freunde: 7 }, zusatz: 'Kurz, aber du siehst danach ALLE Benachrichtigungen', texte: ['Sie sollte zwei Minuten lang werden. Es sind elf. Man hört dich darin dreimal „Nein, nicht die Katze!“ rufen. Ihr habt keine Katze.', 'Kim antwortet sofort. Auch elf Minuten. Ihr nennt es euren Podcast.'] },
  { id: 'jonas', name: 'Jonas, den ohne Kinder', minuten: 20, sog: 0, gewinn: { freunde: 15, ich: 5 }, zusatz: 'Erzählt von Konzerten. Nach 21 Uhr. Draußen', texte: ['„Und, was machst du so?“ Du überlegst. „Ich habe heute einen Dübel aus einer Nase geholt.“ Jonas sagt, dein Leben sei aufregender als seins.', 'Ihr redet über Musik. Nicht über den Bagger. Über MUSIK. Du summst noch beim Auflegen.'] },
  { id: 'marie', name: 'Marie, die dich seit der Schule kennt', minuten: 40, sog: -0.1, gewinn: { freunde: 25, ruhe: 8 }, zusatz: 'Dauert, tut aber richtig gut. Danach reicht es auch mit Handy', texte: ['Nach einer halben Minute lacht ihr, nach zehn weinst du kurz, nach zwanzig lacht ihr über das Weinen. Dann ist alles wieder an seinem Platz.', '„Weißt du noch, das Zelt?“ Mehr sagt Marie nicht. Mehr muss sie auch nicht sagen.'] },
];
export const telefon = { titel: 'Wen rufst du an?', text: 'Dein Telefon kann auch telefonieren. Das vergisst man leicht.', sperre: 180, von: '08:00', bis: '22:00',
  // Mit Kind im Raum: [Chance, dass es dazwischenfunkt, so viel nimmt jedes Level "Ablenken" weg]
  stoer: [0.65, 0.05], gestoert: ['Mitten im Satz steht {kind} da und hält dir einen Schuh ans Ohr. „Ist für dich.“ Ihr verschiebt den Rest.', '„WER IST DA? ICH BIN AUCH DA!“ Das Gespräch gehört jetzt {kind}. Es geht um Bagger. Man hört geduldiges Atmen.'],
};
// Hängen bleiben: Chance = basis + sog - (Level Entspanntheit - 1) * proLevel. Dauer in Minuten, jedes Level verkürzt sie
export const verdaddeln = { skill: 'entspanntheit', basis: 0.5, proLevel: 0.05, min: 0.05, max: 0.7, dauer: [45, 100], kuerzer: 0.05, effekt: { ruhe: -7, schlaf: -4 }, kind: { naehe: -18, luft: -8 },
  titel: 'Nur ganz kurz gucken', hinweis: 'Zählt nicht als Me-Time',
  texte: ['Du wolltest das Handy weglegen. Dann war da ein Waschbär, der Trauben wäscht. Dann ein Mann, der Teppiche reinigt. Es sind %n Minuten vergangen. Der Teppich ist jetzt sehr sauber.', 'Eine Familie in Beige backt Brot. Alle lächeln. Keiner hat Joghurt im Haar. Nach %n Minuten fühlst du dich nicht erholt, sondern schlecht eingerichtet.', 'Ein Kommentar war falsch. Du hast ihn richtiggestellt. Dann die Antwort darauf. %n Minuten später kennst du 43 Fremde, und alle sind sauer.', 'Du weißt jetzt, was deine Mitschülerin von 2004 gestern gegessen hat. Es hat %n Minuten gedauert. Es war Salat.'],
  geschafft: ['Die Benachrichtigungen leuchten. Du legst das Handy mit dem Gesicht nach unten hin. Es summt beleidigt.', 'Dein Daumen zuckt. Du bist stärker als dein Daumen.', 'Handy weg. Einfach so. Irgendwo weint ein Algorithmus.'] };

// ---- Besuch einladen. Kommt ein bis zwei Stunden später, wenn er kommt. Du musst dann zu Hause sein.
// absage: Grundchance | kinder: wie gern eigene Kinder mitkommen (0 = nie) | gewinn: bei entspanntem Besuch
export const gaeste = [
  { id: 'nachbarin', name: 'Frau Petersen von oben', zusatz: 'Sagt nie ab. Geht aber auch nicht von allein', ab: 1, absage: 0, kinder: 0, bleibt: 3, minuten: 45, gewinn: { freunde: 16, ruhe: 4 } },
  { id: 'kim', name: 'Kim und Jonas', zusatz: 'Ohne Kinder. Mit Meinung zu Kindern', ab: 1, absage: 0.22, kinder: 0, bleibt: 1, minuten: 75, gewinn: { freunde: 30, ich: 8 } },
  { id: 'familie', name: 'Die Familie aus der Krabbelgruppe', zusatz: 'Viel Trubel für {kind}. Und fürs Wohnzimmer', ab: 3, absage: 0.32, kinder: 1, bleibt: 1, minuten: 80, gewinn: { freunde: 27, ruhe: 2 } },
];
export const besuch = { titel: 'Wen lädst du ein?', text: 'Eine Wohnung voller Menschen, die freiwillig kommen. Ein kühner Plan.', von: '08:00', bis: '17:00', vorlauf: [55, 115], warten: 30, // warten: so lange stehen sie vor der Tür, wenn du nicht da bist
  // Absage wird pro Level Charme seltener. Der Rest wird nach Gewicht ausgelost: Charme und Entspanntheit machen entspannte Besuche wahrscheinlicher
  absageProCharme: 0.02, gewicht: { entspannt: 2.5, proLevel: 0.3, kinder: 6, bleibt: 1.5, kritik: 1.4 },
  abgesagt: ['„Wir haben jetzt auch Magen-Darm.“ Auch? AUCH? Du siehst {kind} an. {kind} sieht dich an. Immerhin ist aufgeräumt.', '„Sorry!!! Ganz vergessen!!! Nächste Woche???“ Ihr wisst beide, was nächste Woche heißt. Aber du hast jetzt Kuchen. Einen GANZEN Kuchen.', 'Die Absage kommt, während du den letzten Krümel wegsaugst. Du setzt dich auf das leere Sofa in die saubere Wohnung. Eigentlich gar nicht so schlecht.'],
  effektAbgesagt: { freunde: 3, ruhe: 5 },
  verpasst: 'Vor der Tür stand Besuch. Jetzt klebt da ein Zettel: „Waren hier. Du nicht. Kuchen hängt an der Klinke.“', effektVerpasst: { freunde: -8 },
  entspannt: ['Jemand bringt Kuchen mit, jemand anderes räumt die Spülmaschine ein. Ungefragt. {kind} zeigt allen denselben Stein. Alle finden ihn toll. So einfach kann das sein.', 'Ihr sitzt da, die Füße auf dem Tisch, und niemand sagt etwas über die Wäsche. Beim Gehen: „War schön bei euch.“ Du glaubst es sogar.', 'Erst Geschichten von früher, dann Geschichten von heute, dann eine Umarmung an der Tür, die ein bisschen länger dauert. Genau so war es gemeint.'],
};
// Besuch mit Haken. unordnung: so viel bleibt liegen [klappt, klappt nicht], jedes Level Logistik nimmt etwas weg
export const haken = {
  kinder: { titel: 'Sie haben Mia und Emil mitgebracht', unordnung: [40, 85], proLogistik: 3,
    text: '„Die spielen ganz ruhig“, sagen die Eltern und setzen sich. Hinter ihnen kippt jemand eine Kiste Bausteine aus. Dann noch eine. Dann wird es still. Es ist die falsche Stille.', wege: [
      ['Eine Spielzeugkiste nach der anderen, als Regel', 'verhandeln', 4, '„Erst einräumen, dann die nächste.“ Mia will wissen, was sonst passiert. Du sagst nichts. Es wirkt. Meistens.', '„Warum?“, fragt Mia. Während du überlegst, ist die vierte Kiste leer. Emil sitzt darin.'],
      ['Alle in die Küche: Wir backen', 'kochen', 4, 'Mehl an der Lampe, aber NUR in der Küche. Die Großen trinken Kaffee, die Kleinen essen Teig. Alle sind satt.', 'Der Teig ist jetzt in der Küche, im Flur und in der Fernbedienung.'],
      ['Tür zu. Erwachsene reden', 'nerven', 5, 'Es rumpelt. Ihr redet lauter. Es rumpelt lauter. Ihr lacht. Ein richtiges Gespräch, mit Anfang und Ende!', 'Nach zwanzig Minuten geht die Tür auf. Jemand fragt: „Darf Creme ans Fenster?“ Sie war schon am Fenster.'] ],
    gut: { luft: 45, kxp: { mut: 1 } }, schlecht: { luft: 40, ruhe: -8 } },
  bleibt: { titel: 'Sie gehen nicht',
    text: 'Es war sehr nett. Es ist immer noch sehr nett. Du hast zweimal „So!“ gesagt und dir auf die Schenkel geklopft. Dein Besuch klopft freundlich zurück und nimmt noch ein Stück Kuchen.', wege: [
      ['Herzlich zur Tür begleiten', 'charme', 4, 'Du holst die Jacken „schon mal zum Wärmen“. Drei Minuten später winkt ihr euch zu, und alle denken, es war ihre Idee.', 'Ihr steht im Flur. In Jacken. Das Gespräch fängt dort erst richtig an.'],
      ['„{kind} muss jetzt ins Bett“', 'ausreden', 4, 'Es ist viel zu früh. Niemand fragt nach. Der Satz ist ein Generalschlüssel.', '„Ich bin GAR NICHT müde!“, ruft {kind} und bringt dem Besuch ein Buch. Und noch eins.'],
      ['Gähnen, bis es ansteckt', 'sekundenschlaf', 3, 'Du gähnst. Alle gähnen. Es ist wie eine Welle im Stadion, nur mit Jacken am Ende.', 'Du gähnst so gut, dass du einschläfst. Beim Aufwachen liegt eine Decke auf dir. Der Besuch ist noch da.'] ],
    gut: { ruhe: 2 }, schlecht: { zeit: 60, ruhe: -8, schlaf: -4 } },
  kritik: { titel: 'Nur ein gut gemeinter Hinweis',
    text: '„Ich sag ja nichts“, sagt dein Besuch, und dann sagt er es. Es geht um Schlaf, um Zucker und darum, wie man es „früher“ oder „in Schweden“ macht.', wege: [
      ['Freundlich nicken, nichts davon tun', 'haltung', 4, '„Spannend!“, sagst du. Ein Wort wie ein Regenschirm. Danach wird es noch richtig lustig.', 'Dein linkes Auge zuckt. Alle sehen es. Es wird über dein linkes Auge gesprochen.'],
      ['„Die Schweden machen das längst nicht mehr“', 'halbwissen', 4, 'Anerkennende Stille. Du hast keine Ahnung von Schweden. Aber Schweden hätte dir zugestimmt.', 'Dein Besuch war vier Jahre in Schweden. Es gibt Fotos.'],
      ['{kind} vorführen lassen, wie gut es läuft', 'kind:mut', 4, '{kind} sagt „bitte“. Und „danke“. Und räumt einen Teller weg. Ihr seht euch an und lasst euch nichts anmerken.', '{kind} leckt die Terrassentür ab. Langsam. Mit Blickkontakt.'] ],
    gut: { ruhe: 5, ich: 4 }, schlecht: { ruhe: -13 } },
};
// ---- Aufräumen. allein = Minuten, wenn du alles selbst machst, minus so viel pro Level Logistik. Solange Spielzeug herumliegt, kostet die Wohnung Ruhe (proStunde bei 100 %)
export const unordnung = { allein: [38, 2.5], proStunde: 6, sichtbarAb: 8, rest: 30, mehr: 12, titel: 'Wo fängt man da an?', fertig: 'Man sieht wieder Boden. Er ist aus Holz! Das hattest du anders in Erinnerung.', fertigRuhe: 8,
  text: 'Bausteine, Kekse, ein fremder Socken. Auf dem Sofa liegt eine Gurke. Ihr hattet gar keine Gurke.',
  szenen: {
    // ende 'kiste': aufgeräumt im Minispiel, die Punkte dafür stehen in punkte
    start: { optionen: [
      { text: 'Ab in die Kiste! Auf Zeit', spiel: { art: 'kiste' }, skill: 'logistik', punkte: [2, 1], dann: 'sortiert', sonst: 'voll' },
      { text: 'Alles selbst, in aller Ruhe', effekt: { zeit: 38, ruhe: -3 }, dann: 'fertig' },
      { text: 'Zuerst das Wichtigste: den fremden Schnuller finden', spiel: { art: 'suchen', ziel: 'schnuller' }, skill: 'spuernase', dann: 'gefunden', sonst: 'rest' },
      { text: '„Wer zuerst zehn Teile hat!“', probe: ['verhandeln', 4], dann: 'wette', sonst: 'mehr' },
      { text: 'Alles in EINE große Kiste', probe: ['improvisation', 4], dann: 'kiste', sonst: 'rest' } ] },
    sortiert: { text: 'Spielzeug links, Wäsche rechts, Banane unten. Fast alles liegt da, wo es hingehört. Die Banane war das Schwierigste.', effekt: { zeit: 14, kxp: { selbst: 1 } }, ende: 'kiste' },
    voll: { text: 'Die Zeit ist um, die Kiste voll, der Boden auch. Immerhin gibt es jetzt einen Weg. Er führt am Keks vorbei.', effekt: { zeit: 16, ruhe: -2 }, ende: 'halb' },
    fertig: { text: 'Teil für Teil, Kiste für Kiste. Du findest dabei elf Haargummis und einen Gedanken, den du im Mai verloren hattest.', ende: 'gut' },
    gefunden: { text: 'Gefunden! Und beim Suchen ist irgendwie alles andere in die Kisten gewandert. Die Eltern rufen an und weinen vor Glück.', effekt: { zeit: 15, freunde: 4 }, ende: 'gut' },
    wette: { text: 'Zwölf Minuten, zwei Rennende, ein sauberer Teppich. {kind} gewinnt. {kind} gewinnt IMMER. Du hast da eine Strategie.', effekt: { zeit: 12, naehe: 12, kxp: { selbst: 1 } }, ende: 'gut' },
    kiste: { text: 'Deckel drauf, hinsetzen, hält. Was in der Kiste passiert, bleibt in der Kiste.', effekt: { zeit: 6 }, ende: 'gut' },
    rest: { text: 'Das Gröbste ist weg. Das Feine klebt. Du erklärst die Ecke hinter dem Sofa zum Museum.', effekt: { zeit: 18, ruhe: -3 }, ende: 'egal' },
    mehr: { text: 'Zehn Teile! Aber {kind} holt sie AUS den Kisten. So war die Regel nicht gemeint. So war sie aber formuliert.', effekt: { zeit: 12, luft: 10, ruhe: -4 }, ende: 'schlecht' } } };
