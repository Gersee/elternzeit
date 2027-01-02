// Das Nachspiel: Jede absurde Situation (unmoeglich: true) holt dich später am selben Tag noch einmal ein. Alles hat Folgen.
// Quest-ID → { Endszene: [Text, Wirkung], sonst: [Text, Wirkung] }. „sonst“ gilt für jeden Ausgang ohne eigenen Eintrag und muss deshalb zu allen passen.
// Kommt frühestens nach regeln.nach Minuten, spätestens vor dem Schlafengehen. Darum: keine Uhrzeiten, kein Ortswechsel, und das Kind muss nicht wach sein.
// Platzhalter und Wirkungen wie in quests/index.js.
export const regeln = { nach: [90, 170], titel: 'Das Nachspiel' };

export default {
  // ---- Himmel und Verkehr
  sonne_aus: {
    wiederan: ['Eilmeldung: „Kurze Sonnenstörung. Die Stadtwerke sprechen von einem Wackelkontakt.“ Wachtmeisterin Brandt ruft an, rein privat: Ob du zufällig etwas über eine Haarnadel im Rathauskeller weißt? Du weißt nichts. Im Hintergrund ruft es: „WIR HABEN SIE ABER WIEDER ANGEMACHT!“', { ruhe: -8, ich: 10 }],
    bleibtaus: ['Die Folgen: Sämtliche Hähne der Stadt haben gekündigt. Der Solarpark schickt eine Rechnung, adressiert an „die Person mit dem müden Kind“. Dafür schreiben dir elf fremde Eltern: „Danke. Können Sie das am Sonntag wieder machen?“', { geld: -25, freunde: 16 }],
    springbrunnen: ['Das Rathaus bedankt sich für die „spontanen Wasserspiele“ und möchte wissen, wer sie bestellt hat. Die Pfütze reicht bis zum Bäcker. Dort schwimmt jetzt eine Ente und wird bedient.', { geld: -10, luft: 15 }],
    laufen: ['{kind} hat die Sonnenbrille den Rest des Tages nicht abgesetzt. Auch nicht im Flur. Es gibt jetzt eine Beule am Türrahmen und den Satz: „Die Tür hat mich geblendet.“', { ruhe: -4, naehe: 20 }],
    alu: ['Die Alufolie ist alle. Am Fenster klebt ein Zettel der Hausverwaltung: „Bitte keine Raumfahrt.“ Und der Empfang im ganzen Haus ist weg. Dafür ist es drinnen angenehm kühl.', { geld: -4, freunde: -4 }],
    sonst: ['Später ist die Sonne weg. Ganz von allein. {kind} nimmt das als Erledigung zur Kenntnis und gibt dir eine Liste mit: Wind leiser, Regen wärmer, Donnerstag kürzer.', { naehe: 20, ich: 4 }],
  },
  mond: {
    geholt: ['Der Küstenschutz ist am Telefon. Die Flut ist heute ausgefallen, und an der Nordsee stehen viertausend Urlauber ratlos im Schlick. Außerdem hänge der Mond schief. „Das Meer läuft jetzt nach links.“ Du versprichst, ihn morgen gerade zu rücken.', { ruhe: -8, ich: 14, freunde: 4 }],
    becken: ['Niemand hat das Waschbecken geleert. Der Mond könnte ja noch drin sein. Die ganze Familie putzt sich die Zähne jetzt in der Badewanne.', { ruhe: -3, naehe: 25 }],
    esa: ['Eine Mail aus Darmstadt: „Leihschein Nr. 1, Gegenstand: Mond. Bitte pünktlich zurückgeben.“ Im Anhang: ein Foto der ganzen Nachtschicht, winkend. Du druckst beides aus.', { ich: 12, naehe: 15 }],
    sonst: ['Der Mond scheint. {kind} hat einen Zettel ans Fenster gehängt, sehr krakelig, mit einem Kreis und einem Pfeil nach unten. Du nimmst an, es ist eine Einladung.', { naehe: 25 }],
  },
  mond_folgt: {
    falle: ['Er folgt euch nicht mehr. Er wartet jetzt vor dem Küchenfenster, wie ein Hund vor dem Supermarkt. {kind} schiebt ihm eine Scheibe Käse aufs Fensterbrett. Morgen wird eine Ecke fehlen. Du weißt nicht, von wem.', { naehe: 25, ruhe: 4 }],
    abstand: ['Widerspruch eingelegt. Der Mond lässt ausrichten, er sei zuerst da gewesen. {kind} prüft das Schreiben, in dem nichts steht, weil du es gerade erst schreibst. „Abgelehnt“, sagt es.', { xp: { buerokratie: 1 }, naehe: 15, ich: 6 }],
    schutz: ['Frau Brandt hat einen Bericht geschrieben: „Verdächtiger rund, blass, kooperiert nicht.“ In der Wache hängt jetzt ein Foto. Er war schon letzte Woche auf fast allen Überwachungsvideos.', { freunde: 8 }],
    sonst: ['Ihr habt euren Ruf weg. Die Nachbarin fragt, ob ihr „auch von dem da oben verfolgt werdet“. Sie geht seit 1987 nur noch im Zickzack nach Hause.', { freunde: 8, ruhe: -2 }],
  },
  ampel_gruen: {
    probe: ['Die vier Sekunden haben Folgen: 31 Hupen, zwei neue Bekanntschaften, ein Kuchen, der jetzt an einer Windschutzscheibe lebt. Das Rathaus bedankt sich für die „wertvollen Erkenntnisse“ und löscht deine Nummer.', { ruhe: -6, freunde: -4, ich: 8 }],
    uebrig: ['{partner} war im Dunkeln auf dem Weg zum Klo und ist auf die Ampel getroffen. Sie war grün. {p:Sie|Er} ist gegangen. Es war der Wäschekorb. Die Ampel trifft keine Schuld.', { paar: -5, ich: 6 }],
    zauber: ['Dein Zauberruf hat sich herumgesprochen. An der nächsten Kreuzung stehen vier Kinder und schauen dich erwartungsvoll an. Dann die Eltern. Dann ein Busfahrer. Du hast jetzt Verantwortung.', { freunde: 10, ruhe: -5 }],
    sonst: ['{kind} regelt den Verkehr nun zu Hause. Wer in die Küche will, braucht Grün. Grün ist gerade aus.', { ruhe: -4, hunger: -8, naehe: 15 }],
  },
  laternen_an: {
    kasten: ['Aus dem All, heißt es, sei die Stadt heute kurz heller gewesen als Paris. Die Stromrechnung geht an alle. Im Bus schimpft ein Herr über „diese Hooligans“. {kind} schaut aus dem Fenster und summt.', { geld: -15, ich: 14, freunde: -4 }],
    kurzschluss: ['Beim Friseur sitzt noch immer jemand mit halbem Haarschnitt. In der Bäckerei gab es die Sahnetorte umsonst, bevor sie warm wurde. Du hast zwei Feinde und neunzehn Freunde gewonnen.', { freunde: 10, ruhe: -6 }],
    stadtwerke: ['Die Stadtwerke rufen zurück. Ob ihr sie wieder ausmachen dürft. Die Person am Telefon fragt nicht dich. {kind} überlegt lange und erteilt die Freigabe.', { naehe: 25, ich: 6 }],
    umbau: ['Die Batterien sind leer. Siebzehn Passanten haben heute unter der dunklen Lampe gestanden und auf eure gewartet. Jemand hat Ersatzbatterien danebengelegt. Die falsche Größe. Es zählt trotzdem.', { freunde: 10, geld: -4 }],
    sonst: ['Am Laternenmast hängt ein gemaltes Schild: ein Mensch, eine Lampe, viele Ausrufezeichen. Die Stadt deutet es als Bürgerantrag. Es gibt ein Aktenzeichen.', { freunde: 6, naehe: 12 }],
  },
  stau_bitte: {
    selbst: ['Im Radio: „Zwei Kilometer Stau. Die Ursache ist unklar.“ {kind} ruft: „DAS WAREN WIR!“ Kollegin Meier schreibt: „Steckte heute ewig fest. Irgendein Idiot.“ Du schickst ein Herz zurück. Ein sehr kleines.', { freunde: -8, ich: 10, ruhe: -4 }],
    flur: ['Der Flur ist noch immer dicht. {partner} hat sich eine Umleitung durchs Schlafzimmer gebaut und dabei den Saugroboter gerammt. Blechschaden. Ihr tauscht Versicherungsdaten aus.', { paar: -3, ruhe: -3, naehe: 15 }],
    gefunden: ['Der Lastwagenfahrer hat gewonnen: {kind} zieht bei jeder Gelegenheit an einer unsichtbaren Schnur und macht „TÖÖÖÖT“. In der Wohnung. Im Treppenhaus. Direkt an deinem Ohr.', { ruhe: -6, naehe: 20 }],
    sonst: ['{kind} erzählt allen, dass heute Stau war. Oder fast. Oder dass keiner war, als man einen brauchte. Drei Erwachsene sagen dazu: „Kenn ich.“', { freunde: 8 }],
  },
  china: {
    angekommen: ['Das Loch ist noch offen. Auf dem Spielplatz ist ein zweiter Vater aufgetaucht, mit Tochter und Keks, und fragt höflich nach dem Klo. Ihr zeigt es ihm. Zwischen euren Sandkästen gibt es jetzt regelmäßigen Verkehr, und niemand hat den Zoll informiert.', { freunde: 20, ich: 8 }],
    schicht: ['Die Stadt hat ein Flatterband um euer Loch gezogen und ein Schild aufgestellt: „Hier entsteht etwas.“ Keiner weiß, was. Im Gemeinderat wird bereits über die Eröffnung gestritten.', { freunde: 10, luft: 10 }],
    papiere: ['{kind} lässt niemanden mehr ohne Pass ins Bad. {partner} wurde zweimal abgewiesen, das Foto sei zu alt. Ihr müsst einen neuen Termin beantragen.', { paar: 3, ruhe: -4 }],
    sonst: ['{kind} verabschiedet sich von allen, denn morgen geht es nach China. Die Nachbarin weint ein bisschen und bestellt Tee. Du hast jetzt eine Lieferverpflichtung.', { freunde: 8, geld: -4 }],
  },
  bus_fernseher: {
    eingestiegen: ['Der Fernseher läuft noch. In der Wiederholung seid ihr deutlich zu sehen, hinten links. Deine Mutter ruft an: „Ich hab euch im Fernsehen gesehen. Warst du beim Friseur?“ Außerdem kommt die Rechnung: zweimal Schwarzfahren, Kurzstrecke.', { geld: -12, freunde: 12, ich: 8 }],
    firma: ['Die Linie 7 hält seitdem immer vor eurem Haus. Es wurde so in den Fahrplan übernommen. Die Haltestelle heißt „{kind}“. Um fünf Uhr früh hupt es zweimal, zur Begrüßung.', { schlaf: -6, ich: 14, freunde: 8 }],
    karton: ['Die Sendung wurde verlängert. Alle paar Minuten ruft es aus dem Karton: „ICH BIN IM FERNSEHEN!“ Wer wegschaut, zahlt Gebühren. Du hast schon zwei Kekse überwiesen.', { ruhe: -4, naehe: 20 }],
    sonst: ['{kind} winkt dem Fernseher zum Abschied. Der Busfahrer schaut kurz her. Nur ganz kurz. Du sagst niemandem etwas davon.', { ruhe: -2, naehe: 15 }],
  },
  // ---- Essen
  banane: {
    gips: ['Visite. Die Patientin ist braun geworden. {kind} fragt, wann sie nach Hause darf. Du sagst das mit dem Bananenbrot so behutsam, wie man so etwas sagen kann. Es wird eine schöne Trauerfeier. Mit Zimt.', { hunger: 20, naehe: 20 }],
    zwilling: ['Im Elternchat: 43 neue Nachrichten. Alle brauchen bis morgen eine Zwillingsbanane. Der Supermarkt ist leer gekauft. Jemand schreibt, das sei „schon ein bisschen viel Druck“. Gemeint bist du.', { freunde: -8, ich: 4 }],
    op: ['Das Nähgarn fehlte an anderer Stelle: {partner} steht mit einem losen Knopf im Flur. „Wo ist der Faden?“ – „In der Banane.“ {partner} nickt. Hier wundert sich niemand mehr.', { paar: 3, ruhe: -2 }],
    sonst: ['In deiner Jackentasche: eine halbe Banane. Du weißt nicht, seit wann. Der Schlüssel hat es auch erst jetzt gemerkt.', { ruhe: -4 }],
  },
  schale_dran: {
    rueckwaerts: ['Das Zurückspulen hat Nebenwirkungen. {kind} sagt „thcaN etuG“ und möchte das Mittagessen noch einmal von hinten. Auch {partner} geht jetzt rückwärts ins Bad. Es greift um sich.', { ruhe: -3, paar: 3, naehe: 15 }],
    tausch: ['Du hattest zwei Mandarinen unter dem Tisch im Mund und eine in der Hosentasche. Die in der Hosentasche hast du vergessen. Dann hast du dich gesetzt.', { ruhe: -5, ich: -4 }],
    verzeihung: ['{partner} hat ungefragt das Licht ausgemacht. {kind} legt {p:ihr|ihm} die Hand auf den Arm: „Nächstes Mal fragst du.“ Genau dein Ton. Du weißt nicht, ob du stolz bist oder erschrocken.', { naehe: 25, paar: 4 }],
    sonst: ['Der Klebestreifen hängt noch am Ärmel, der Saft noch im Auge. In der Küche liegen jetzt fünf ungeschälte Mandarinen mit einem Zettel: ein Kringel mit Händen dran. Du verstehst: nicht anfassen.', { ruhe: -3, naehe: 12 }],
  },
  essen_zurueck: {
    rueckruf: ['Der Rückruf zeigt Wirkung: Beim Wickeln oder auf dem Topf erscheint die gesamte Charge. {kind} betrachtet sie enttäuscht. „Die sehen anders aus.“ Die Reklamation wird wegen starker Gebrauchsspuren abgelehnt.', { windel: -20, ruhe: -3, naehe: 15 }],
    zuviel: ['{kind} hat beschlossen, nie wieder zu kauen, damit die Nudeln nichts merken. Es gibt Suppe. Durch einen Strohhalm. Mit gesenktem Blick.', { hunger: -15, ruhe: -6 }],
    reise: ['{kind} hat eine Landkarte gemalt und der Oma am Telefon die Strecke erklärt, mit allen Haltestellen. Auch der Endstation. Oma war gerade beim Essen.', { freunde: -4, ich: 8, naehe: 15 }],
    sonst: ['Ein lautes Gluckern, mitten in die Stille. „Die Nudeln“, sagt {kind} ehrfürchtig. Es war deiner. Er will auch etwas zurück. Ihr esst zusammen die Reste.', { hunger: 18, naehe: 15 }],
  },
  abbiss: {
    eingebaut: ['Der Ruf deiner Werkstatt verbreitet sich. Auf dem Küchentisch liegen: ein halbes Brot, ein angebissener Apfel und ein Käse mit Zahnabdruck von {partner}. Alle mit Zettel. „Bitte bis morgen.“', { ruhe: -4, ich: 8, paar: 3 }],
    abdruck: ['Die Ermittlungen gehen weiter. {kind} vergleicht jetzt alle Bissspuren im Haus. Am Abend legt es dir ein Stück Schokolade vor, von ganz hinten im Schrank. „Das warst DU.“ Die Beweislage ist erdrückend.', { ruhe: -5, naehe: 18 }],
    mond: ['{kind} hat den Kalender umgestellt. Heute war Vollmond, Halbmond und Neumond. Damit ist der Monat um. Es fragt, ob es jetzt Taschengeld gibt.', { geld: -2, naehe: 18 }],
    sonst: ['Krümel. Auf dem Tisch, unter dem Tisch, in deinem linken Strumpf. Eine Ameise trägt einen davon quer durch die Küche. Er ist rund. {kind} nickt ihr zu.', { ruhe: -3, naehe: 10 }],
  },
  kraeuter: {
    geklebt: ['Die geklebte Petersilie hat den Gärtner von gegenüber überzeugt. Er möchte wissen, welcher Dünger. Du sagst: Alleskleber. Er schreibt mit. Es ist zu spät, um das noch aufzuhalten.', { freunde: 8, ruhe: -3 }],
    friseur: ['{kind} hat den Salon erweitert. Der Basilikum trägt jetzt kurz, der Schnittlauch Glatze, und die Katze von Frau Schröder hatte großes Glück.', { ruhe: -5, naehe: 15 }],
    waechst: ['{kind} bittet um Ruhe. In der Küche wird gewachsen. Ihr flüstert, ihr schleicht, ihr kocht ohne Dunstabzug. Der Stängel hat es gut bei euch.', { ruhe: 6, naehe: 15 }],
    sonst: ['Du findest etwas Grünes im Haar. Dann im Ohr. Die Kassiererin hat heute besonders lange gelächelt. Jetzt weißt du, warum.', { ruhe: -3, ich: -3 }],
  },
  unsichtbarer_apfel: {
    leiter: ['Die Leiter steht noch auf dem Gehweg, an nichts gelehnt. Drei Leute sind inzwischen hinaufgestiegen. Einer behauptet, oben hänge noch einer. Er hat ihn gesehen.', { freunde: 10, ich: 6 }],
    piep: ['Auf dem Kassenzettel steht: „1 Apfel, unsichtbar, 0,00 Euro.“ Darunter: „Sie haben heute 1 Treuepunkt gesammelt.“ {kind} bewahrt den Zettel auf. Er ist ja das Einzige, was man sieht.', { naehe: 20, ich: 4 }],
    storno: ['Der Supermarkt hat eine neue Regel ausgehängt: „Bitte keine unsichtbaren Waren aufs Band legen.“ Jemand hat darunter geschrieben: „Woher wollen Sie das wissen?“ Es ist die Handschrift der Kassiererin.', { freunde: 8 }],
    sonst: ['Herr Yilmaz klingelt. Er hält die leere Hand auf. „Für das Kind. Frisch gepflückt.“ {kind} nimmt ihn, reibt ihn am Pulli blank und beißt hinein. Man hört es knacken. Doch. Man hört es.', { naehe: 20, freunde: 10 }],
  },
  eis_kalt: {
    muetze: ['Die Puppe friert. {kind} hat ihr die Mütze zurückgegeben, mit Vanille. Die Puppe klebt am Sofa. Das Sofa klebt an {partner}.', { ruhe: -4, paar: -2, naehe: 12 }],
    fieber: ['Im Tiefkühlfach liegt jetzt die halbe Küche, „zum Gesundwerden“: zwei Kartoffeln, die Fernbedienung, ein Hausschuh. Der Hausschuh ist stabil.', { ruhe: -3, ich: 6 }],
    erfindung: ['Der Andrang im Café ist gewaltig. „Gelato caldo“, sagt der Besitzer, „mein Großvater dreht sich im Grab, aber vor Freude.“ Er schickt dir einen Gutschein. Und die Bitte, nichts weiter zu erfinden.', { geld: 8, freunde: 10 }],
    rauswurf: ['Auf der Tafel vor dem Café steht: „Eis. KALT. Keine Diskussion.“ {kind} lässt sich das vorlesen und sagt: „Der war auch mal klein.“', { freunde: -4, naehe: 15 }],
    sonst: ['Dein Ärmel steht von allein. Darin: Vanille, drei Tropfen Stolz und eine Wespe, die das Ganze für ein Angebot hält.', { ruhe: -5 }],
  },
  kaese_loecher: {
    teller: ['{partner} hat den leeren Teller abgewaschen. „DA WAREN DIE LÖCHER DRAUF!“ Stille. {partner} schaut dich an. Du schüttelst langsam den Kopf. {p:Sie|Er} wird sie ersetzen müssen.', { paar: -3, naehe: 15, ruhe: -3 }],
    kulanz: ['Die Käsefrau grüßt jetzt mit Vornamen. Sie hat euch etwas zurückgelegt, in Papier, sehr leicht. „Ein besonders schönes“, sagt sie. {kind} hält es den ganzen Heimweg mit beiden Händen.', { freunde: 10, naehe: 20 }],
    netto: ['Die Bewegung hat einen Namen: „Ehrliches Loch e. V.“ Du bist, ohne gefragt worden zu sein, Kassenwart. Die erste Sitzung dauert drei Stunden. Es gibt Schnittchen, ohne alles.', { freunde: 12, ruhe: -6 }],
    geluftet: ['Zwölf Löcher liegen einem im Magen wie nichts. Du rülpst, lange und hohl, mit Echo. {kind} ist beeindruckt: „Da war eins.“', { ich: 6, naehe: 18, paar: -2 }],
    sonst: ['{kind} untersucht jetzt alles auf Löcher. Nudelsieb: durchgefallen. Socken von {partner}: durchgefallen. Bagel: Rücksprache mit der Behörde, das bist du.', { ruhe: -3, naehe: 12 }],
  },
  sternchennudeln: {
    fabrik: ['Ein Lastwagen parkt rückwärts ein. „Die Nudeln für das Kind.“ Vier Paletten. Sterne. Ihr habt jetzt bis ungefähr zur Volljährigkeit Sterne. {kind} probiert einen und sagt: „Ich mag eigentlich lieber Monde.“', { hunger: 20, ruhe: -10, freunde: 6 }],
    geschnitzt: ['Du hast Blasen an der Messerhand und träumst im Stehen von Zacken. Im Abfluss sammelt sich ein kleines Universum aus Nudelresten. Der Klempner nennt es „Kunst“ und 60 Euro.', { geld: -60, ich: 4 }],
    sonst: ['Auf dem Küchenboden klebt eine einzige Nudel. Ein Stern. Die ganze Familie steht im Kreis und überlegt, wer sie aufhebt. Niemand hat das Recht dazu.', { ruhe: -2, naehe: 12 }],
  },
  // ---- Körper und Würde
  haeufchen: {
    zurueck: ['Die Brotdose. {partner} hat Hunger. {partner} öffnet den Kühlschrank. Du rufst „NEIN“ in einer Sprache, die es nicht gibt. Ihr esst heute auswärts. Die Gummistiefel bleiben draußen, du vorerst auch.', { paar: -8, geld: -25, hunger: 15 }],
    knete: ['{partner} hat es dreimal gewaschen, bevor {p:sie|er} merkte, dass es Knete ist. {p:Sie|Er} sagt nichts. {p:Sie|Er} sagt so laut nichts, dass es die Nachbarn hören.', { paar: -6, ich: 8 }],
    klaerwerk: ['Post vom Klärwerk: eine Urkunde für „besondere Verdienste“ und eine Einladung zum Tag der offenen Tür. {kind} zieht sich dafür schön an. Es möchte vielleicht jemanden wiedersehen.', { naehe: 20, freunde: 6 }],
    sonst: ['{kind} winkt auch fremden Spülungen hinterher. Auf der Kundentoilette, durch die Trennwand, sehr herzlich: „GUTE REISE!“ Die Person nebenan bedankt sich.', { ruhe: -4, freunde: 4, naehe: 12 }],
  },
  popel: {
    museum: ['Das Museum wächst. Neu in der Sammlung: ein Zehennagel, ein Fussel „aus der frühen Zeit“ und etwas, das selbst die Museumsleitung nicht benennen kann. Besucher werden gebeten, vor dem Essen zu kommen.', { ruhe: -4, ich: 6, freunde: -3 }],
    ersatz: ['{kind} erzählt beim Bäcker, in voller Lautstärke, dass deiner größer war. Die Schlange dreht sich um. Alle schauen dir auf die Nase. Du kaufst vier Brötchen und deine Würde zurück, beides vom Vortag.', { geld: -3, freunde: -6, naehe: 12 }],
    urteil: ['Das Urteil hat eine Lücke. {kind} hat sie gefunden, sie ist in der Nase von {partner}. Ihr geht in Revision.', { paar: 3, ruhe: -3 }],
    sonst: ['Du greifst unter die Tischkante, um den Stuhl heranzuziehen. Dort ist das Archiv. Es reicht weit zurück.', { ruhe: -6, xp: { flecken: 1 } }],
  },
  zahn_weg: {
    brief: ['Antwort der Zahnfee, Abteilung Sonderfälle: genehmigt. Beigelegt ist ein Umschlag mit der Aufschrift „Falls er doch noch kommt“. Und eine Pinzette. Du beschließt, diesen Brief zu verlieren.', { naehe: 15, geld: -2, ruhe: -2 }],
    attest: ['Die Praxis ruft an. Seit heute stehen fünf Kinder im Wartezimmer und verlangen ein Attest über verschluckte Dinge. Einer hat „einen Dienstag“ angegeben. Man bittet dich, das nicht herumzuerzählen.', { freunde: 6, ruhe: -3 }],
    sonst: ['{kind} hat ab sofort eine Lücke und pfeift hindurch. Es kann nur einen Ton. Es ist ein hoher Ton. Der Hund von gegenüber steht vor der Tür und möchte wissen, was los ist.', { ruhe: -6, naehe: 15 }],
  },
  // ---- Dinge
  kuscheltier: {
    happy: ['Die Kitaleitung schreibt: „Herr Möhrle wurde heute außerhalb der Öffnungszeiten abgeholt. Bitte künftig in die Liste eintragen.“ Darunter ein Foto von deinem Schuhabdruck im Beet. Jemand hat ein kleines Schild danebengesteckt: „Liebe.“', { ruhe: -4, ich: 12, freunde: 6 }],
    party: ['Die Lüge braucht jetzt Beweise. Du schreibst die Kita an: Herr Möhrle benötigt bis morgen früh Partyhut, Konfetti und ein müdes Gesicht. Antwort: „Hängt schon. Wir machen das jede Woche.“', { ruhe: 4, freunde: 8 }],
    socke: ['Der Onkel von Herrn Möhrle ist aus deiner letzten heilen Socke. Die andere liegt allein im Schrank und fragt nach ihm. Du ziehst morgen Sandalen an. Mit Haltung.', { ich: -3, naehe: 15 }],
    sonst: ['Auf der Wache haben sie deine Haarnadel in eine Tüte gesteckt und beschriftet: „Beweisstück A, rührend.“ Du bekommst sie zurück, wenn {kind} volljährig ist.', { ich: 8, ruhe: -3 }],
  },
  gully: {
    deckel: ['Du hast geduscht. Zweimal. Der Besitzer des Eherings steht mit Blumen vor der Tür, umarmt dich und lässt sehr plötzlich wieder los. „Danke“, sagt er durch den Ärmel. Der Ring sitzt.', { freunde: 12, ich: 4, paar: -3 }],
    feuerwehr: ['Ein Umschlag von der Stadt: „Einsatz Finger, ein Löschzug, acht Kräfte.“ Es ist keine Rechnung. Es ist ein Gruppenfoto. Die Rechnung kommt separat.', { geld: -20, naehe: 20 }],
    sonst: ['{kind} prüft jeden Gully auf Bekannte. Die Strecke bis zum Bäcker hat neunzehn. Ihr wart lange unterwegs, und ein Herr hat Kleingeld neben euch gelegt.', { geld: 1, luft: 15, ruhe: -3 }],
  },
  ballon: {
    tower: ['Die Flugsicherung meldet sich: Günther wurde über Rotterdam gesichtet, Flughöhe stabil, Verhalten höflich. Zwei Linienmaschinen haben ihn vorgelassen. Man bittet, ihn künftig anzumelden.', { naehe: 20, ich: 8 }],
    ente: ['Auf eurem Fensterbrett sitzt die Ente. Sie schaut auf die Uhr, die ihr nicht habt. Du gibst ihr das gute Brot. Sie nickt. Das war die erste Rate.', { essen: -1, ruhe: -3, naehe: 10 }],
    held: ['Du hast Rinde an Stellen, an denen keine Rinde sein sollte. {partner} zieht dir mit der Pinzette den Ruhm aus dem Rücken. Günther hängt an der Lampe und schaut zu.', { paar: 8, schlaf: -4 }],
    sonst: ['{kind} erklärt den Himmel zum Haustier. Wer draußen „Günther“ ruft, bekommt immer eine Antwort. Meistens Wind. Einmal einen anderen Günther, 61, mit Dackel.', { freunde: 8, naehe: 15 }],
  },
  rakete_muell: {
    rakete: ['Die Rakete riecht. Sie riecht durch zwei Türen. {kind} schläft mit ihr im Arm. Die Katze von Frau Schröder hat vor eurer Tür ein Lager aufgeschlagen und bringt Freunde mit.', { ruhe: -6, naehe: 20, freunde: -4 }],
    muellhelden: ['{kind} hat den Eltern der halben Straße erklärt, wie man Müll trennt. Mit Stichproben. Bei dir hat es drei Beanstandungen. Die Männer in Orange schicken ein Lob.', { ruhe: -3, freunde: 8 }],
    gestehen: ['Du wolltest den Karton im Flur wegwerfen und hast gefragt. Erst gefragt. {kind}: „Nein. Das ist ein Haus.“ Der Karton bleibt. Ihr habt jetzt vier Häuser im Flur.', { ruhe: -3, naehe: 22 }],
    sonst: ['Ab jetzt darf nichts mehr weggeworfen werden. Neben dem Mülleimer steht {kind} und kontrolliert. Die Eierschalen waren Helme, das Teesieb ist ein Satellit, und du hast gleich Anhörung.', { ruhe: -5, naehe: 12 }],
  },
  waschmaschine: {
    angezogen: ['Der Rücken. Deiner. Und im Keller suchen vier Nachbarn die Waschmaschine, denn es war, wie sich herausstellt, gar nicht eure. Du bringst sie zurück, mit Wal, mit Entschuldigung und mit einer Sackkarre, die jetzt auch beliebt ist.', { schlaf: -8, freunde: -6, ich: 6 }],
    geoeffnet: ['Die Maschine hat sich gemerkt, dass man sie öffnen kann. Sie tut es jetzt von selbst. Mitten in der Nacht, sagt die Anleitung, sei das „kein Grund zur Beunruhigung“. Der Pulli ist übrigens wieder schmutzig.', { ruhe: -6 }],
    ueberschwemmt: ['Es klingelt. Der Herr von unten, im Bademantel, mit Schirm. In seiner Küche regnet es, leicht nach Frühlingsfrische. „Der Boden war noch nie so sauber“, sagt er. Er sagt es ohne zu lächeln.', { geld: -30, freunde: -8 }],
    sonst: ['Der Pulli ist trocken. {kind} zieht ihn an, strahlt, umarmt dich und isst Tomatensoße. In dieser Reihenfolge. Die Maschine läuft wieder.', { naehe: 22, ruhe: -4 }],
  },
  hose_kurz: {
    anbau: ['Das Klebeband hält. Es hält so gut, dass {kind} nicht mehr aus der Hose kommt. Ihr habt eine Schere, ein ruhiges Gespräch und zehn Minuten gebraucht. Es sind jetzt wieder kurze Hosen. Sehr kurze.', { ruhe: -6, naehe: 12 }],
    gewachsen: ['{kind} misst alles nach. Auch dich. Du bist, laut Türrahmen, seit gestern geschrumpft. „Weil ich dir was wegnehme“, sagt es mitfühlend. Ganz falsch ist das nicht.', { naehe: 22, ich: 3 }],
    sonst: ['Vor der Haustür: drei Kinder in genau derselben Aufmachung. Ihre Eltern schauen dich an. So entsteht Mode, und so entstehen Feindschaften.', { freunde: -3, ich: 8 }],
  },
  badeanzug_nass: {
    regenzeug: ['Frau Schröder hat vom Balkon ein Foto gemacht. Die Zeitung hat es genommen. Überschrift: „Sicherheit geht vor.“ Ihr habt eine Anfrage von einem Hersteller für Ölzeug und eine von einem Arzt.', { freunde: 8, geld: 10, ruhe: -2 }],
    trocken: ['Irgendwer hat Wasser ins Becken gelassen. {kind} steht empört davor: „Wer hat das KAPUTT gemacht?“ Es war der Regen. Es folgt eine Beschwerde nach oben.', { naehe: 15, luft: 10 }],
    sonst: ['Der Badeanzug tropft. Auf den Boden, auf die Post, auf die Steuererklärung. Das Finanzamt wird Fragen haben. {kind} hat die Antwort: „Der hatte Durst.“', { ruhe: -5, naehe: 15 }],
  },
  loch_mitnehmen: {
    eimer: ['Jemand hat im Flur das Loch fallen lassen. {partner} ist hineingetreten. Man sieht nichts, aber {p:sie|er} humpelt. Aus Höflichkeit oder aus Überzeugung, das bleibt offen.', { paar: 4, ich: 8 }],
    abguss: ['Das umgedrehte Loch trocknet auf dem Esstisch. Gegessen wird heute drum herum. Es rieselt in die Butter. {kind}: „Das ist Lochsand. Der ist gut.“', { ruhe: -4, hunger: 8 }],
    dienst: ['{kind} möchte nur kurz nachsehen, ob es dem Loch gut geht. Ihr findet darin einen fremden Jungen, sehr zufrieden. {kind} nickt. „Es hat Arbeit.“', { naehe: 20, luft: 15 }],
    sonst: ['In deinen Schuhen ist genug Sand für ein neues. {kind} schüttet ihn aus, mitten ins Wohnzimmer, und fängt an zu graben. Darunter ist Teppich. Noch.', { ruhe: -5, naehe: 10 }],
  },
  frisbee: {
    schwerelos: ['Die Schwerkraft ist noch beleidigt. Dein Löffel fällt erst nach kurzem Zögern, und {partner} meldet einen Hausschuh an der Decke. Drei Physiker haben angerufen. Du hast gesagt, du hättest „nur mal gefragt“.', { ruhe: -4, ich: 14, paar: -2 }],
    schnur: ['Die Schnur hängt noch zwischen den Bäumen. Darin: ein Drachen, ein Hut und ein Jogger, der „kurz durchatmen“ wollte. Ihr macht alle drei los und entschuldigt euch in dieser Reihenfolge.', { freunde: -4, luft: 10 }],
    baum: ['Zum Frisbee in der Linde sind inzwischen ein Schuh, ein Stock und noch ein Frisbee gekommen. Alle geworfen, um es herunterzuholen. Ein Vater sitzt oben. Er möchte nicht darüber reden.', { freunde: 6, ruhe: -2 }],
    sonst: ['Dein rechter Arm meldet sich ab. Du rührst mit links, du winkst mit links, du trägst das Kind mit dem Kinn. „Morgen üben wir weiter“, sagt {kind}.', { schlaf: -4, ruhe: -3, naehe: 12 }],
  },
  // ---- Menschen und Tiere
  geburtstag_jetzt: {
    verlegt: ['Die Verlegung hat Folgen: {kind} ist jetzt laut Ausweis vier Monate älter als gestern. Die Krankenkasse gratuliert, das Kindergeld ist verwirrt, und Oma hat den echten Termin auch gebucht. Ihr feiert zweimal. Selbstverständlich.', { geld: -15, freunde: 10, naehe: 15 }],
    klingel: ['Der Mann mit dem Akkordeon ist noch da. Er kennt elf Strophen. Niemand weiß, wer ihn eingeladen hat. Er auch nicht.', { ruhe: -8, freunde: 8 }],
    urkunde: ['{kind} legt die Urkunde überall vor. Beim Bäcker gab es dafür ein Brötchen, in der Bücherei Hausverbot auf Probe. Im Rathaus wird an einer neuen Urkunde gearbeitet: „Hiermit wird bestätigt, dass jetzt Ruhe ist.“', { hunger: 10, ruhe: -3 }],
    sonst: ['{kind} hat eine Liste diktiert, was es morgen zum Geburtstag möchte. Morgen ist auch keiner. Der Punkt „Hubschrauber“ ist doppelt unterstrichen.', { ruhe: -4, naehe: 15 }],
  },
  nicht_auf_dem_foto: {
    zeitreise: ['Im Album haben sich Kleinigkeiten verändert. Auf dem Hochzeitsbild hält jemand mit Schokomund die Ringe. Auf deinem Abschlussfoto winkt es aus der dritten Reihe. Deine Mutter sagt: „Natürlich war das Kind dabei. Das war doch immer dabei.“', { naehe: 30, ich: 10, freunde: 6 }],
    gemalt: ['{kind} ergänzt jetzt alle Bilder, auf denen es fehlt. Die Großeltern, den Kalender, den Personalausweis von {partner}. Der Ausweis wird teuer.', { geld: -37, naehe: 15, paar: -2 }],
    fotograf: ['{kind} verlangt Honorar für das alte Foto. Drei Gummibärchen pro Betrachter, rückwirkend. Ihr rechnet aus, was Oma schuldet. Es ist ein Eimer.', { ich: 6, naehe: 15 }],
    sonst: ['{kind} hat das Foto von der Wand genommen und trägt es mit sich herum. Es erklärt dem Postboten: „Da warten die auf mich.“ Der Postbote muss kurz etwas in seiner Tasche suchen.', { naehe: 28, freunde: 6 }],
  },
  nachtschule: {
    unterricht: ['Frau Lindner von der 1b ruft an. An ihrer Tafel steht: „Ich war hier.“ Das R sei falsch herum. Ob sie die Note gleich durchgeben dürfe? Es ist eine Eins. Die Rechnung für das Fenster ist eine Vier vor dem Komma.', { geld: -4, naehe: 20, ich: 10 }],
    stuehle: ['Der Hausmeister hat {kind} auf die Liste der Ehrenamtlichen gesetzt. Gesucht wird noch jemand für die Elternvertretung. Es gab nur einen Vorschlag. Herzlichen Glückwunsch, {ich}.', { freunde: 8, ruhe: -8 }],
    schlafkunde: ['{kind} murmelt etwas im Schlaf. Du beugst dich darüber. „Hausaufgaben“, sagt es. Du hast jetzt welche: einen Hund malen. Abgabe morgen.', { ruhe: -2, naehe: 18 }],
    sonst: ['Der Ranzen ist gepackt, für morgen früh: eine Zahnbürste, drei Steine, dein Autoschlüssel. Du suchst ihn lange. Du suchst ihn sehr lange.', { ruhe: -6, naehe: 10 }],
  },
  schule_heute: {
    schulrat: ['Dein Bericht als Schulrat ist beim echten Schulrat gelandet. Er fand ihn „erfrischend kurz“. Die Topfpflanze wurde befördert. Du sollst nächste Woche das Gymnasium prüfen.', { ruhe: -6, ich: 12 }],
    gekrochen: ['Dein Knie erinnert sich an 48 Beine. In deiner Kapuze findest du einen Radiergummi, ein Pausenbrot und einen Zettel: „Willst du mit mir gehen? Ja, Nein, Vielleicht.“ Du kreuzt Vielleicht an.', { hunger: 8, ich: 8, schlaf: -3 }],
    vertretung: ['Im Klassenchat loben 25 Familien das gefaltete Spannbettlaken. Die Rektorin schickt dir einen Stundenplan. Mit deinem Namen. Montag, erste Stunde.', { freunde: 14, ruhe: -6 }],
    sonst: ['{kind} unterrichtet jetzt selbst. Die Klasse besteht aus einem Löwen, zwei Kissen und dir. Du hast geschwätzt. Du bleibst länger.', { ruhe: -2, naehe: 20 }],
  },
  nicht_anfassen: {
    luftring: ['Deine Arme gehen nicht mehr herunter. Du stehst in der Küche wie ein Kaktus. {partner} nutzt die Gelegenheit, schlüpft hinein und bleibt einen Moment. Anfassen erlaubt.', { paar: 10, schlaf: -2 }],
    strahlen: ['Herr Yilmaz fragt über den Zaun, ob bei euch etwas strahlt, ihm sei auf einmal so warm geworden. {kind}: „Das war {w:Mama|Papa}. {w:Die|Der} trifft nicht gut.“', { freunde: 12, naehe: 12 }],
    sonst: ['Etwas Warmes lehnt sich von hinten an dich. „Nicht umdrehen“, sagt {kind}. „Ich fass DICH an. Das ist was anderes.“ Du drehst dich nicht um. Du hast dich selten so wenig umgedreht.', { naehe: 35, ruhe: 8 }],
  },
  stuhl: {
    saege: ['Die Schwiegermutter möchte am Wochenende „den alten Hochstuhl sehen“. {partner} hat schon zugesagt. Du hast jetzt zwei halbe Stühle, eine Tube Leim und bis Samstag.', { paar: -5, ruhe: -6 }],
    fest: ['Vom Hochstuhl ist dir eine Druckstelle geblieben, in Form eines Tabletts. {partner} hat Fotos gemacht. Sie sind bereits bei den Großeltern, und die Großeltern haben gelacht wie seit Jahren nicht.', { freunde: 10, ich: -4, paar: 4 }],
    selbst: ['{kind} füttert dich jetzt bei jeder Gelegenheit. Du hast heute sieben Löffel Brei, einen Knopf und ein Stück Papier gegessen. Und brav den Mund aufgemacht.', { ruhe: -3, naehe: 20 }],
    sonst: ['Nun die Tür. Rein will {kind} nicht. Raus will es auch nicht. Es steht genau auf der Schwelle, und draußen zieht es. Du holst dir eine Jacke und wartest mit.', { ruhe: -4, naehe: 15 }],
  },
  katze_gruss: {
    bauchreden: ['Die Katze sitzt vor eurer Tür und schaut dich an. Sie wartet auf ihr Honorar für die Sprechrolle. Du legst Thunfisch hin. Sie sagt nichts. Sie ist Profi.', { essen: -1, ich: 8 }],
    schroeder: ['Frau Schröder hat durchgegriffen: Die Katze grüßt jetzt jeden. Um fünf Uhr früh. Unter eurem Fenster. Mit vollem Namen, so klingt es jedenfalls.', { schlaf: -8, naehe: 12 }],
    streik: ['{kind} hat eine Delle im Po vom Gehweg und einen neuen Respekt. „Die ist stärker als ich“, sagt es. Das hat es noch über niemanden gesagt. Nicht einmal über dich.', { naehe: 15, ruhe: -2 }],
    sonst: ['{kind} grüßt nun selbst nur noch mit dem Po, einmal nach links. Der Busfahrer grüßt zurück. Die Nachbarin auch. Es geht schneller, als man denkt.', { freunde: 12, naehe: 12 }],
  },
  kaninchen: {
    drin: ['Die Kita hat den Zettel gefunden. „Es hatte Besuch“, steht jetzt auch am Schwarzen Brett, mit Rückfrage: Wer hat außerdem gefegt? Ihr habt den Dienst jetzt jeden Freitag. Und einen eigenen Schlüssel, „damit das Schloss überlebt“.', { ruhe: -4, freunde: 12, naehe: 15 }],
    angel: ['Der Radfahrer ist zurückgekommen. Mit Angel. Und zwei Freunden. Am Zaun stehen vier Erwachsene mit Möhren, und das Kaninchen hat sein Gewicht verdoppelt. Der Tierarzt bittet um ein Gespräch.', { freunde: 8, ruhe: -4 }],
    gefressen: ['Zwei Möhren, ein Salatkopf, ein Löwenzahn: {kind} hat die Ration erhöht, es ist ja so schön gewachsen. Dein Bauch gluckert. Deine Ohren kommen dir länger vor. Das ist Einbildung. Wahrscheinlich.', { ruhe: -3, naehe: 18, ich: -3 }],
    sonst: ['Es kratzt an der Tür. Du öffnest. Auf der Fußmatte sitzt ein Kaninchen. Niemandem gehört es, niemand hat es bestellt, und es schaut an dir vorbei ins Wohnzimmer. „DA BIST du ja“, sagt {kind}.', { ruhe: -6, naehe: 30 }],
  },
  imaginaer: {
    steuer: ['Das Finanzamt hat eine Rückfrage: Knut sei in keiner Datenbank. {kind} diktiert die Antwort: „Der ist schüchtern.“ Man gewährt eine Frist. Für Knut.', { geld: -10, ich: 8 }],
    gefuehl: ['Das Nachtlicht für Knut brennt. Darunter liegt {kind}, ganz nah dran. „Knut hat gesagt, es ist gut so.“ Du richtest Knut aus, dass er jederzeit etwas sagen kann.', { naehe: 28, ruhe: 6 }],
    sonst: ['Knut braucht jetzt auch eine Zahnbürste, einen Fahrradhelm und einen Platz im Auto. Zwischen euch im Bett liegt ebenfalls jemand. Man sieht ihn nicht, aber er nimmt viel Decke.', { schlaf: -5, geld: -6, naehe: 15 }],
  },
  muellmann: {
    hochzeit: ['Die Flitterwochen: zwei Runden um den Block, hinten auf dem Trittbrett. {kind} kommt zurück, riecht nach Ehe und möchte wissen, wann die Tonnen dich besuchen dürfen. Sie dürfen dienstags.', { luft: 20, naehe: 15, ruhe: -3 }],
    vertrag: ['{kind} besteht auf dem Vertrag und trennt jetzt den Hausstand: Papier zu Papier, Glas zu Glas, {partner} in den Flur. {partner} prüft, ob das rechtens ist. Ist es.', { paar: 3, ruhe: -3 }],
    sonst: ['{kind} hat der Müllabfuhr ein Bild an die Tonne geklebt, mit sehr vielen Herzen. Es ist schon weg. Entweder haben sie es mitgenommen, oder sie haben es mitgenommen.', { naehe: 20 }],
  },
  aufzug: {
    ausweis: ['Der Dauerparkausweis gilt für zwei Personen und verpflichtet, steht auf der Rückseite, zur Auskunft. Ihr werdet jetzt gefragt, wo Zimmer 214 ist. {kind} schläft. Du weißt es inzwischen auswendig.', { freunde: 8, ruhe: -3 }],
    treppe: ['Deine Waden haben gekündigt. Du gehst rückwärts die Treppe hinunter und seitwärts ins Bett. Und brummst dabei. Du merkst es selbst nicht mehr.', { schlaf: -6, paar: 3 }],
    sonst: ['{kind} sieht dich an und hebt einen Finger. Nach oben. Es hat gelernt, dass man dich drücken kann.', { naehe: 20, schlaf: -3 }],
  },
  umkehren: {
    schroeder: ['Die Polizei steht bei Frau Schröder. Sie hat angeboten, auch die Wache aufzumachen, falls mal jemand den Schlüssel vergisst. Man hat es ausprobiert. Vierzehn Sekunden.', { freunde: 12, ich: 8 }],
    kevin: ['Kevin hat Ansprüche. Er möchte auch eine Zahnbürste, auch eine Geschichte und auch auf der guten Seite liegen. Ihr habt heute ein Hasenproblem gelöst. Jetzt habt ihr zwei.', { ruhe: -3, geld: -5, naehe: 15 }],
    irre: ['Die Tankstelle auf halber Strecke schickt euch eine Stammkundenkarte. Die Frau an der Kasse hatte euch heute dreimal. Sie hat sich Sorgen gemacht. Und Kaffee.', { geld: -18, schlaf: 6, freunde: 6 }],
    sonst: ['Im Auto liegen jetzt: ein Zettel am Lenkrad, ein Zettel am Spiegel, ein Zettel im Handschuhfach. Auf allen steht: HASE? {partner} hat noch einen in deinem Portemonnaie versteckt.', { paar: 6, ruhe: 3 }],
  },
  schnee: {
    federn: ['Die Federn sind überall. Im Kaffee, im Router, im Zeugnis der Nachbarin. Ihr habt keine Kissen mehr und schlaft auf gefalteten Handtüchern. Aber alle träumen vom Winter.', { schlaf: -8, naehe: 15, geld: -20 }],
    seife: ['Es hat geregnet. Der Hang schäumt jetzt bis zur Hauptstraße. Ein Radfahrer kam sauberer unten an, als er oben losgefahren ist. Das Gartenamt dankt und bittet, es zu lassen.', { freunde: 6, geld: -10 }],
    hang: ['Die Katzen. Alle. Sie kommen aus drei Stadtteilen und folgen dem Schlitten. Der steht jetzt im Keller, und der Keller ist voller Hoffnung.', { ruhe: -5, naehe: 12 }],
    sonst: ['In der Straße hat jemand ein Schild aufgehängt: „Winterdienst eingeschränkt.“ Es ist ein guter Scherz. {kind} nimmt ihn ernst und streut Salz. Das gute.', { ruhe: -3, naehe: 10 }],
  },
  rathausdach: {
    oben: ['Der Hubschrauber, der vorhin kreiste, gehörte dem Regionalfernsehen. Du bist in den Nachrichten, von oben, mit Elefant. Dein Chef hat angerufen. Er wollte nur wissen, ob du schwindelfrei bist. Für ein Projekt.', { ich: 14, ruhe: -5, freunde: 8 }],
    wischen: ['Ihr habt jetzt zwölf Kuscheltiere auf dem Küchentisch, alle vermisst, alle dachfarben. Du schreibst zwölf Familien an. Elf weinen. Eine fragt, ob du auch Drachen machst.', { freunde: 18, ruhe: -3 }],
    sonst: ['{kind} steht auf dem Balkon und holt aus. In der Hand: das Nashorn. „Ich will gucken, ob es wieder klappt.“', { ruhe: -8, naehe: 8 }],
  },
  verhaften: {
    blaulicht: ['{partner} hat Sozialstunden bekommen, sagt {kind}: einmal Spülmaschine, zweimal Vorlesen. Frau Brandt hat es abgestempelt. Der Stempel war echt.', { paar: 3, ich: 8 }],
    steckbrief: ['Auf dem Steckbrief ist jemand ergänzt worden: Brille, Bart und „HAT AUCH DIE KEKSE“. {partner} hat keinen Bart. Und die Kekse, das warst du.', { ruhe: -3, paar: 3 }],
    sonst: ['Im Kühlschrank steht ein Joghurt mit einem Zettel: „Köder.“ Ihr geht beide daran vorbei, langsam, mit erhobenen Händen. Hinter der Tür atmet jemand.', { paar: 5, naehe: 15 }],
  },
  pinguin: {
    zurueck: ['Der Zoo meldet einen Rekord: 24 Pinguine, am Morgen waren es 23. Man spricht von einem Wunder. Auf deiner Jacke ist ein Fleck, der nach Hering riecht und nach Wahrheit.', { ich: 8, ruhe: -3 }],
    pate: ['Der erste Hering ist fällig. Er kommt, per Post, an die falsche Adresse: eure. Ein Pate zahlt, erklärt dir die Urkunde, auch wenn er nicht gefragt wurde.', { geld: -8, naehe: 12 }],
    sonst: ['Im Bad liegt noch eine Feder, klein und schwarz. {kind} hat sie in ein Glas gestellt. Und in der Wanne ist, genau auf Schnabelhöhe, ein Kreis an die Kacheln gehaucht.', { naehe: 22, ruhe: -2 }],
  },
  weiterflug: {
    singapur: ['Die Kreditkarte hat eine Frage. Ob du heute wirklich „1 Löwe, Hin- und Rückflug“ gebucht hast. Du sagst ja. Langes Tippen. „Ich hab auch Kinder“, sagt die Stimme und erstattet die Gebühr. Nur die Gebühr.', { geld: -60, ich: 10 }],
    rotterdam: ['Aus Rotterdam kommt eine Mail: Du hast im Flugzeug deine Jacke vergessen. Sie wird nachgeschickt. Über Singapur.', { ruhe: -6, ich: 6 }],
    sonst: ['Der Löwe hat jetzt mehr Meilen als du. Er hat Status. Beim nächsten Flug darf er in die Lounge. Eine Begleitperson ist gestattet, sofern sie sich benimmt.', { ich: 8, naehe: 15 }],
  },
  umtausch: {
    halten: ['Spät noch einmal kleine Schritte. Ein Kuscheltier wird ins Babybett gelegt, das zweitbeste. „Damit es nicht allein ist.“ Dann wieder kleine Schritte. Du hast nichts gesehen.', { naehe: 30, ruhe: 8 }],
    verkauft: ['Die ältere Dame hat gewartet. Sie möchte nicht kaufen, sie möchte nur schauen. Sie hatte selbst vier. Sie kommt jetzt donnerstags, und donnerstags trinkst du einen Kaffee, solange er heiß ist.', { freunde: 14, ruhe: 8 }],
    sonst: ['Das Preisschild klebt jetzt an dir. Du hast es erst beim Zähneputzen bemerkt. Zwei Euro, durchgestrichen, darunter: „unverkäuflich“.', { ich: 14, naehe: 15 }],
  },
  nicht_raus: {
    januar: ['Der Januar lässt sich nicht so leicht wieder abbestellen. Auf eurem Balkon liegen vier Zentimeter Schnee, darunter die Tomaten. Frau Lohmann empfiehlt, „bis Februar zu warten“. Der sei kürzer.', { ruhe: -4, luft: 12 }],
    selbst: ['Das Foto des Nachbarn hängt im Treppenhaus. Du, Schneeanzug bis zum Knie, 29 Grad, sehr würdevoll. Jemand hat darunter geschrieben: „Elternteil des Monats.“ Es ist nicht ironisch gemeint. Fast nicht.', { freunde: 10, ich: 4 }],
    sonst: ['Im Flur liegt alles, was heute nicht angezogen wurde. Der Haufen hat eine Mütze auf. {kind} nennt ihn Bernd und wünscht, dass er bleibt.', { ruhe: -3, naehe: 12 }],
  },
};
