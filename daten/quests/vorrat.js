// Zufallsquests. Jeden Tag kommt höchstens eine davon, jede nur einmal pro Spiel.
// Mit ausloeser: 'date' = Abendessen zu zweit (planst du bei {partner}), in dieser Reihenfolge.
export default [
  { id: 'paketstation', titel: 'Die Paketstation bist du', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 10, um: '11:00', ohneKind: true, szenen: {
    start: { text: 'Der Paketbote strahlt: „Sie sind ja IMMER da!“ In deinem Flur liegen 14 Pakete. Keines ist für dich. {kind} hat eines adoptiert.', optionen: [
      { text: 'Lagergebühr in Kuchen erheben', probe: ['verhandeln', 3], dann: 'kuchen', sonst: 'lager' },
      { text: 'Aus den Kartons eine Burg bauen', probe: ['basteln', 3], dann: 'burg', sonst: 'lager' } ] },
    kuchen: { text: 'Es klingelt dreimal, und schon stehen drei Kuchen und eine Flasche Wein auf der Kommode. Du bist jetzt ein Knotenpunkt.', effekt: { essen: 3, ich: 10, geld: 10 }, ende: 'gut' },
    burg: { text: 'Zwei Türme, ein Burggraben. Der Nachbar bekommt seinen Toaster erst nach Nennung der Parole.', effekt: { naehe: 45, ruhe: 8, zeit: 25, xp: { basteln: 2 } }, ende: 'gut' },
    lager: { text: 'Der Flur ist zu. Ihr verlasst die Wohnung ab jetzt seitlich.', effekt: { ruhe: -6 }, ende: 'egal' } } },

  { id: 'bagger', titel: 'Der Bagger', ausloeser: 'tuer', vorrat: true, ab: 5, bis: 10, um: '08:00', szenen: {
    start: { text: 'Ein Bagger. Ein echter. {kind} bleibt stehen und wird hier wohnen. Du hast Termine. Der Bagger hat alle Zeit der Welt.', optionen: [
      { text: 'Mitstehen. Es IST ein schöner Bagger.', dann: 'stehen' },
      { text: '„Der Bagger muss jetzt Mittagsschlaf machen“', probe: ['ausreden', 4], dann: 'schlaf', sonst: 'drama' },
      { text: 'Den Baggerfahrer um Hilfe bitten', probe: ['charme', 3], dann: 'fahrer', sonst: 'drama' } ] },
    stehen: { text: 'Fünfzig Minuten. Du kennst nun den Unterschied zwischen Tieflöffel und Grabenräumlöffel. Du hast eine Meinung dazu.', effekt: { luft: 40, naehe: 35, ruhe: 8, zeit: 50 }, ende: 'gut' },
    schlaf: { text: 'Der Fahrer hat mitgehört, schaltet den Motor aus und schnarcht. Es gibt gute Menschen.', effekt: { ruhe: 14 }, ende: 'gut' },
    fahrer: { text: 'Einmal hupen dürfen. EINMAL HUPEN. {kind} hat sein Leben jetzt in „davor“ und „danach“ eingeteilt.', effekt: { naehe: 60, luft: 20, ich: 6 }, ende: 'gut' },
    drama: { text: 'Du trägst ein waagerechtes Kind durch die Fußgängerzone. Es ruft „BAGGER!“, wie andere „FREIHEIT!“ rufen.', effekt: { ruhe: -12, xp: { nerven: 2 } }, ende: 'schlecht' } } },

  { id: 'steine', titel: 'Die Steinsammlung', ausloeser: 'aktion:spielplatz', vorrat: true, ab: 6, bis: 12, um: '08:00', szenen: {
    start: { text: 'Deine Jackentasche wiegt vier Kilo. {kind} hat jeden Stein benannt. Du darfst keinen verlieren. „Wo ist Klaus?“', optionen: [
      { text: 'Einen anderen Stein als Klaus ausgeben', probe: ['ausreden', 4], dann: 'klaus', sonst: 'nichtklaus' },
      { text: 'Klaus suchen gehen', probe: ['nerven', 3], dann: 'gefunden', sonst: 'nichtklaus' } ] },
    klaus: { text: '„Klaus! Du bist aber gewachsen.“ Du atmest aus.', effekt: { ruhe: 10, naehe: 15 }, ende: 'gut' },
    gefunden: { text: 'Zwischen elftausend Kieseln liegt er: grau, rund, unverwechselbar. Du hättest ihn überall erkannt. Das macht dir Sorgen.', effekt: { naehe: 30, luft: 20, zeit: 25 }, ende: 'gut' },
    nichtklaus: { text: '„Das ist nicht Klaus. Das ist Bernd.“ Wie konntest du nur. Später findet {partner} Klaus. In der Waschmaschine. Die Waschmaschine ist hin.', effekt: { ruhe: -10, geld: -25 }, ende: 'schlecht' } } },

  { id: 'bobbycar', titel: 'Falschparker', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 9, um: '16:00', szenen: {
    start: { text: 'Am Bobbycar vor dem Haus klemmt ein Knöllchen. „Parken ohne Parkscheibe.“ Der Herr vom Ordnungsamt steht noch da und meint es ernst.', optionen: [
      { text: 'Einspruch, mündlich und mit Aktenzeichen', probe: ['buerokratie', 4], dann: 'einspruch', sonst: 'zahlen' },
      { text: '{kind} soll das regeln', probe: ['charme', 4], dann: 'kind', sonst: 'zahlen' } ] },
    einspruch: { text: 'Ein Bobbycar ist nach §24 kein Fahrzeug, sondern ein „besonderes Fortbewegungsmittel“. Er zieht den Hut. Den Hut behält {kind}.', effekt: { ich: 14, ruhe: 8, xp: { buerokratie: 2 } }, ende: 'gut' },
    kind: { text: '„Tatütata, du bist verhaftet“, sagt {kind}. Er lässt sich abführen. Er brauchte wohl auch mal eine Pause.', effekt: { ruhe: 12, naehe: 20 }, ende: 'gut' },
    zahlen: { text: '15 Euro. {kind} klebt das Knöllchen stolz ins Freundebuch.', effekt: { geld: -15, ruhe: -5 }, ende: 'schlecht' } } },

  { id: 'laterne', titel: 'Ich geh mit meiner Laterne', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 11, um: '16:30', szenen: {
    start: { text: 'Laternenumzug. Drei Wochen lang gebastelt, jetzt regnet es quer. Der Igel aus Transparentpapier löst sich auf. {kind} schaut zu.', optionen: [
      { text: 'Tupperdose, Taschenlampe, Edding: Igel 2.0', probe: ['basteln', 4], dann: 'igel', sonst: 'nass' },
      { text: 'Lauter singen als der Regen', probe: ['beruhigen', 5], dann: 'singen', sonst: 'nass' } ] },
    igel: { text: 'Wasserdicht, spülmaschinenfest, 4000 Lumen. Der halbe Umzug läuft hinter euch her.', effekt: { naehe: 40, luft: 30, ich: 8, zeit: 30 }, ende: 'gut' },
    singen: { text: '„Rabimmel, rabammel, rabumm!“ Dreißig nasse Erwachsene singen mit. Einer hat Punsch. Gut, dass du hier wohnst.', effekt: { ruhe: 18, naehe: 30, luft: 30, zeit: 30 }, ende: 'gut' },
    nass: { text: 'Ihr tragt einen Stock mit Drahtgestell nach Hause. „Der Igel ist im Winterschlaf“, sagt {kind}. Es tröstet dich. So rum also.', effekt: { naehe: 25, ruhe: -4, zeit: 20 }, ende: 'egal' } } },

  { id: 'pfuetze', titel: 'Nur eine Pfütze', ausloeser: 'tuer', vorrat: true, ab: 7, bis: 12, um: '08:00', szenen: {
    start: { text: 'Frisch angezogen, zum dritten Mal heute. Vor euch: die Pfütze. {kind} sieht sie an. Du siehst {kind} an. Die Zeit wird langsamer.', optionen: [
      { text: 'Hechtsprung', spiel: { art: 'zeitpunkt', schritte: ['Anlauf', 'Absprung', 'Fangen'] }, skill: 'nerven', dann: 'gefangen', sonst: 'platsch' },
      { text: 'Zuerst selbst reinspringen', dann: 'zuerst' } ] },
    gefangen: { text: 'Mitten im Flug gefangen. Trocken! {kind} schaut dich an und spuckt dir fröhlich Apfelschorle aufs Hemd.', effekt: { ruhe: 4, xp: { nerven: 2 } }, ende: 'gut' },
    platsch: { text: 'Du liegst drin. {kind} steht trocken daneben: „{w:Mama|Papa}, da ist es doch nass.“', effekt: { ruhe: -8, naehe: 20 }, ende: 'schlecht' },
    zuerst: { text: 'Mit beiden Füßen. Bis zu den Knien. {kind} hat dich noch nie so respektiert. Und du hast vergessen, wie gut das ist.', effekt: { ich: 20, naehe: 40, luft: 20, zeit: 15 }, ende: 'gut' } } },

  { id: 'muellmann', titel: 'Berufswunsch', satz: '„Ich heirate die Müllabfuhr.“ Die ganze.', icon: 'herz', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '16:00', unmoeglich: true, szenen: {
    start: { text: '{kind} will die Müllabfuhr heiraten. Nicht jemanden von dort. Die ganze Müllabfuhr. Gleich kommt sie. Es braucht einen Ring.', optionen: [
      { text: 'Die Hochzeit würdevoll ausrichten', probe: ['charme', 4], absurd: true, dann: 'hochzeit', sonst: 'verschoben' },
      { text: 'Ehevertrag aufsetzen', probe: ['buerokratie', 5], absurd: true, dann: 'vertrag', sonst: 'verschoben' },
      { text: 'Fragen, was genau so schön an ihnen ist', probe: ['beruhigen', 3], dann: 'schoen', sonst: 'verschoben' } ] },
    hochzeit: { text: 'Drei Männer in Orange nehmen die Mützen ab. Der Ring ist ein Kronkorken. Die gelbe Tonne weint. Alle weinen.', effekt: { naehe: 40, ruhe: 14, ich: 8, zeit: 20 }, ende: 'gut' },
    vertrag: { text: 'Gütertrennung: Papier, Glas, Restmüll. Rechtlich einwandfrei.', effekt: { ich: 14, xp: { buerokratie: 2 } }, ende: 'gut' },
    schoen: { text: '„Die kommen immer wieder“, sagt {kind}. Mehr ist es nicht. Mehr braucht es auch nicht. Ihr steht am Fenster und winkt, und der Fahrer blinkt zurück, zweimal, wie jeden Dienstag.', effekt: { naehe: 60, ruhe: 14, ich: 6 }, ende: 'gut' },
    verschoben: { text: 'Feiertagsbedingt kommt die Braut erst am Samstag. {kind} wartet im Kommunionskleid auf dem Bordstein.', effekt: { ruhe: -6, luft: 20 }, ende: 'egal' } } },

  { id: 'date_fieber', titel: 'Abendessen zu zweit', ausloeser: 'date', ohneKind: true, szenen: {
    start: { text: 'Kerzen. Echte Teller. {partner} trägt ein Hemd ohne Flecken. Die Gabel berührt gerade die Lippen, da knackt das Babyfon: „{w:Mama|Papa}? Mir ist sooo warm.“ 39,2.', optionen: [
      { text: 'Beide ans Kinderbett, Kerzen mitnehmen', dann: 'zusammen' },
      { text: 'Schnick, Schnack, Schnuck', probe: ['verhandeln', 4], dann: 'gewonnen', sonst: 'verloren' } ] },
    zusammen: { text: 'Ihr esst kalte Lasagne auf dem Kinderzimmerboden, flüsternd, ein Waschlappen dient als Serviette. Seltsamerweise ist es romantisch.', effekt: { paar: 28, schlaf: -8, naehe: 40, zeit: 45, xp: { medizin: 2 } }, ende: 'gut' },
    gewonnen: { text: 'Papier schlägt Stein. {partner} geht. Du isst allein beide Portionen und fühlst dich dabei zu 40 Prozent schlecht.', effekt: { paar: 4, ich: 12, zeit: 30 }, ende: 'egal' },
    verloren: { text: 'Du singst, kühlst Waden und kommst nach einer Stunde zurück. {partner} schläft neben der Lasagne. Eine Kerze brennt noch.', effekt: { paar: 6, schlaf: -10, naehe: 50, zeit: 60, xp: { medizin: 3 } }, ende: 'schlecht' } } },

  { id: 'date_babysitter', titel: 'Abendessen zu zweit, Versuch 2', ausloeser: 'date', ohneKind: true, szenen: {
    start: { text: 'Diesmal mit Profi: Babysitterin Finja, 16, Erste-Hilfe-Kurs. Zwei Minuten vor der Zeit schreibt sie: „hey sry kann doch nicht bin verliebt“.', optionen: [
      { text: 'Tante Renate anrufen', probe: ['charme', 5], dann: 'renate', sonst: 'couch' },
      { text: 'Dann eben Picknick auf dem Balkon', probe: ['improvisation', 5], dann: 'balkon', sonst: 'couch' } ] },
    renate: { text: 'Renate ist in vier Minuten da. Sie hatte im Auto gewartet. Seit Kapitel 1. Ihr geht aus! Nach einer Stunde wollt ihr beide heim, schlafen. Perfekt.', effekt: { paar: 38, ich: 14, geld: -30, zeit: 75 }, ende: 'gut' },
    balkon: { text: 'Wolldecke, Käsewürfel, Sternenhimmel. {partner} lehnt sich an. „Weißt du noch, wie wir früher ausgegangen sind?“ „Nein.“ „Ich auch nicht.“', effekt: { paar: 34, ruhe: 14, zeit: 60 }, ende: 'gut' },
    couch: { text: 'Ihr startet einen Film. Das Intro ist sehr gut. Mehr hat keiner von euch gesehen.', effekt: { paar: 10, schlaf: 12, zeit: 60 }, ende: 'egal' } } },

  { id: 'date_erfolg', titel: 'Abendessen zu zweit, Versuch 3', ausloeser: 'date', ohneKind: true, szenen: {
    start: { text: 'Das Kind schläft. Das Telefon schweigt. Das Essen ist heiß. Ihr wartet beide auf die Katastrophe. Sie kommt nicht. Das macht euch nervös.', optionen: [
      { text: 'Genießen', dann: 'geniessen' }, { text: 'Vorsichtshalber nach dem Kind sehen', dann: 'sehen' } ] },
    geniessen: { text: 'Drei Gänge, zwei Gespräche, ein Kuss. So hat das alles mal angefangen. Ihr beschließt, diesmal besser aufzupassen.', effekt: { paar: 50, ruhe: 20, ich: 15, zeit: 75 }, ende: 'gut' },
    sehen: { text: 'Ihr steht zu zweit im Türrahmen und seht ihm beim Schlafen zu. Vierzig Minuten. Die Lasagne kann warten.', effekt: { paar: 42, ruhe: 24, zeit: 60 }, ende: 'gut' } } },
];
