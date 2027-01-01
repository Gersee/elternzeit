// Kapitel 1 bis 4: das erste Jahr
export default [
  { id: 'keine_anleitung', titel: 'Keine Anleitung', ausloeser: 'zeit', szenen: {
    start: { text: 'Sechs Uhr morgens. Ihr habt drei Stunden geschlafen, verteilt auf neun Etappen. {kind} schaut dich an, als müsstest du jetzt etwas tun.', optionen: [
      { text: 'In der Kliniktasche nach der Bedienungsanleitung suchen', dann: 'suche' },
      { text: '{partner} fragend ansehen', dann: 'partner' } ] },
    suche: { text: 'Du findest: ein Netzhöschen, elf Broschüren, einen Schnuller in Form eines Schnurrbarts. Keine Anleitung.', optionen: [{ text: 'Dann eben Freestyle', dann: 'los' }] },
    partner: { text: '{partner} sieht fragend zurück. Ihr nickt euch zu wie zwei Leute, die beide gehofft haben, der andere hätte einen Pilotenschein.', effekt: { paar: 6 }, optionen: [{ text: 'Wird schon', dann: 'los' }] },
    los: { text: 'Die Symbole links zeigen, was {kind} braucht. Der Pfeil am Rand zeigt, wohin. Oben stehen deine eigenen Bedürfnisse. Die sind eher so ein Vorschlag.', ende: 'gut' } } },

  { id: 'feuchttuecher', titel: 'Das letzte Tuch', ausloeser: 'aktion:wickeln', szenen: {
    start: { text: 'Mitten im Einsatz greifst du in die Packung. Du greifst ins Leere. Das letzte Feuchttuch war das vorletzte.', effekt: { tuecher: -9 }, optionen: [
      { text: 'Aus Waschlappen, Olivenöl und Würde etwas bauen', probe: ['improvisation', 2], dann: 'gebaut', sonst: 'salat' },
      { text: '{partner} rufen', dann: 'rufen' },
      { text: 'Kind einwickeln wie einen Burrito und selbst los', dann: 'markt' } ] },
    gebaut: { text: 'Es funktioniert. {kind} riecht jetzt nach Toskana. Du überlegst kurz, ein Start-up zu gründen.', effekt: { tuecher: 3, windel: 15 }, ende: 'gut' },
    salat: { text: 'Zu viel Öl. {kind} ist nun rutschiger als ein Stück Seife. Beide tragt ihr Flecken davon, die bleiben.', effekt: { ruhe: -8 }, optionen: [{ text: 'Na gut, zum Supermarkt', dann: 'markt' }] },
    rufen: { text: '„Wo liegen die neuen?“, ruft {partner}. „Welche neuen?“, rufst du. Stille. Es gibt keine neuen.', optionen: [{ text: 'Zum Supermarkt', dann: 'markt' }] },
    markt: { gehe: 'supermarkt', hinweis: 'Feuchttücher besorgen', dann: 'kauf' },
    kauf: { text: 'Im Regal steht noch genau eine Packung. Auf der anderen Seite streckt ein Vater mit Augenringen die Hand aus. Ihr seht euch an.', optionen: [
      { text: 'Augenringe vergleichen', probe: ['charme', 2], dann: 'sieg', sonst: 'teilen' },
      { text: 'Die Packung ehrlich teilen', dann: 'teilen' } ] },
    sieg: { text: 'Er sieht deine, salutiert und zieht die Hand zurück. „Woche zwei?“, fragt er leise. Du nickst.', effekt: { tuecher: 10, geld: -4, xp: { charme: 1 } }, ende: 'gut' },
    teilen: { text: 'Ihr teilt gerecht, Tuch für Tuch, neben der Kasse. Fünf für dich, fünf für ihn. So entstehen Freundschaften und Lieferketten.', effekt: { tuecher: 5, geld: -2, ich: 5 }, ende: 'gut' } } },

  { id: 'besuch', titel: 'Nur mal kurz gucken', ausloeser: 'zeit', vorrat: true, ab: 1, bis: 3, um: '14:00', ohneKind: true, szenen: {
    start: { text: 'Es klingelt. Tante Renate, Onkel Dieter und ein Hund. „Wir wollten nur mal kurz gucken!“ Sie haben Übernachtungsgepäck.', optionen: [
      { text: '„Die Hebamme sagt: maximal acht Minuten“', probe: ['ausreden', 2], dann: 'raus', sonst: 'durchschaut' },
      { text: 'Reinbitten und Kaffee kochen', dann: 'kaffee' },
      { text: 'Ihnen einen Wäschekorb in die Hand drücken', probe: ['verhandeln', 3], dann: 'waesche', sonst: 'kaffee' } ] },
    raus: { text: 'Nach acht Minuten stellt Dieter seinen Handywecker aus. Sie gehen. Du hast eine Superkraft entdeckt: erfundene Autoritäten.', effekt: { zeit: 8, ruhe: 12, xp: { ausreden: 2 } }, ende: 'gut' },
    durchschaut: { text: '„Welche Hebamme? Ich bin Hebamme“, sagt Renate. Das wusstest du nicht. Das wusste niemand.', effekt: { ruhe: -6 }, optionen: [{ text: 'Kaffee kochen', dann: 'kaffee' }] },
    kaffee: { text: 'Eine Stunde. Gefühlt drei. Renate erklärt, dass man Babys früher einfach hingelegt hat. Der Hund hat den Schnuller. Es gab Kuchen, immerhin.', effekt: { ruhe: -14, zeit: 60, naehe: 20, essen: 1 }, ende: 'egal' },
    waesche: { text: 'Renate bügelt Bodys. Dieter saugt. Der Hund bewacht das Baby. Das ist er also, der Clan, von dem alle reden.', effekt: { ruhe: 14, ich: 10, naehe: 25, zeit: 30 }, ende: 'gut' } } },

  { id: 'elterngeld', titel: 'Antrag auf Elterngeld', ausloeser: 'zeit', ohneKind: true, szenen: {
    start: { text: 'Der Umschlag liegt seit zwölf Wochen auf dem Tisch und wird jeden Tag dicker. 23 Seiten. Auf Seite 1 steht: „Bitte zuerst Seite 24 lesen.“', optionen: [
      { text: 'Heute ist der Tag. An den Schreibtisch!', dann: 'tisch' } ] },
    tisch: { gehe: 'schreibtisch', hinweis: 'Elterngeldantrag ausfüllen', dann: 'form' },
    form: { text: 'Du legst bereit: Stift, Ersatzstift, Geburtsurkunde im Original, Einkommensnachweise, Traubenzucker.', optionen: [
      { text: 'Ausfüllen', spiel: { art: 'formular', satz: 'elterngeld' }, skill: 'buerokratie', dann: 'fertig', sonst: 'fehler' },
      { text: 'Alles mit „siehe Anlage“ beantworten', probe: ['buerokratie', 5], dann: 'anlage', sonst: 'fehler' } ] },
    anlage: { text: 'Du hast ein geschlossenes System aus Verweisen erschaffen. Die Anlage verweist auf den Antrag. Es ist wunderschön.', effekt: { xp: { buerokratie: 2 } }, optionen: [{ text: 'Ab ins Rathaus', dann: 'rathaus' }] },
    fehler: { text: 'Du hast den Antrag versehentlich als Kind ausgefüllt. {kind} beantragt nun Elterngeld für dich. Rechtlich ist das eine Grauzone.', effekt: { ruhe: -8 }, optionen: [{ text: 'Trotzdem abgeben', dann: 'rathaus' }] },
    fertig: { text: '23 Seiten. In einem Rutsch. Du küsst den Kugelschreiber.', effekt: { ich: 6 }, optionen: [{ text: 'Ab ins Rathaus', dann: 'rathaus' }] },
    rathaus: { gehe: 'rathaus', hinweis: 'Antrag im Rathaus abgeben', dann: 'amt' },
    amt: { text: 'Zimmer 4.13. Frau Lohmann blättert. Lange. „Da fehlt die Bescheinigung über die Vollständigkeit der Bescheinigungen.“', optionen: [
      { text: 'Paragraf 26 Absatz 2 zitieren', probe: ['buerokratie', 3], dann: 'sieg', sonst: 'warten' },
      { text: 'Babyfoto zeigen', probe: ['charme', 3], dann: 'foto', sonst: 'warten' },
      { text: 'Einfach warten. Du hast Zeit. (Du hast keine Zeit.)', dann: 'warten' } ] },
    sieg: { text: 'Stille. Im Flur fällt ein Stempel zu Boden. „Sie … haben die Fußnote gelesen“, flüstert Frau Lohmann und bewilligt alles.', effekt: { geld: 220, ruhe: 12, xp: { buerokratie: 2 } }, ende: 'gut' },
    foto: { text: '„Och nein. Die kleinen Füße!“ Der Stempel saust herab. Dann zeigt sie dir 90 Bilder ihrer Enkel. Fairer Preis.', effekt: { geld: 180, zeit: 30 }, ende: 'gut' },
    warten: { text: 'Bearbeitungszeit: fünf bis fünfzehn Wochen, oder bis zum Abitur. Eine kleine Vorauszahlung gibt es, für den guten Willen.', effekt: { geld: 60, ruhe: -10, zeit: 45, xp: { buerokratie: 1 } }, ende: 'egal' } } },

  { id: 'windelgate', titel: 'Windelgate', ausloeser: 'aktion:fuettern', vorrat: true, ab: 1, bis: 2, um: '09:00', szenen: {
    start: { text: 'Ein Geräusch. Tief, lang, mit Nachhall. {kind} lächelt selig. Es ist am Rücken hochgekommen. Bis zum Kragen. Physiker würden Fragen stellen.', effekt: { windel: -90 }, optionen: [
      { text: 'Body nach unten ausziehen, nicht über den Kopf', probe: ['wickeln', 2], dann: 'profi', sonst: 'kopf' },
      { text: 'Schere', probe: ['improvisation', 2], dann: 'schere', sonst: 'kopf' },
      { text: 'Gemeinsam in voller Montur unter die Dusche', dann: 'dusche' } ] },
    profi: { text: 'Du kennst das Geheimnis der überlappenden Schultern. Wofür sie da sind, begreift man genau einmal im Leben. Heute.', effekt: { windel: 95, zeit: 15, xp: { wickeln: 3 } }, ende: 'gut' },
    schere: { text: 'Der Body war ein Geschenk von Tante Renate. „War“ ist hier das wichtige Wort. Es war Notwehr.', effekt: { windel: 95, zeit: 10, ruhe: 4 }, ende: 'gut' },
    kopf: { text: 'Über den Kopf. Du hast es über den Kopf gezogen. Wir reden nicht mehr darüber. Nie.', effekt: { windel: 80, ruhe: -14, zeit: 30, xp: { wickeln: 2 } }, ende: 'schlecht' },
    dusche: { text: 'Ihr steht beide angezogen unter dem Wasser. {kind} quietscht vor Glück. Eigentlich ein guter Moment.', effekt: { windel: 95, naehe: 30, zeit: 30, ich: 5 }, ende: 'gut' } } },

  { id: 'koliken', titel: 'Die Stunde des Föhns', ausloeser: 'zeit', vorrat: true, ab: 1, bis: 3, um: '17:00', szenen: {
    start: { text: '{kind} schreit, wie jeden Tag um diese Zeit. Satt, sauber, warm. Der Grund ist geheim, auch für {kind}.', effekt: { naehe: -45 }, optionen: [
      { text: 'Föhn an. Nur für das Geräusch.', probe: ['improvisation', 3], dann: 'foehn', sonst: 'sicherung' },
      { text: 'Fliegergriff und summen', probe: ['beruhigen', 3], dann: 'flieger', sonst: 'hymne' },
      { text: 'Auf dem Gymnastikball wippen, bis jemand aufgibt', dann: 'ball' } ] },
    foehn: { text: 'Stille. Du stehst reglos im Flur, das Kind auf dem Arm, den Föhn auf die Raufaser gerichtet. Du bist jetzt ein Möbelstück.', effekt: { naehe: 60, ruhe: 8, zeit: 20 }, ende: 'gut' },
    sicherung: { text: 'Die Sicherung fliegt raus. Der Föhn ist still. {kind} nicht. Immerhin hast du jetzt einen Grund mitzuweinen.', effekt: { naehe: 25, ruhe: -10, zeit: 20 }, ende: 'schlecht' },
    flieger: { text: 'Bäuchlings auf deinem Unterarm, wie ein sehr kleiner Leopard im Baum. Es seufzt. Du seufzt. Der ganze Straßenzug seufzt.', effekt: { naehe: 65, ruhe: 8, xp: { beruhigen: 2 } }, ende: 'gut' },
    hymne: { text: 'Dir fällt kein Schlaflied ein. Du singst die Eurovisionsfanfare. Siebzehn Mal. {kind} hört aus Höflichkeit auf.', effekt: { naehe: 35, ruhe: -6, zeit: 20, xp: { beruhigen: 1 } }, ende: 'egal' },
    ball: { text: 'Nach 40 Minuten schläft das Kind. Du wippst weiter. Du kannst nicht mehr anders.', effekt: { naehe: 60, muede: 30, schlaf: -6, zeit: 40 }, ende: 'gut' } } },

  { id: 'breistart', titel: 'Operation Pastinake', ausloeser: 'aktion:kochen', vorrat: true, ab: 3, bis: 3, um: '08:00', szenen: {
    start: { text: 'Der erste Brei. Vier Stunden gedämpft, mit Liebe passiert, Bio-Pastinake. {kind} mustert den Löffel wie einen Steuerbescheid.', optionen: [
      { text: 'Flugzeug. Mit Durchsage.', probe: ['charme', 2], dann: 'landung', sonst: 'absturz' },
      { text: 'Selbst probieren und Begeisterung spielen', probe: ['ausreden', 3], dann: 'schauspiel', sonst: 'gesicht' } ] },
    landung: { text: '„Hier spricht Ihr Kapitän.“ Der Mund geht auf. Drei Löffel landen planmäßig. Das Gepäck landet auf dem Boden.', effekt: { hunger: 30, ich: 6 }, ende: 'gut' },
    absturz: { text: 'Schubumkehr. Die Pastinake erreicht die Decke. Dort wird sie bleiben, bis ihr auszieht.', effekt: { ruhe: -8, zeit: 20 }, ende: 'schlecht' },
    schauspiel: { text: '„Mmmmh!“ Oscarreif. {kind} glaubt dir. Dir wird bewusst, dass das ab jetzt 18 Jahre lang dein Job ist.', effekt: { hunger: 35, xp: { ausreden: 2 } }, ende: 'gut' },
    gesicht: { text: 'Es schmeckt nach warmer Tapete. Dein Gesicht sagt das auch. {kind} hat Augen im Kopf.', effekt: { hunger: -5, ruhe: -3 }, ende: 'schlecht' } } },

  { id: 'vergleichskreis', titel: 'Kann deins schon?', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 4, um: '10:30', szenen: {
    start: { text: 'Heute ist Babytreff im Café. Man geht dorthin, um sich auszutauschen. Gemeint ist: um zu verlieren.', optionen: [{ text: 'Hingehen', dann: 'weg' }, { text: 'Absagen: „{kind} zahnt“', dann: 'absage' }] },
    absage: { text: '{kind} zahnt laut deinen Nachrichten seit vier Monaten. Es müsste inzwischen 60 Zähne haben.', effekt: { ruhe: 5, ich: -4, xp: { ausreden: 1 } }, ende: 'egal' },
    weg: { gehe: 'cafe', hinweis: 'Zum Babytreff ins Café', dann: 'kreis' },
    kreis: { text: 'Leopolds Mutter: „Leopold sagt schon ‚Mama‘. Und ‚Quinoa‘.“ Alle sehen dich an. {kind} isst gerade einen Untersetzer.', optionen: [
      { text: '„{kind} hält sich mit Absicht zurück“', probe: ['ausreden', 3], dann: 'cool', sonst: 'rot' },
      { text: 'Ehrlich: „Ich habe heute Zahnpasta in die Haare gemacht“', probe: ['charme', 2], dann: 'ehrlich', sonst: 'rot' } ] },
    cool: { text: '„Hochbegabte tun das oft“, ergänzt du. Leopolds Mutter macht sich eine Notiz.', effekt: { ich: 16, ruhe: 6 }, ende: 'gut' },
    ehrlich: { text: 'Pause. Dann sagt eine: „Ich war gestern in zwei verschiedenen Schuhen beim Arzt.“ Der Damm bricht. Es wird der beste Vormittag seit Monaten.', effekt: { freunde: 40, ich: 10, ruhe: 14, luft: 10 }, ende: 'gut' },
    rot: { text: 'Schweigen. Jemand rührt sehr lange im Chai. Leopold krabbelt eine Acht.', effekt: { ich: -6, ruhe: -6 }, ende: 'schlecht' } } },

  { id: 'krabbelgruppe', titel: 'Krabbelgruppe', ausloeser: 'zeit', vorrat: true, ab: 3, bis: 4, um: '10:00', szenen: {
    start: { text: 'Mittwochs ist Krabbelgruppe im Gemeindesaal. Die Socken müssen rutschfest sein. Die Nerven auch.', optionen: [
      { text: 'Hingehen', schauplatz: 'krabbelgruppe', dann: 'gut', sonst: 'schlecht' }, { text: 'Lieber zu zweit auf dem Teppich bleiben', dann: 'daheim' } ] },
    gut: { text: '{kind} schläft auf dem Heimweg ein, einen fremden Socken in der Faust. Trophäe.', effekt: { muede: 20 }, ende: 'gut' },
    schlecht: { text: 'Nächste Woche wieder. Du hast den Beitrag schon bezahlt.', ende: 'egal' },
    daheim: { text: 'Ihr erforscht gemeinsam die Unterseite des Tisches. Ein Kaugummi von 1998. Ein guter Vormittag.', effekt: { naehe: 40, freunde: -6, zeit: 25 }, ende: 'gut' } } },

  { id: 'schlafcoach', titel: 'Der Schlafcoach', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 6, um: '15:30', ohneKind: true, szenen: {
    start: { text: 'Eine Anzeige verfolgt dich: „Dein Baby schläft durch in 3 Nächten. Garantiert.*“ Das Sternchen führt zu einem weiteren Sternchen.', optionen: [
      { text: '49 Euro zahlen. Du würdest gerade alles zahlen.', dann: 'zahlen', effekt: { geld: -49 } },
      { text: 'Die Sternchen bis zum Ende verfolgen', probe: ['buerokratie', 3], dann: 'stern', sonst: 'tief' },
      { text: 'Wegklicken und das Geld in Schokolade anlegen', dann: 'schoko', effekt: { geld: -6 } } ] },
    zahlen: { text: 'Der Kurs besteht aus einem PDF. Darin steht: „Geduld“. In einer sehr schönen Schrift. Ein Trick mit der Türklinke ist aber wirklich gut.', effekt: { xp: { einschlafen: 6 } }, ende: 'egal' },
    stern: { text: '„*Garantie gilt für Babys ab 14 Jahren.“ Du schickst einen Screenshot an die Verbraucherzentrale und fühlst dich lebendig.', effekt: { ich: 14, geld: 20, xp: { buerokratie: 2 } }, ende: 'gut' },
    tief: { text: 'Vierzig Minuten später bist du in einem Forum von 2006 und streitest mit „Sonnenmami77“. Sie antwortet noch.', effekt: { ruhe: -8, zeit: 40 }, ende: 'schlecht' },
    schoko: { text: 'Die beste Investition des Quartals.', effekt: { ruhe: 12, ich: 6 }, ende: 'gut' } } },

  { id: 'liegestreik', titel: 'Liegestreik', ausloeser: 'aktion:wickeln', vorrat: true, ab: 4, bis: 6, um: '07:00', szenen: {
    start: { text: '{kind} hat beschlossen, dass Liegen etwas für Babys ist. Sobald der Rücken die Unterlage berührt, dreht es sich wie ein Döner. Ab jetzt wird Wickeln schwerer.', effekt: { merke: 'liegestreik' }, optionen: [
      { text: 'Im Stehen wickeln', probe: ['wickeln', 4], dann: 'stehend', sonst: 'flucht' },
      { text: 'Ihm eine Tube Creme als Geisel anbieten', probe: ['verhandeln', 2], dann: 'creme', sonst: 'offen' },
      { text: 'Ein Lied erfinden, das nur beim Wickeln läuft', probe: ['improvisation', 3], dann: 'lied', sonst: 'flucht' } ] },
    stehend: { text: 'Du kniest, es steht, ihr seht beide in die Ferne. Wie beim Hufschmied. Neue Technik freigeschaltet.', effekt: { xp: { wickeln: 5 }, ruhe: 6, merke: 'wickeltechnik' }, ende: 'gut' },
    creme: { text: 'Die Tube fasziniert. Zwölf Sekunden lang. Zwölf Sekunden sind in deinem Beruf eine Ewigkeit.', effekt: { xp: { wickeln: 2, verhandeln: 1 } }, ende: 'gut' },
    offen: { text: 'Die Tube war offen. {kind} ist jetzt weiß. Der Teppich ist jetzt weiß. Du siehst schwarz.', effekt: { ruhe: -10, zeit: 25 }, ende: 'schlecht' },
    lied: { text: '„Der Windelwal, der Windelwal …“ Ein Hit. Er bleibt vier Jahre in deinem Kopf und läuft auch in Besprechungen.', effekt: { ruhe: 4, xp: { beruhigen: 2, wickeln: 2 }, merke: 'wickeltechnik' }, ende: 'gut' },
    flucht: { text: 'Ein nackter Po verschwindet um die Ecke. Schneller, als Krabbeln laut Fachliteratur möglich ist.', effekt: { ruhe: -8, zeit: 15, xp: { wickeln: 2 } }, ende: 'schlecht' } } },

  { id: 'fernbedienung', titel: 'Wo ist die Fernbedienung?', ausloeser: 'zeit', vorrat: true, ab: 4, bis: 6, um: '16:00', szenen: {
    start: { text: 'Fernbedienung, Autoschlüssel und eine Socke sind weg. {kind} sitzt daneben und schaut sehr unbeteiligt.', optionen: [
      { text: 'Verhör', probe: ['verhandeln', 3], dann: 'gestaendnis', sonst: 'schweigt' },
      { text: 'Wie ein Krabbelkind denken', probe: ['improvisation', 3], dann: 'topf', sonst: 'schweigt' } ] },
    gestaendnis: { text: 'Der Blick wandert zur Waschmaschine. Eine Sekunde nur. Aber du hast es gesehen.', effekt: { ich: 6, xp: { verhandeln: 1 } }, optionen: [{ text: 'Zugriff', dann: 'fund' }] },
    topf: { text: 'Auf allen vieren sieht die Wohnung anders aus. Schmutziger. Und dort, im Nudelsieb: der Schatz.', optionen: [{ text: 'Bergen', dann: 'fund' }] },
    fund: { text: 'Alles da. Dazu ein Zwieback, den ihr nie gekauft habt.', effekt: { ruhe: 8 }, ende: 'gut' },
    schweigt: { text: '„Da!“, sagt {kind} und zeigt auf alles. Ihr seht ab heute den Kanal, der gerade läuft. Es ist ein Kanal für Angelbedarf.', effekt: { ruhe: -8, zeit: 30 }, ende: 'schlecht' } } },

  { id: 'ungestoert_duschen', titel: 'Sieben Minuten Wasser', ausloeser: 'zeit', vorrat: true, ab: 3, bis: 6, um: '14:00', szenen: {
    start: { text: 'Du hast seit Dienstag nicht geduscht. Welcher Dienstag, ist umstritten. {kind} klebt an deinem Bein.', optionen: [
      { text: 'Kind in der Wippe vor die Duschkabine, Guck-guck durch die Scheibe', probe: ['improvisation', 3], dann: 'dusche', sonst: 'schaum' },
      { text: 'Trockenshampoo und Zuversicht', dann: 'trocken' } ] },
    dusche: { text: 'Du duschst und bist zugleich Kasperletheater. Mit Conditioner! Du riechst nach Mensch.', effekt: { ich: 20, naehe: 15, zeit: 15 }, ende: 'gut' },
    schaum: { text: 'Nach dem Einschäumen, vor dem Ausspülen. Immer genau dann. Du behältst den Schaum drin und nennst ihn Frisur.', effekt: { ich: 4, ruhe: -8, naehe: 20 }, ende: 'schlecht' },
    trocken: { text: 'Aus drei Metern Entfernung wirkst du gepflegt. Du hältst ab jetzt drei Meter Abstand.', effekt: { ich: -2 }, ende: 'egal' } } },
];
