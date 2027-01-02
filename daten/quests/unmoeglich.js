// Absurde Situationen, erster Teil: Jeder Erwachsene weiß, dass das die dümmste Idee überhaupt ist. Ihr macht es trotzdem.
// unmoeglich: true = eigener Lostopf, höchstens absurd.max pro Spiel (einstellungen.js). Der zweite Teil steht in absurdes.js, das Nachspiel zu jeder in daten/nachspiele.js.
// Anregungen und echte Fälle: docs/RECHERCHE.md. Ein Vater ist für einen Teddy wirklich nach Singapur geflogen.
export default [
  { id: 'aufzug', titel: 'Es schläft nur im Aufzug', satz: '„Ich schlaf nur im Aufzug.“ Gesagt hat es das mit den Augen.', icon: 'tor', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 2, bis: 4, um: '13:00', szenen: {
    start: { text: '{kind} schläft nicht im Bett, nicht im Wagen, nicht auf dir. Gestern, beim Amt, schlief es ein: im Aufzug vom Rathaus. Zwischen dem ersten und dem zweiten Stock. {kind} schaut dich an. Es weiß, was es will.', effekt: { muede: -25 }, optionen: [
      { text: 'Das ist absurd. Jacke an.', absurd: true, dann: 'weg' },
      { text: 'Den Aufzug zu Hause nachbauen', probe: ['improvisation', 6], dann: 'schrank', sonst: 'weg' } ] },
    schrank: { text: 'Kleiderschrank, Taschenlampe, Kniebeugen. Du sagst „Zweite Etage, Damenoberbekleidung“. {kind} schläft. Deine Oberschenkel werden nie wieder dieselben sein.', effekt: { muede: 90, ruhe: 14, ich: 6, zeit: 30 }, ende: 'gut' },
    weg: { gehe: 'rathaus', hinweis: 'Zum Rathaus. Aufzug fahren.', dann: 'fahren' },
    fahren: { text: 'Hoch. Runter. Hoch. {kind} gähnt. Nach der elften Fahrt steht ein Herr vom Ordnungsamt neben dir. „Wohin möchten Sie denn?“ Du möchtest nirgendwohin. Das ist ja das Schöne.', optionen: [
      { text: 'Einen Dauerparkausweis für den Aufzug beantragen', probe: ['buerokratie', 5], absurd: true, dann: 'ausweis', sonst: 'treppe' },
      { text: '„Pssst“, flüstern und auf {kind} zeigen', probe: ['charme', 4], dann: 'pagen', sonst: 'treppe' },
      { text: 'Den Knopf so drücken, dass er unterwegs anhält', spiel: { art: 'zeitpunkt', schritte: ['Zwischen 1 und 2', 'Sanft bremsen', 'Halten'] }, skill: 'einschlafen', dann: 'pagen', sonst: 'treppe' } ] },
    ausweis: { text: 'Formular A-7, „Vertikale Nutzung ohne Zielgeschoss“. Es wurde 1974 eingeführt. Für genau diesen Fall. Ihr seid nicht die Ersten.', effekt: { muede: 90, ruhe: 18, xp: { buerokratie: 3 }, zeit: 45, merke: 'aufzug' }, ende: 'gut' },
    pagen: { text: 'Der Herr nickt, zieht die Mütze ab und drückt für dich. Vierzig Minuten lang. Oben, unten, oben. Er hat zwei Enkel. Er hat Tränen in den Augen.', effekt: { muede: 90, ruhe: 14, freunde: 10, zeit: 40 }, ende: 'gut' },
    treppe: { text: '„Aufzug außer Betrieb.“ Seit gerade. Wegen dir. Du nimmst die Treppe, hoch und runter, acht Mal, und brummst dabei wie ein Motor. Es klappt. Leider. Jetzt geht es nur noch so.', effekt: { muede: 70, schlaf: -8, ruhe: -6, zeit: 40 }, ende: 'egal' } } },

  { id: 'gully', titel: 'Der Schnuller im Gully', satz: '„Da! Meins!“ Es zeigt in den Gully.', icon: 'schnuller', ausloeser: 'tuer', vorrat: true, unmoeglich: true, ab: 3, bis: 7, um: '09:00', szenen: {
    start: { text: 'Plitsch. Der Schnuller ist in den Gully gefallen. Du siehst ihn noch. {kind} sieht ihn auch. Es streckt beide Arme nach unten. Dieser Schnuller. Kein anderer. Auch wenn er jetzt im Kanalsystem wohnt.', effekt: { naehe: -25 }, optionen: [
      { text: 'Angeln: Schnürsenkel, Haarklammer, Kaugummi', spiel: { art: 'zeitpunkt', schritte: ['Runterlassen', 'Einhaken', 'Gaaanz langsam', 'Hoch!'], schwer: 1 }, skill: 'reparieren', dann: 'geangelt', sonst: 'tiefer' },
      { text: 'Den Deckel aufmachen. Mit bloßen Händen.', probe: ['einbruch', 5], absurd: true, dann: 'deckel', sonst: 'klemmt' },
      { text: '„Der wohnt jetzt bei den Enten“', probe: ['erzaehlen', 5], dann: 'enten', sonst: 'tiefer' } ] },
    geangelt: { text: 'Er hängt! Er HÄNGT! Sechs Passanten jubeln. Du kochst ihn zu Hause elf Minuten aus und dann zur Sicherheit noch mal dich.', effekt: { naehe: 55, ich: 14, freunde: 8, zeit: 20 }, ende: 'gut' },
    deckel: { text: 'Du steigst hinab. Du steigst hinauf, mit Schnuller, zwei Tennisbällen und einem Ehering. Den Ring bekommt sein Besitzer zurück. Er hatte ihn neun Jahre lang gesucht, und seine Ausrede war schlechter.', effekt: { naehe: 50, geld: 50, freunde: 12, zeit: 35, merke: 'kanal' }, ende: 'gut' },
    enten: { text: 'Die Entenmutter hat sieben Küken und hatte bisher keinen Schnuller. {kind} überlegt lange. Dann winkt es in den Gully. Ihr winkt jetzt jeden Tag.', effekt: { naehe: 40, ruhe: 14, kxp: { mut: 2 } }, ende: 'gut' },
    klemmt: { text: 'Der Deckel bewegt sich nicht. Dein Finger auch nicht mehr. Du liegst auf der Straße und bist jetzt selbst ein Notfall.', optionen: [
      { text: 'Die Feuerwehr rufen', dann: 'feuerwehr' }, { text: 'Seife aus der Wickeltasche', probe: ['improvisation', 4], dann: 'seife', sonst: 'feuerwehr' } ] },
    feuerwehr: { text: 'Ein Löschzug, acht Leute, ein Finger. {kind} darf die Sirene anmachen. Der Schnuller ist vergessen. Alles ist vergessen. Der schönste Tag in {kind}s Leben bisher.', effekt: { naehe: 50, luft: 50, ich: -4, geld: -25, zeit: 45 }, ende: 'gut' },
    seife: { text: 'Flutsch. Der Finger ist frei, die Seife ist weg. Sie liegt neben dem Schnuller. Dort unten entsteht langsam ein Haushalt.', effekt: { ruhe: -4, zeit: 20, naehe: 15 }, ende: 'egal' },
    tiefer: { text: 'Ein leises „Blupp“. Ihr schaut dem Schnuller nach. {kind} hält deinen Finger fest. Ersatzweise. Eine Viertelstunde lang.', effekt: { ruhe: -8, naehe: 20, zeit: 15 }, ende: 'schlecht' } } },

  { id: 'bus_fernseher', titel: 'Einsteigen, bitte', satz: '„Ich will mit dem Bus fahren! Mit dem da!“', icon: 'auto', ausloeser: 'aktion:kochen', vorrat: true, unmoeglich: true, ab: 5, bis: 8, um: '09:00', szenen: {
    start: { text: 'Im Fernsehen fährt ein Bus. {kind} steht davor, Jacke an, und klopft an den Bildschirm. „Ich will mit dem Bus fahren! Mit dem da!“ Der Bus fährt weiter. OHNE {kind}.', effekt: { naehe: -25 }, optionen: [
      { text: 'Den Fernseher verlassen: einen Bus aus Stühlen bauen', probe: ['basteln', 4], dann: 'stuehle', sonst: 'schlange' },
      { text: 'Die Rückwand abschrauben und einsteigen', probe: ['reparieren', 6], absurd: true, dann: 'eingestiegen', sonst: 'schlange' },
      { text: '{kind} ins Fernsehen bringen. Irgendwie.', probe: ['improvisation', 6], absurd: true, dann: 'karton', sonst: 'schlange' },
      { text: 'Die Busfirma anrufen', probe: ['charme', 6], absurd: true, dann: 'firma', sonst: 'schlange' } ] },
    stuehle: { text: 'Fahrkarten, Stau, Gegenverkehr aus der Küche. Der Kühlschrank ist Endstation. {partner} steigt ein und hat kein Ticket. Es gibt Ärger.', effekt: { naehe: 50, paar: 8, ruhe: 8, zeit: 30 }, ende: 'gut' },
    karton: { text: 'Karton mit Loch, {kind} dahinter, Bus aus Pappe davor. Du schaust dir vierzig Minuten lang an, wie dein Kind Bus fährt. Beste Sendung seit Jahren. Keine Werbung.', effekt: { naehe: 50, ich: 14, ruhe: 10, zeit: 40 }, ende: 'gut' },
    firma: { text: 'Linie 7 hält vor eurem Haus. Außerplanmäßig. Der Fahrer hupt zweimal. „Einmal Einsteigen, bitte. Der aus dem Fernsehen ist mein Kollege.“', effekt: { naehe: 60, luft: 60, freunde: 12, zeit: 45 }, ende: 'gut' },
    eingestiegen: { text: 'Hinter der Rückwand: Staub, Kabel, eine Haltestelle. Der Bus hält. „Zweimal bis zur Werbung, bitte.“ {partner} kommt ins Wohnzimmer, sieht den Fernseher und sieht euch darin, hinten links, winkend. {partner} setzt sich langsam hin.', effekt: { naehe: 70, luft: 50, ich: 20, paar: -2, zeit: 40 }, ende: 'gut' },
    schlange: { text: '{kind} wartet. An der Haltestelle vor dem Fernseher. Mit Rucksack. Nach einer halben Stunde stellst du dich dazu, damit es nicht so allein aussieht.', effekt: { naehe: 30, ruhe: -7, zeit: 40 }, ende: 'egal' } } },

  { id: 'sonne_aus', titel: 'Mach die Sonne aus', satz: '„Mach die Sonne aus, die blendet!“', icon: 'lampe', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 6, bis: 10, um: '17:10', spaet: '18:45', szenen: {
    start: { text: 'Juni. {kind} soll bald ins Bett, und draußen ist es noch hell. „Mach die Sonne aus, die blendet!“ {kind} verschränkt die Arme. Es ist deine Aufgabe. Bei Lampen hast du es ja auch geschafft.', optionen: [
      { text: 'Alle Fenster mit Alufolie bekleben', spiel: { art: 'zeitpunkt', schritte: ['Links', 'Rechts', 'Dieser eine Spalt'] }, skill: 'basteln', absurd: true, dann: 'alu', sonst: 'spalt' },
      { text: 'Die Sonne ausschalten. Es muss ja einen Schalter geben.', absurd: true, dann: 'keller' },
      { text: 'Im Rathaus Einspruch gegen die Sonne einlegen', absurd: true, dann: 'weg' },
      { text: 'Die Erde erklären. Mit Orange und Taschenlampe.', probe: ['halbwissen', 5], dann: 'orange', sonst: 'spalt' } ] },
    alu: { text: 'Drinnen: tiefe Nacht. Draußen: Die Nachbarn halten euch für Spione. Ein Satellit hat gewendet. {kind} gähnt. FREIWILLIG.', effekt: { muede: 40, schlaf: 22, ruhe: 10, merke: 'alufolie' }, ende: 'gut' },
    orange: { text: '„Also macht nicht die Sonne aus, sondern WIR drehen uns weg?“ Du nickst. {kind} dreht sich weg. Zur Wand. Und gähnt. Galileo hätte geweint.', effekt: { muede: 40, ruhe: 18, ich: 8 }, ende: 'gut' },
    weg: { gehe: 'rathaus', hinweis: 'Zum Rathaus. Abteilung Himmelskörper.', effekt: { kind: 'partner' }, dann: 'amt' },
    amt: { text: 'Das Rathaus ist zu. Aber in Zimmer 12 brennt Licht. Frau Kowalski macht Überstunden. „Sonne aus. Hm. Haben Sie die Zustimmung der anderen Hemisphäre?“', optionen: [
      { text: '„Wird nachgereicht.“', probe: ['buerokratie', 5], dann: 'bescheid', sonst: 'frist' },
      { text: '„Sie haben auch Kinder, oder?“', probe: ['charme', 5], dann: 'bescheid', sonst: 'frist' } ] },
    bescheid: { text: 'Mit Stempel: „Die Sonne wird heute Abend abgeschaltet. Mit freundlichen Grüßen, Ihre Stadt.“ {kind} setzt sich ans Fenster und passt auf. Es wird dämmrig. Sie GEHT AUS. Du bist ab jetzt allmächtig.', effekt: { zeit: 75, naehe: 50, ruhe: 16, ich: 14, xp: { buerokratie: 3 }, merke: 'sonne' }, ende: 'gut' },
    frist: { text: 'Bearbeitungszeit: sechs Monate. „Dann ist Dezember, da erledigt es sich oft von selbst.“ Sie hat recht. Sie hat IMMER recht.', effekt: { ruhe: -5, zeit: 20 }, ende: 'egal' },
    keller: { gehe: 'rathaus', hinweis: 'Zum Rathaus, Kellereingang. Dort sind die Sicherungen der Stadt', effekt: { kind: 'dabei' }, dann: 'kasten' },
    kasten: { text: 'Eine Eisentür, dahinter ein Sicherungskasten, so groß wie ein Kleiderschrank. „Freibad“. „Springbrunnen“. „Glocken“. Ganz unten, mit Kreppband überklebt: „SONNE. NICHT BENUTZEN.“ {kind} sieht dich an. Du bist auch schon in eine Kita eingebrochen.', optionen: [
      { text: 'Das Schloss. Dann der Hebel.', spiel: { art: 'zeitpunkt', schritte: ['Haarnadel', 'Kreppband', 'Hebel', 'Klack'], schwer: 2 }, skill: 'einbruch', absurd: true, dann: 'dunkel', sonst: 'erwischt' },
      { text: 'Den Schaltplan lesen und die richtige Sicherung ziehen', probe: ['reparieren', 5], absurd: true, dann: 'dunkel', sonst: 'springbrunnen' },
      { text: 'Umdrehen. Es gibt Grenzen.', probe: ['erzaehlen', 3], dann: 'grenzen', sonst: 'springbrunnen' } ] },
    dunkel: { text: 'Klack. Sie ist aus. Die SONNE ist AUS. Über der Stadt stehen Sterne, die Vögel verstummen mitten im Wort, irgendwo bremst jemand. {kind} nickt. „Danke.“ Und nach drei Sekunden, sehr leise: „Jetzt ist es aber ganz schön dunkel.“', effekt: { zeit: 30, ich: 26, xp: { einbruch: 3 }, merke: 'sonne' }, optionen: [
      { text: 'Wieder einschalten, bevor es jemand merkt', dann: 'wiederan' },
      { text: 'Auslassen. Endlich mal früh ins Bett.', absurd: true, dann: 'bleibtaus' } ] },
    wiederan: { text: 'Klack. Sie flackert kurz und geht wieder an, ein bisschen wärmer als vorher. Acht Minuten lang hat es niemand gemerkt, so lange braucht das Licht. {kind} hält auf dem Heimweg deine Hand. Es weiß jetzt, wer du bist.', effekt: { naehe: 70, ruhe: 10, muede: 20 }, ende: 'gut' },
    bleibtaus: { text: 'Ihr tastet euch nach Hause. Die halbe Welt geht verwirrt schlafen, {kind} auch, sofort, mit dem Lächeln eines Menschen, dessen Anliegen bearbeitet wurde. Um vier Uhr früh legst du den Hebel wieder um. Du bist ja kein Unmensch.', effekt: { naehe: 60, schlaf: 24, muede: 45, freunde: -6 }, ende: 'gut' },
    springbrunnen: { text: 'Falsche Sicherung. Der Springbrunnen auf dem Rathausplatz schießt vierzig Meter hoch, die Glocken spielen dazu. Die Sonne scheint. Es gibt einen Regenbogen. „Auch gut“, sagt {kind}.', effekt: { naehe: 40, luft: 25, ruhe: -6, zeit: 20 }, ende: 'egal' },
    grenzen: { text: 'Ihr setzt euch auf die Kellertreppe und schaut zu, wie das Licht von allein weniger wird. „Siehst du“, sagst du, „da kümmert sich schon jemand.“ {kind} gähnt. Du lässt die Finger vom Hebel. Es kostet dich mehr Kraft, als du zugibst.', effekt: { naehe: 50, ruhe: 14, muede: 30, zeit: 40 }, ende: 'gut' },
    erwischt: { banner: 'ERWISCHT', text: 'Zelle 1. Wachtmeisterin Brandt liest vor: „Versuchte Abschaltung der Sonne.“ Sie blättert. „Dafür habe ich nicht mal ein Formular.“ {partner} holt {kind} ab. {kind} ruft: „ABER SIE BLENDET!“', effekt: { teleport: 'zelle', zeit: 30, ruhe: -10, film: 'knast', kind: 'partner' }, optionen: [
      { text: '„Sie blendet wirklich.“', probe: ['charme', 4], dann: 'laufen', sonst: 'nachts' },
      { text: 'Eine Lücke im Gesetz finden', probe: ['buerokratie', 4], dann: 'laufen', sonst: 'nachts' } ] },
    laufen: { text: 'Sie schaut aus dem Fenster, kneift die Augen zu und klappt die Akte zu. „Stimmt.“ Du darfst gehen. Sie gibt dir ihre Sonnenbrille mit. Für das Kind.', effekt: { teleport: 'polizei', ruhe: 10, naehe: 40, ich: 8 }, ende: 'gut' },
    nachts: { text: 'Du sitzt, bis es dunkel ist. Frau Brandt deutet nach draußen: „Sehen Sie? Geht von allein aus. Jeden Abend.“ Das hättest du wissen können.', effekt: { teleport: 'polizei', zeit: 60, ruhe: -6, naehe: 20 }, ende: 'egal' },
    spalt: { text: 'Ein Spalt. Ein einziger. Der Sonnenstrahl trifft {kind} genau auf die Nase. Ihr spielt jetzt Schattentiere. Dein Hase sieht aus wie ein Steuerberater.', effekt: { schlaf: -8, naehe: 30, zeit: 30 }, ende: 'schlecht' } } },

  { id: 'ballon', titel: 'Hol ihn zurück', satz: '„HOL IHN.“ Er ist schon eine Wolke weiter.', icon: 'ballon', ausloeser: 'tuer', vorrat: true, unmoeglich: true, ab: 6, bis: 10, um: '10:30', szenen: {
    start: { text: 'Der Luftballon ist weg. Nach oben. Er heißt Günther und war vier Minuten lang Teil der Familie. Jetzt ist er ein Punkt. „HOL IHN.“ Du schaust in den Himmel. Der Himmel schaut nicht zurück.', effekt: { naehe: -30 }, optionen: [
      { text: 'Hinterher. Zu Fuß. Wie Idioten.', dann: 'weg' },
      { text: 'Bei der Flugsicherung anrufen', probe: ['haltung', 6], absurd: true, dann: 'tower', sonst: 'weg' },
      { text: 'Günther geht auf Weltreise', probe: ['erzaehlen', 5], dann: 'reise', sonst: 'weg' } ] },
    reise: { text: '„Er wollte immer schon Peru sehen.“ Ihr malt eine Landkarte. Ab und zu kommt eine Postkarte. Günther hat deine Handschrift, aber das liegt am Jetlag.', effekt: { naehe: 45, ruhe: 14, ich: 6, merke: 'guenther' }, ende: 'gut' },
    tower: { text: '„Tower, wir vermissen einen Günther, rot, rund, ruhiger Typ.“ Pause. „Verstanden. Alle Maschinen halten Ausschau.“ {kind} salutiert. Du auch. Der Kapitän eines Ferienfliegers grüßt per Funk.', effekt: { naehe: 55, ich: 16, ruhe: 8 }, ende: 'gut' },
    weg: { gehe: 'teich', hinweis: 'Dem Ballon hinterher, zum Teich', dann: 'baum' },
    baum: { text: 'Er hängt im höchsten Baum am Teich. Ein Ast trennt dich vom Heldentum. Unten steht {kind} und klatscht schon.', optionen: [
      { text: 'Klettern. Du warst mal sechzehn.', probe: ['glueck', 5], dann: 'held', sonst: 'fest' },
      { text: 'Eine Ente bestechen', probe: ['charme', 7], absurd: true, dann: 'ente', sonst: 'fest' } ] },
    held: { text: 'Du hast ihn! Du sitzt auf zwei Metern Höhe, einen Ballon im Arm, und siehst über die ganze Stadt. Kurz bist du wirklich wieder sechzehn. Dann kommt die Frage, wie man runterkommt.', effekt: { naehe: 60, ich: 20, luft: 40, zeit: 25 }, ende: 'gut' },
    ente: { text: 'Niemand wird dir je glauben, was dann geschah. Die Ente flog auf. Die Ente kam zurück. Du hast jetzt Schulden bei einer Ente.', effekt: { naehe: 60, ruhe: 10, luft: 40, geld: -3 }, ende: 'gut' },
    fest: { text: 'PENG. Stille. Du sitzt im Baum, mit einem roten Fetzen. {kind}, ganz ruhig: „Jetzt ist er klein genug für die Hosentasche.“ Und steckt Günther ein.', effekt: { naehe: 35, ruhe: -6, luft: 40, zeit: 25 }, ende: 'egal' } } },

  { id: 'umkehren', titel: 'Dreh um', satz: '„Wo ist Herr Möhrle? DREH UM.“', icon: 'hase', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 7, bis: 11, um: '09:00', spaet: '16:00', szenen: {
    start: { text: 'Ausflug ans Meer. Eine Stunde Fahrt, noch elf Minuten. Du riechst schon Salz. Von hinten, sehr leise: „Wo ist Herr Möhrle?“ Du siehst ihn vor dir. Auf dem Küchentisch. Winkend. „DREH UM.“', effekt: { zeit: 50, naehe: -45, ruhe: -8, luft: 20 }, optionen: [
      { text: 'Anhalten und das ganze Auto ausräumen. Vielleicht …', spiel: { art: 'suchen', ziel: 'hase', schwer: 1 }, skill: 'spuernase', dann: 'gefunden', sonst: 'zuhause' },
      { text: 'Du drehst nicht um. Kein vernünftiger Mensch dreht um.', dann: 'zuhause' } ] },
    gefunden: { text: 'Auf dem Standstreifen, zwischen Strandmuschel und Reiskocher (warum Reiskocher?): ein Schlappohr. Er war die ganze Zeit da. Auf dem Küchentisch winkt ein Handtuch.', effekt: { naehe: 80, ruhe: 24, paar: 10, ich: 10, zeit: 30 }, ende: 'gut' },
    zuhause: { text: 'Er ist wirklich zu Hause. {kind} weint nicht laut. Es schaut nur aus dem Fenster, rückwärts, die ganze Strecke weit. Das ist schlimmer. {partner} legt den Blinker an. „Wir könnten …“ – „Sag es nicht.“', optionen: [
      { text: 'Umdrehen', dann: 'zurueck' },
      { text: 'Frau Schröder von nebenan telefonisch beim Einbruch anleiten', probe: ['einbruch', 4], absurd: true, dann: 'schroeder', sonst: 'vase' },
      { text: 'Herr Möhrle hat einen Auftrag: Haus bewachen', probe: ['erzaehlen', 6], dann: 'wache', sonst: 'nacht' },
      { text: 'Im Strandladen einen „Doppelgänger“ kaufen', probe: ['ausreden', 7], dann: 'kevin', sonst: 'nacht' } ] },
    zurueck: { text: 'Eine Stunde zurück. Der Hase bekommt einen eigenen Gurt. Dann wieder eine Stunde hin.', effekt: { zeit: 120, geld: -60, schlaf: -14 }, optionen: [{ text: 'Und los. Noch mal.', schauplatz: 'autofahrt', dann: 'irre', sonst: 'irre' }] },
    irre: { text: 'Ihr habt vom Meer genau 40 Minuten gesehen. {kind} saß darin, mit Hase, bis zum Bauch im Glück. Im Auto sagt es: „Das war der schönste Urlaub.“ Du glaubst es ihm. Du würdest es wieder tun. Du bist nicht ganz gesund.', effekt: { zeit: 40, naehe: 100, ruhe: 10, paar: 16, ich: 10, merke: 'umgedreht' }, ende: 'gut' },
    schroeder: { text: '„Und jetzt die Haarnadel nach LINKS, Frau Schröder.“ Klick. Sie ist 78 und kichert wie ein Teenager. Herr Möhrle kommt per Express. Frau Schröder hat seitdem ein neues Hobby.', effekt: { naehe: 75, geld: -19, ruhe: 14, xp: { einbruch: 4 }, merke: 'schroeder' }, ende: 'gut' },
    vase: { text: 'Falsches Fenster. Falsches Haus. Frau Schröder sitzt auf der Wache und bestellt Grüße. Du telefonierst eine geschlagene Stunde. {kind} schläft derweil in {partner}s Pullover ein. Es riecht nach Zuhause, sagt es.', effekt: { zeit: 60, ruhe: -14, geld: -30, naehe: 40, xp: { einbruch: 2 } }, ende: 'schlecht' },
    wache: { text: 'Ihr ruft zu Hause an. Du gehst um die Ecke und bist Herr Möhrle: tiefe Stimme, knapper Lagebericht. „Keine Diebe. Ein Brokkoli. Erledigt.“ {kind} nickt zufrieden. Du machst das jetzt bei jedem Ausflug.', effekt: { naehe: 65, ruhe: 14, ich: 10, paar: 8 }, ende: 'gut' },
    kevin: { text: '„Das ist Kevin. Der Cousin.“ {kind} prüft Kevin. Riecht an Kevin. Kevin darf bleiben. Zu Hause sitzen seitdem zwei Hasen auf dem Küchentisch. Du darfst jetzt ZWEI nicht vergessen.', effekt: { naehe: 60, geld: -24, ruhe: 10, merke: 'kevin' }, ende: 'gut' },
    nacht: { text: '„Das GLAUB ich dir nicht.“ Nach einer Stunde schläft {kind} endlich ein, quer über euch beiden. Das Meer rauscht. Ihr habt es noch nicht gesehen. Aber ihr hört es. Immerhin.', effekt: { zeit: 60, schlaf: -16, naehe: 50, paar: 6 }, ende: 'egal' } } },

  { id: 'schnee', titel: 'Schlittenfahren. Im Juli.', satz: '„Dann hol Schnee.“ Es ist Juli.', icon: 'schlitten', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 7, bis: 11, um: '11:00', szenen: {
    start: { text: '31 Grad. {kind} steht im Flur: Skianzug, Mütze, Schlitten. „Los.“ – „Es ist Sommer.“ – „Dann hol Schnee.“ Im Hintergrund schmilzt eine Kerze.', effekt: { naehe: -15 }, optionen: [
      { text: 'Der Supermarkt hat Eis. Viel Eis.', absurd: true, dann: 'weg' },
      { text: 'Alle Kopfkissen aufschneiden', probe: ['haltung', 5], absurd: true, dann: 'federn', sonst: 'reifen' },
      { text: 'Den Schlitten mit Schmierseife auf die Wiese stellen', probe: ['improvisation', 5], absurd: true, dann: 'seife', sonst: 'reifen' } ] },
    federn: { text: 'Es schneit im Wohnzimmer. {kind} macht einen Schneeengel. {partner} kommt heim, stellt die Tasche ab, sagt nichts und legt sich daneben. Ihr findet noch zur Einschulung Federn. Jede ist es wert.', effekt: { naehe: 60, paar: 16, ich: 10, geld: -20, zeit: 30 }, ende: 'gut' },
    seife: { text: 'Schlitten, Seife, Hang. Physik macht den Rest. Kurz darauf stehen 14 Nachbarskinder Schlange, dazu drei Väter in Badehose.', effekt: { luft: 70, naehe: 40, freunde: 18, zeit: 50 }, ende: 'gut' },
    weg: { gehe: 'supermarkt', hinweis: 'Zur Fischtheke. Wegen Schnee.', dann: 'fisch' },
    fisch: { text: 'Der Mann an der Fischtheke schaut dich an. Den Schlitten. {kind} im Skianzug. Den Lachs. „Wie viel Schnee darf es denn sein?“', optionen: [
      { text: '„Einen Hang, bitte.“', probe: ['charme', 5], dann: 'hang', sonst: 'eiswuerfel' },
      { text: 'Um die Tageszeit handeln: Nach Ladenschluss ist es eh Abfall', probe: ['verhandeln', 5], dann: 'hang', sonst: 'eiswuerfel' } ] },
    hang: { text: '80 Kilo Fischeis auf dem Parkplatz. Ein Hang von 1,20 Metern. {kind} fährt elfmal. Es riecht nach Kabeljau und nach Freiheit.', effekt: { luft: 70, naehe: 55, freunde: 12, ich: 12, zeit: 40, windel: -20 }, ende: 'gut' },
    eiswuerfel: { text: 'Ein Beutel Eiswürfel. {kind} setzt sich drauf, im Skianzug, sehr würdevoll. „Langsam“, sagt es. Aber es fährt. Irgendwie fährt es.', effekt: { naehe: 30, luft: 25, geld: -3, ruhe: -3, zeit: 30 }, ende: 'egal' },
    reifen: { text: 'Der Schlitten steht. Im Hochsommer. {kind} sitzt drauf und wartet auf den Winter. Nach einer halben Stunde bringst du etwas zu essen raus.', effekt: { ruhe: -9, naehe: 10, luft: 20, zeit: 30 }, ende: 'schlecht' } } },

  { id: 'rathausdach', titel: 'Der Elefant kann fliegen', satz: '„Hol ihn runter.“ Vom Rathausdach.', icon: 'elefant', ausloeser: 'aktion:spielplatz', vorrat: true, unmoeglich: true, ab: 8, bis: 11, um: '10:00', szenen: {
    start: { text: '{kind} wollte wissen, ob der Plüschelefant fliegen kann. Er kann. Jetzt sitzt er auf dem Dach des Rathauses, neben dem Wappen, und macht sich dort eigentlich ganz gut. „Hol ihn runter.“', effekt: { naehe: -25 }, optionen: [{ text: 'Zum Rathaus', dann: 'weg' }, { text: '„Er ist jetzt im Stadtrat.“', probe: ['ausreden', 7], dann: 'stadtrat', sonst: 'weg' }] },
    weg: { gehe: 'rathaus', hinweis: 'Zum Rathaus. Nach oben schauen.', dann: 'dach' },
    dach: { text: 'Drei Stockwerke. Unten sammeln sich Leute. Jemand verkauft Brezeln. Der Elefant schaut stoisch über die Stadt.', optionen: [
      { text: 'Die Fassade hoch. Bei Nacht und Nebel, also sofort.', spiel: { art: 'schleichen', schwer: 2 }, skill: 'einbruch', absurd: true, dann: 'oben', sonst: 'erwischt' },
      { text: 'Antrag auf „Dachbetretung zwecks Elefant“', spiel: { art: 'formular', satz: 'sonderantrag' }, skill: 'buerokratie', dann: 'antrag', sonst: 'haengt' },
      { text: 'Die Menge zu einem Sprungtuch organisieren', probe: ['logistik', 6], dann: 'tuch', sonst: 'haengt' } ] },
    oben: { text: 'Du stehst auf dem Dach, den Elefanten im Arm, den Wind im Haar. Unten steht {kind} und ruft allen zu: „DAS IST {w:MEINE MAMA|MEIN PAPA}!“ Davon wirst du mit 80 noch erzählen.', effekt: { naehe: 70, ich: 24, freunde: 10, merke: 'dach' }, ende: 'gut' },
    antrag: { text: 'Genehmigt. Mit Begleitung durch zwei Beamte, Helm und Protokoll. „Elefant, grau, unverletzt.“ Der Bürgermeister möchte ein Foto.', effekt: { naehe: 60, ruhe: 14, zeit: 30, xp: { buerokratie: 3 } }, ende: 'gut' },
    tuch: { text: 'Zwölf Fremde, eine Picknickdecke, ein Hausmeister mit Besen. „JETZT!“ Der Elefant fliegt ein zweites Mal. Alle umarmen sich. Zwei davon heiraten später.', effekt: { naehe: 60, freunde: 24, ruhe: 8, zeit: 30 }, ende: 'gut' },
    stadtrat: { text: '„Fraktion?“ – „Parteilos.“ {kind} ist zufrieden und winkt ihm jetzt bei jedem Einkauf. Die Stadt hat ihn nie heruntergeholt. Es gibt inzwischen eine Gedenktafel.', effekt: { ruhe: 18, naehe: 35, merke: 'stadtrat' }, ende: 'gut' },
    haengt: { text: 'Nach einer halben Stunde holt der Wind ihn selbst herunter. Er landet auf einem Würstchenstand. Er riecht jetzt nach Bratwurst. Für immer. {kind} findet: besser als vorher.', effekt: { ruhe: -8, naehe: 30, zeit: 35 }, ende: 'egal' },
    erwischt: { banner: 'ERWISCHT', text: 'Zelle 1. Wachtmeisterin Brandt, diesmal ohne aufzusehen: „Lassen Sie mich raten. Plüsch?“', effekt: { teleport: 'zelle', zeit: 30, ruhe: -8, film: 'knast', kind: 'partner' }, optionen: [
      { text: '„Elefant. Grau. Er zahlt keine Miete.“', probe: ['charme', 4], dann: 'frei', sonst: 'wischen' }, { text: 'Die Kosten in Raten verhandeln', probe: ['verhandeln', 4], dann: 'frei', sonst: 'wischen' } ] },
    frei: { text: 'Sie hat ihn schon. Er sitzt auf ihrem Schreibtisch, mit Dienstmarke. „Zeuge“, sagt sie. „Sehr verschwiegen.“', effekt: { teleport: 'polizei', naehe: 50, ruhe: 10 }, ende: 'gut' },
    wischen: { text: 'Eine Stunde Sozialdienst: Du putzt das Rathausdach. Dabei findest du den Elefanten. Und elf weitere Kuscheltiere. Ihr seid nicht allein auf dieser Welt.', effekt: { teleport: 'polizei', zeit: 60, naehe: 40, ruhe: -5, freunde: 8 }, ende: 'egal' } } },

  { id: 'rakete_muell', titel: 'Du hast die Rakete weggeworfen', satz: '„Wo ist meine Rakete?“', icon: 'stern', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 8, bis: 12, um: '10:00', szenen: {
    start: { text: 'Es sah aus wie eine Klorolle. Es WAR eine Klorolle. Aber es war auch die Rakete. „Wo ist meine Rakete?“ Draußen piept es. Die Müllabfuhr biegt um die Ecke. MIT der Rakete.', effekt: { naehe: -35 }, optionen: [
      { text: 'Rennen', dann: 'weg' },
      { text: 'Gestehen', probe: ['haltung', 5], dann: 'gestehen', sonst: 'weg' },
      { text: '„Sie ist gestartet.“', probe: ['ausreden', 6], dann: 'gestartet', sonst: 'weg' } ] },
    gestehen: { text: '„Ich habe sie weggeworfen. Das war falsch. Es tut mir leid.“ {kind} schaut lange. Dann tätschelt es deine Wange. „Kann passieren. Wir bauen eine größere.“ Wer erzieht hier eigentlich wen?', effekt: { naehe: 60, ruhe: 10, kxp: { geduld: 3, mut: 1 } }, ende: 'gut' },
    gestartet: { text: 'Ihr sucht den Himmel ab. „DA!“ Ein Flugzeug. Nah genug. {kind} funkt mit dem Löffel. Du hörst es antworten und machst das Knacken dazu.', effekt: { naehe: 50, ruhe: 14, ich: 6 }, ende: 'gut' },
    weg: { gehe: 'polizei', hinweis: 'Dem Müllauto hinterher, bis zur Kreuzung an der Polizei', effekt: { kind: 'dabei' }, dann: 'auto' },
    auto: { text: 'Du stehst vor dem Müllauto, die Arme ausgebreitet, in Hausschuhen. Der Fahrer kurbelt das Fenster runter. „Klorolle?“ – „RAKETE.“ – „Ah. Meine hat auch eine.“', optionen: [
      { text: 'In die Presse klettern und suchen', spiel: { art: 'suchen', ziel: 'platte', schwer: 1 }, skill: 'spuernase', absurd: true, dann: 'rakete', sonst: 'stinkt' },
      { text: 'Um Hilfe bitten', probe: ['charme', 4], dann: 'muellhelden', sonst: 'stinkt' } ] },
    rakete: { text: 'DA! Plattgedrückt, feucht, eindeutig eine Rakete. {kind} salutiert. Du riechst bis Donnerstag. Im Bus bekommst du eine Reihe für dich allein.', effekt: { naehe: 75, ich: 12, ruhe: 6, freunde: -4, zeit: 30 }, ende: 'gut' },
    muellhelden: { text: 'Vier Mann in Orange durchsuchen 3,5 Tonnen. Einer hält sie hoch: „HOUSTON!“ {kind} darf den Hebel drücken. Berufswunsch: endgültig geklärt.', effekt: { naehe: 70, freunde: 14, luft: 40, ruhe: 8, zeit: 30 }, ende: 'gut' },
    stinkt: { text: 'Ihr findet 40 Klorollen. Keine ist es. {kind} nimmt alle. Das ist jetzt ein Raumfahrtprogramm.', effekt: { ruhe: -9, naehe: 35, zeit: 40 }, ende: 'egal' } } },

  { id: 'verhaften', titel: 'Verhaftung, bitte', satz: '„Die Polizei soll kommen. Das war DIEBSTAHL.“', icon: 'loeffel', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 8, bis: 12, um: '15:00', szenen: {
    start: { text: '{partner} hat den letzten Joghurt gegessen. Den mit den bunten Kugeln. {kind} hat bereits einen Koffer gepackt. Für {partner}. „Die Polizei soll kommen. Das war DIEBSTAHL.“', optionen: [
      { text: 'Recht muss Recht bleiben. Zur Wache.', absurd: true, dann: 'weg' },
      { text: 'Gerichtsverhandlung im Wohnzimmer', probe: ['haltung', 5], dann: 'gericht', sonst: 'weg' } ] },
    gericht: { text: 'Du bist Richter, der Bademantel ist die Robe. Urteil: drei neue Joghurts und einmal Huckepack. {partner} legt Berufung ein. Abgelehnt. {kind} hat noch nie so ernst genickt.', effekt: { naehe: 45, paar: 14, ruhe: 8, kxp: { geduld: 2 } }, ende: 'gut' },
    weg: { gehe: 'polizei', hinweis: 'Zur Polizei. Anzeige gegen {partner}', dann: 'wache' },
    wache: { text: 'Wachtmeisterin Brandt spannt ein Blatt ein. „Tatwaffe?“ – „Löffel“, sagt {kind}. „Fluchtgefahr?“ – „{partner} hat Socken an.“ Sie schaut dich an. Du schaust zur Decke.', optionen: [
      { text: 'Mitspielen: Steckbrief malen', probe: ['basteln', 4], dann: 'steckbrief', sonst: 'streife' },
      { text: 'Auf mildernde Umstände plädieren', probe: ['verhandeln', 5], dann: 'milde', sonst: 'streife' },
      { text: '{kind} vom Blaulicht ablenken lassen', probe: ['ablenken', 4], dann: 'blaulicht', sonst: 'streife' } ] },
    steckbrief: { text: '„GESUCHT. Zwei Augen, Haare. Hat Joghurt.“ Er hängt jetzt am Kühlschrank. {partner} zuckt bei jedem Öffnen zusammen. Der Joghurt ist seitdem sicher.', effekt: { naehe: 45, paar: 8, ich: 8, zeit: 20 }, ende: 'gut' },
    milde: { text: 'Auf Bewährung. {partner} muss sich täglich melden. Beim Kind. Um 18 Uhr. Mit einer Gutenachtgeschichte.', effekt: { naehe: 40, paar: 10, ruhe: 14, zeit: 20, pxp: { einschlafen: 2 } }, ende: 'gut' },
    blaulicht: { text: '{kind} sitzt im Streifenwagen und hat alles vergeben. Auf dem Heimweg: „{partner} kann nichts dafür.“ Kurze Pause. „Ich hatte den davor.“', effekt: { naehe: 45, luft: 40, ruhe: 10, zeit: 25 }, ende: 'gut' },
    streife: { text: 'Die Streife fährt wirklich vor. {partner} öffnet, einen Löffel in der Hand. Die Nachbarn haben noch wochenlang Gesprächsstoff.', effekt: { paar: -10, naehe: 30, freunde: 4, zeit: 25 }, ende: 'egal' } } },

  { id: 'pinguin', titel: 'Der nasse Rucksack', satz: '„Das ist Ingo. Der wohnt jetzt hier.“', icon: 'pinguin', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 8, bis: 12, um: '16:10', szenen: {
    start: { text: 'Gestern wart ihr mit der Oma im Zoo. {kind}s Rucksack tropft. Der Rucksack macht „Quäk“. „Das ist Ingo“, sagt {kind}. „Der wohnt jetzt hier. Er wollte das.“ Ingo schaut dich an. Er trägt Frack. Du trägst Jogginghose.', optionen: [
      { text: 'Die Badewanne. Kaltes Wasser. Erst mal denken.', dann: 'wanne' },
      { text: 'Sofort den Zoo anrufen und die Wahrheit sagen', probe: ['haltung', 5], dann: 'zoo', sonst: 'wanne' } ] },
    wanne: { text: 'Ingo schwimmt Bahnen zwischen Quietscheenten. Er hält eine für seine Frau. Er hat die Fischstäbchen gefunden. {kind}: „Siehst du, er ist GLÜCKLICH.“ Und jetzt das Schlimme: Er wirkt wirklich glücklich.', effekt: { ruhe: -5, essen: -1 }, optionen: [
      { text: 'Ihn heimlich zurückbringen. Ungesehen.', spiel: { art: 'schleichen', schwer: 2 }, skill: 'einbruch', absurd: true, dann: 'zurueck', sonst: 'ertappt' },
      { text: '{kind} vom Heimweh der Pinguine erzählen', probe: ['erzaehlen', 5], dann: 'heimweh', sonst: 'bleibt' },
      { text: 'Die Besitzverhältnisse juristisch prüfen', probe: ['buerokratie', 7], absurd: true, dann: 'pate', sonst: 'bleibt' } ] },
    zoo: { text: '„Ach, da ist Ingo! Der macht das dauernd.“ Ein Pfleger kommt mit einer Kühlbox und einer Jahreskarte für alle. Ingo dreht sich an der Tür noch einmal um.', effekt: { ruhe: 16, ich: 10, naehe: 30, luft: 20, merke: 'ingo' }, ende: 'gut' },
    zurueck: { text: 'Über den Zaun, an den Erdmännchen vorbei (sie haben alles gesehen), ins Becken. Platsch. 23 Pinguine schauen dich an. Ingo nickt. Du nickst zurück. Man kennt sich jetzt.', effekt: { ich: 24, ruhe: 6, schlaf: -8, naehe: 30, xp: { einbruch: 3 }, merke: 'ingo' }, ende: 'gut' },
    ertappt: { text: 'Die Wärterin leuchtet dir ins Gesicht. Dann dem Pinguin. Dann wieder dir. „Andere Leute klauen hier. Sie bringen welche.“ Sie trägt dich als „Lieferung“ ein.', effekt: { ruhe: -6, schlaf: -8, freunde: 8, naehe: 20 }, ende: 'egal' },
    heimweh: { text: '{kind} setzt sich neben die Wanne und denkt nach. „Dann muss er zu seiner Mama.“ Es packt ihm einen Keks ein. Für den Weg. Ihr bringt ihn zusammen hin, und auf dem Rückweg hält {kind} deine Hand sehr fest.', effekt: { naehe: 70, ruhe: 14, kxp: { mut: 3 }, zeit: 30, merke: 'ingo' }, ende: 'gut' },
    pate: { text: 'Paragraf 14, Absatz 3: Wer einen Pinguin „in gutem Glauben beherbergt“, wird Pate. Mit Urkunde, Besuchsrecht und einem Hering pro Monat.', effekt: { ich: 14, naehe: 50, geld: -10, ruhe: 8, merke: 'ingo' }, ende: 'gut' },
    bleibt: { text: 'Ingo bleibt noch ein Stündchen. Er döst in der Badewanne, du davor, {kind} auf dir. Dann steht der Zoo vor der Tür. Ingo hat einen Abschiedsbrief hinterlassen. Er ist nass.', effekt: { zeit: 60, schlaf: -12, naehe: 50, essen: -1 }, ende: 'egal' } } },

  { id: 'sternchennudeln', titel: 'Die Sternchennudeln gibt es nicht mehr', satz: '„Ruf da an. Die sollen das wieder machen.“', icon: 'stern', ausloeser: 'aktion:kochen', vorrat: true, unmoeglich: true, ab: 7, bis: 11, um: '11:00', szenen: {
    start: { text: 'Auf der Packung steht: „Neue Form!“ Es sind jetzt Monde. {kind} isst seit fünf Monaten ausschließlich Sterne. Es schiebt den Teller weg. „Ruf da an. Die sollen das wieder machen.“', effekt: { hunger: -20 }, optionen: [
      { text: 'Aus Monden Sterne schnitzen. 140 Stück.', spiel: { art: 'zeitpunkt', schritte: ['Zacke 1', 'Zacke 2', 'Zacke 3', 'Nur noch 139'], schwer: 1 }, skill: 'basteln', absurd: true, dann: 'geschnitzt', sonst: 'halb' },
      { text: 'Da anrufen', probe: ['verhandeln', 6], absurd: true, dann: 'fabrik', sonst: 'halb' },
      { text: 'Im Supermarkt die letzten Restbestände sichern', dann: 'weg' } ] },
    geschnitzt: { text: 'Fünfzig Minuten später gibt es Essen. Jeder Stern ein Unikat. {kind} isst drei davon und ist satt. Die übrigen 137 schaust du noch lange an.', effekt: { hunger: 50, ich: 8, ruhe: -2, zeit: 50, naehe: 20 }, ende: 'gut' },
    fabrik: { text: 'Die Nudelfabrik stellt dich durch. Zum Chef. Er schweigt lange. „Meine Tochter isst auch keine Monde.“ Am Montag laufen die Maschinen wieder auf Stern. Du hast die Industrie in die Knie gezwungen.', effekt: { ich: 24, ruhe: 10, essen: 5, hunger: 40, merke: 'sterne' }, ende: 'gut' },
    weg: { gehe: 'supermarkt', hinweis: 'Die letzten Sternchennudeln der Stadt', dann: 'regal' },
    regal: { text: 'Ganz hinten, ganz unten: EINE Packung. Eine andere Hand greift zu. Gleichzeitig. Ein Vater. Derselbe Blick. Dieselbe Breischulter.', optionen: [
      { text: 'Teilen', probe: ['charme', 3], dann: 'teilen', sonst: 'halb' },
      { text: '„Schauen Sie mal, da hinten ist Kaffee im Angebot“', probe: ['ablenken', 6], dann: 'beute', sonst: 'halb' } ] },
    teilen: { text: 'Ihr zählt die Sterne auf dem Kassenband ab. 84 für dich, 84 für ihn. Ihr habt jetzt eine Gruppe: „Sternenhändler“. 61 Mitglieder. Es gibt einen Schwarzmarkt.', effekt: { freunde: 20, hunger: 45, essen: 2, geld: -4, zeit: 15 }, ende: 'gut' },
    beute: { text: 'Die Packung gehört dir. Du fühlst dich großartig. Und mies. Zu Hause findest du auf deinem Gepäckträger eine Packung Monde mit Zettel: „Respekt.“', effekt: { hunger: 50, essen: 4, geld: -2, ich: 10, freunde: -6, zeit: 15 }, ende: 'gut' },
    halb: { text: '{kind} isst Brot. Ohne Rand. Ohne Belag. Ohne Brot, eigentlich. Dann probiert es heimlich einen Mond. „Schmeckt wie Stern.“ Ach.', effekt: { ruhe: -10, hunger: 25, kxp: { essen: 3 } }, ende: 'egal' } } },

  { id: 'weiterflug', titel: 'Der Löwe fliegt allein weiter', satz: '„Dann fliegen wir hinterher.“ Nach Singapur.', icon: 'loewe', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 8, bis: 12, um: '12:00', szenen: {
    start: { text: 'Ihr habt Tante Renate vom Flughafen abgeholt. Alles lief gut. Zu gut. {kind}s Plüschlöwe sitzt in Renates Flugzeug, Platz 14A, und fliegt in diesem Moment weiter. Nach Singapur. „Dann fliegen wir hinterher.“', effekt: { naehe: -40 }, optionen: [
      { text: 'Die Fluggesellschaft anrufen und NICHT auflegen', probe: ['nerven', 6], dann: 'crew', sonst: 'schleife' },
      { text: 'Nachforschungsantrag: „1 Löwe, mutig“', spiel: { art: 'formular', satz: 'sonderantrag' }, skill: 'buerokratie', dann: 'crew', sonst: 'schleife' },
      { text: 'Hinterherfliegen. Andere Väter und Mütter haben das auch gemacht.', effekt: { ruhe: -2 }, absurd: true, dann: 'koffer' } ] },
    crew: { text: 'Die Crew hat ihn. Der Löwe bekommt eine Uniform, darf ins Cockpit und schickt Fotos: Löwe mit Kapitän. Löwe mit Nudelsuppe. Löwe am Pool. Er hat einen schöneren Urlaub als du in den letzten fünf Jahren.', effekt: { naehe: 70, ruhe: 14, ich: 4, geld: -15, merke: 'loewe' }, ende: 'gut' },
    koffer: { text: 'Du stehst mit gepacktem Rucksack im Flur. {partner} schaut dich an. „Für einen LÖWEN.“ Du schaust auf {kind}. {partner} seufzt und schmiert dir ein Brot für den Flug.', optionen: [
      { text: 'Wirklich fliegen', effekt: { geld: -90 }, probe: ['glueck', 5], absurd: true, dann: 'singapur', sonst: 'rotterdam' },
      { text: 'Doch erst mal anrufen', probe: ['charme', 4], dann: 'crew', sonst: 'schleife' } ] },
    singapur: { text: 'Du holst ihn beim Zwischenstopp ein. Eine Stunde Flug. ALLEIN. Ein halber Film, niemand kleckert. Du umarmst den Löwen und verschläfst den ganzen Rückflug. Zu Hause sagst du, es sei sehr anstrengend gewesen.', effekt: { schlaf: 45, ich: 35, ruhe: 30, naehe: 60, paar: -12, zeit: 150, kind: 'partner', merke: 'loewe' }, ende: 'gut' },
    rotterdam: { text: 'Du sitzt im falschen Flugzeug. Rotterdam ist auch schön. Der Löwe liegt, als du heimkommst, im Fundbüro eures Flughafens. Er war nie weg. Du schon.', effekt: { ruhe: -8, naehe: 50, ich: 6, zeit: 60, kind: 'partner' }, ende: 'egal' },
    schleife: { text: '„Ihr Anruf ist uns wichtig.“ Seit einer Dreiviertelstunde. {kind} tanzt inzwischen zur Warteschleife. Es ist jetzt EUER Lied. Der Löwe kommt nach drei Wochen zurück. Er hat einen Aufkleber und spricht nicht darüber.', effekt: { ruhe: -12, naehe: 35, zeit: 45 }, ende: 'egal' } } },

  { id: 'umtausch', titel: 'Umtausch ohne Kassenzettel', satz: '„Wir bringen es zurück. Ich nehm lieber ein Kaninchen.“', icon: 'geld', ausloeser: 'zeit', vorrat: true, unmoeglich: true, zweit: true, ab: 7, bis: 12, um: '10:30', szenen: {
    start: { text: '{kind} hat {baby} eine Schleife umgebunden und ein Preisschild: 2 Euro. „Ich hab es mir überlegt. Wir bringen es zurück. Ich nehm lieber ein Kaninchen.“ Der Ton ist sachlich. Die Entscheidung ist gefallen.', optionen: [
      { text: 'Mitspielen: auf zur Umtauschkasse', absurd: true, dann: 'weg' },
      { text: 'Die Garantiebedingungen vorlesen', probe: ['buerokratie', 5], dann: 'garantie', sonst: 'weg' },
      { text: 'Nicht reden. {kind} einfach lange festhalten', probe: ['beruhigen', 5], dann: 'halten', sonst: 'weg' } ] },
    garantie: { text: '„Umtausch ausgeschlossen. Lacht ab Woche acht. Wird später Komplize.“ – „Komplize wobei?“ – „Bei allem.“ {kind} nimmt das Preisschild ab. Und malt eine Null dazu: 20 Euro.', effekt: { naehe: 50, ruhe: 14, kxp: { geduld: 3 } }, ende: 'gut' },
    halten: { text: 'Nach einer Weile, in deinen Pullover: „Hast du mich noch genauso viel lieb?“ Da ist es. Darum ging es. Du sagst ja, und noch mal ja, und dann so lange ja, bis {kind} lacht.', effekt: { naehe: 90, ruhe: 14, ich: 8, kxp: { mut: 3 } }, ende: 'gut' },
    weg: { gehe: 'supermarkt', hinweis: 'Zur Umtauschkasse. {baby} zurückgeben', dann: 'kasse' },
    kasse: { text: 'Die Kassiererin beugt sich über {baby}. {baby} greift ihren Finger. „Was fehlt dem Artikel denn?“ – „Es ist LAUT“, sagt {kind}. „Und alle gucken es an.“', optionen: [
      { text: 'Der Kassiererin zuzwinkern', probe: ['charme', 4], dann: 'gesucht', sonst: 'verkauft' },
      { text: '{kind} selbst die Vorteile aufzählen lassen', probe: ['verhandeln', 5], dann: 'vorteile', sonst: 'verkauft' } ] },
    gesucht: { text: '„Oh, das Modell ist sehr gefragt! Draußen warten schon drei Familien.“ {kind} stellt sich sofort vor den Kinderwagen. „DAS IST UNSERS.“', effekt: { naehe: 60, ruhe: 16, freunde: 6, zeit: 15 }, ende: 'gut' },
    vorteile: { text: '„Es ist klein. Es ist warm. Es riecht nach Brötchen. Es mag mich am meisten.“ {kind} macht eine Pause. Eine sehr lange. „Ich behalte es.“', effekt: { naehe: 70, ruhe: 14, ich: 10, zeit: 15, kxp: { selbst: 2 } }, ende: 'gut' },
    verkauft: { text: 'Eine ältere Dame zückt ihr Portemonnaie. „Zwei Euro? Da nehm ich zwei.“ {kind} rennt. Mit Kinderwagen. Du hinterher. Ihr haltet erst zu Hause an. Außer Atem und vollzählig.', effekt: { naehe: 50, ruhe: -5, luft: 30, zeit: 20 }, ende: 'egal' } } },

  { id: 'schule_heute', titel: 'Ich geh heute in die Schule', satz: '„Ich geh heute in die Schule.“', icon: 'schule', ausloeser: 'zeit', vorrat: true, unmoeglich: true, ab: 10, bis: 12, um: '08:00', szenen: {
    start: { text: '{kind} steht im Flur, Rucksack auf, Brotdose drin, Haare selbst gekämmt. „Ich geh heute in die Schule.“ – „Das ist erst nächstes Jahr.“ – „Ich hab mich aber schon ANGEZOGEN.“ Ein starkes Argument.', optionen: [
      { text: 'Na gut. Gucken kostet nichts.', dann: 'weg' },
      { text: 'Schule am Küchentisch. Mit Klingel.', probe: ['erzaehlen', 5], dann: 'kueche', sonst: 'weg' } ] },
    kueche: { text: 'Erste Stunde: Buchstabe K. Zweite Stunde: Pause. Dritte Stunde: Pause. {kind} hebt die Hand: „{w:Frau Lehrerin|Herr Lehrer}, darf ich dich lieb haben?“ Steht nicht im Lehrplan. Genehmigt.', effekt: { naehe: 65, ich: 12, ruhe: 8, zeit: 40, kxp: { selbst: 2 } }, ende: 'gut' },
    weg: { gehe: 'schule', hinweis: 'Zur Grundschule. Nur gucken', dann: 'flur' },
    flur: { text: 'Es klingelt. Der Flur leert sich. Du drehst dich um, um {kind} zu sagen, dass ihr jetzt geht. Da ist kein {kind}. In Klasse 1b sitzt ein sehr kleines Kind in der ersten Reihe. Es meldet sich.', optionen: [
      { text: 'Geduckt reinkriechen und es holen', spiel: { art: 'schleichen', schwer: 1 }, skill: 'einschlafen', absurd: true, dann: 'gekrochen', sonst: 'vertretung' },
      { text: 'Anklopfen und sich als Schulrat ausgeben', probe: ['haltung', 6], absurd: true, dann: 'schulrat', sonst: 'vertretung' },
      { text: 'Die Lehrerin mit den Augen um fünf Minuten bitten', probe: ['charme', 4], dann: 'fuenf', sonst: 'vertretung' } ] },
    gekrochen: { text: 'Zwischen 48 Beinen durch. Du tippst {kind} an. Es flüstert: „Pscht. Wir haben gerade Mathe.“ Du bleibst unter dem Tisch sitzen. Sieben plus fünf. Du kommst nicht drauf.', effekt: { naehe: 45, ich: 10, ruhe: 4, zeit: 30 }, ende: 'gut' },
    schulrat: { text: 'Die ganze Klasse steht auf: „Gu-ten Mor-gen!“ Du lobst die Topfpflanze, notierst „sehr gut“ und verlässt den Raum mit einem Kind mehr als vorher. Niemand stellt Fragen. Autorität ist Haltung und Klemmbrett.', effekt: { ich: 24, naehe: 40, ruhe: 8, zeit: 20, merke: 'schulrat' }, ende: 'gut' },
    fuenf: { text: '{kind} darf seinen Namen an die Tafel schreiben. Zwei Buchstaben sind spiegelverkehrt. 24 Kinder klatschen. Auf dem Heimweg sagt es nichts. Es ist nur ein bisschen größer.', effekt: { naehe: 60, freunde: 8, ich: 12, zeit: 25, kxp: { mut: 4 } }, ende: 'gut' },
    vertretung: { text: '„Ah, die Vertretung!“ Die Rektorin drückt dir die Kreide in die Hand und ist weg. Du unterrichtest 25 Kinder. Das Thema: Wie faltet man ein Spannbettlaken? Es gibt keine Antwort. Es gab noch nie eine.', effekt: { ruhe: -8, ich: 8, naehe: 30, zeit: 45, xp: { nerven: 3 } }, ende: 'egal' } } },

  { id: 'zahn_weg', titel: 'Der Zahn ist noch drin', satz: '„Der Zahn ist im Bauch. Hol ihn raus.“', icon: 'zahn', ausloeser: 'aktion:kochen', vorrat: true, unmoeglich: true, ab: 11, bis: 13, um: '11:30', szenen: {
    start: { text: 'Der erste Wackelzahn ist draußen! Wo? „Im Brot.“ Und das Brot? {kind} zeigt auf seinen Bauch. Dann fällt es ihm ein: die ZAHNFEE. Ohne Zahn kein Besuch. „Hol ihn raus.“ – „Das geht nicht.“ – „Dann WARTEN WIR.“', effekt: { naehe: -25 }, optionen: [
      { text: 'Der Zahnfee einen Brief schreiben. Amtlich.', probe: ['buerokratie', 4], absurd: true, dann: 'brief', sonst: 'zweifel' },
      { text: 'Einen Ersatzzahn aus Salzteig backen', probe: ['basteln', 5], dann: 'salzteig', sonst: 'zweifel' },
      { text: 'Zur Kinderärztin: Zahn bescheinigen lassen', absurd: true, dann: 'weg' } ] },
    brief: { text: '„Hiermit bestätigen wir den Verlust von Zahn 71 auf dem Dienstweg.“ Zwei Zeugen, ein Abdruck vom Daumen. Die Fee antwortet noch am selben Tag, in Glitzer: „Akte geschlossen. Mein Beileid an das Brot.“', effekt: { naehe: 65, ruhe: 10, geld: -2, xp: { buerokratie: 2 } }, ende: 'gut' },
    salzteig: { text: 'Er ist so groß wie ein Brötchen. {kind} legt ihn unters Kissen und macht probehalber die Augen zu, sehr schräg. Die Fee hinterlässt eine Münze und eine Notiz: „WOW.“', effekt: { naehe: 60, ich: 10, geld: -2, zeit: 30 }, ende: 'gut' },
    weg: { gehe: 'kinderarzt', hinweis: 'Zur Kinderärztin. Wegen eines Zahns im Bauch', dann: 'praxis' },
    praxis: { text: 'Die Ärztin setzt das Stethoskop an {kind}s Bauch. Sie lauscht. Sie hebt die Augenbrauen. „Ich höre ihn. Er putzt sich gerade.“', optionen: [
      { text: 'Um ein Attest für die Zahnfee bitten', probe: ['charme', 3], dann: 'attest', sonst: 'zweifel' },
      { text: 'Fragen, ob man ihn röntgen kann. Für das Album', probe: ['medizin', 6], dann: 'bild', sonst: 'zweifel' } ] },
    attest: { text: '„Zahn vorhanden, derzeit unterwegs.“ Mit Stempel. {kind} trägt das Attest wie eine Urkunde nach Hause. Das mit dem Warten hat sich erledigt. Zum Glück. Zum großen, großen Glück.', effekt: { naehe: 60, ruhe: 16, geld: -2, zeit: 20 }, ende: 'gut' },
    bild: { text: 'Sie schüttelt den Kopf und malt stattdessen ein Bild: {kind} von innen, mit Brot, Zahn und einem sehr überraschten Magen. Es hängt jetzt gerahmt im Flur. Besuch bleibt davor stehen.', effekt: { naehe: 60, ich: 12, ruhe: 8, zeit: 20, xp: { medizin: 2 } }, ende: 'gut' },
    zweifel: { text: '„Und wenn sie nicht kommt?“ Ihr legt vorsorglich einen Zettel unters Kissen. Kaum schaut {kind} weg, schleichst du mit einer Münze los, trittst auf einen Baustein und schreist sehr, sehr leise. Dann strahlt {kind}. Mit Lücke. Es ist das schönste Lächeln der Welt.', effekt: { naehe: 60, schlaf: -8, geld: -2, ruhe: 4 }, ende: 'gut' } } },
];
