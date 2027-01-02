// Freunde, Verwandtschaft, Partner und die Folgen der Schauplätze
export default [
  { id: 'freunde_ohne_kinder', titel: 'Freunde ohne Kinder', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 11, um: '16:30', szenen: {
    start: { text: 'Jonas schreibt: „Kommt ihr heute vorbei? Ganz entspannt, so gegen 21 Uhr!“ Um 21 Uhr bist du seit einer Stunde im Schlafanzug.', optionen: [
      { text: '„Wie wäre jetzt gleich?“ Hingehen, mit Kind', schauplatz: 'freundeabend', dann: 'gut', sonst: 'schlecht' },
      { text: 'Absagen. „{kind} zahnt.“', dann: 'absage' } ] },
    absage: { text: '„Schon wieder?“ Drei Punkte erscheinen. Verschwinden. Erscheinen. Dann ein einzelner Daumen.', effekt: { freunde: -18, ruhe: 6 }, ende: 'egal' },
    gut: { text: 'Du hattest Freunde. Du HAST Freunde. Auf dem Heimweg summst du ein Lied, das nicht von einem Bagger handelt.', effekt: { ruhe: 8 }, ende: 'gut' },
    schlecht: { text: 'Drei angefangene Sätze, keiner beendet. Trotzdem: Jemand hat dich gefragt, wie es DIR geht.', effekt: { ich: 6 }, ende: 'egal' } } },

  { id: 'maekelig', titel: 'Das isst es nicht', ausloeser: 'aktion:kochen', vorrat: true, ab: 6, bis: 11, um: '06:30', szenen: {
    start: { text: 'Neue Liste der erlaubten Lebensmittel: Nudeln. Nudeln vom Montag. Butter, aber unsichtbar. Alles andere ist „eklig“, auch die Sachen, die Dienstag noch „lecker“ hießen.', optionen: [
      { text: 'Gemüse in Dinoform. Ohne Kommentar hinstellen.', probe: ['kochen', 4], dann: 'dino', sonst: 'grenze' },
      { text: '{kind} selbst kochen lassen', probe: ['kind:selbst', 2], dann: 'koch', sonst: 'mehl' },
      { text: 'Onkel Dieters Methode: „Bei uns wurde der Teller leer gegessen“', dann: 'dieter' } ] },
    dino: { text: 'Ein Gurkosaurus wird mit Genuss enthauptet. Grausam, aber vitaminreich.', effekt: { hunger: 30, kxp: { essen: 4 } }, ende: 'gut' },
    koch: { text: 'Was man selbst zerdrückt hat, das isst man auch. {kind} serviert „Suppe“. Du isst zuerst. Aus Liebe.', effekt: { hunger: 25, naehe: 25, zeit: 20, kxp: { essen: 3, selbst: 3 } }, ende: 'gut' },
    mehl: { text: 'Das Mehl ist überall, nur nicht in der Schüssel. Aber beim Fegen isst es heimlich eine Möhre.', effekt: { ruhe: -6, hunger: 10, zeit: 20, kxp: { selbst: 3, essen: 2 } }, ende: 'egal' },
    dieter: { text: 'Ihr sitzt eine halbe Stunde vor einer kalten Bohne. Die Bohne gewinnt. Dieter sagt am Telefon, bei ihm habe das auch nie geklappt.', effekt: { ruhe: -12, naehe: -15, zeit: 30 }, ende: 'schlecht' },
    grenze: { text: '„Der Dino guckt mich an.“ Er muss vom Tisch. Er wohnt jetzt in der Puppenstube. Er wird dort altern.', effekt: { ruhe: -4, kxp: { essen: 2 } }, ende: 'egal' } } },

  { id: 'puppentheater', titel: 'Kasper kommt', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 11, um: '15:30', szenen: {
    start: { text: 'Im Gemeindesaal: „Kasper und das müde Krokodil. Ab 2 Jahren.“ Jemand hat „ab 2“ geschrieben, der noch nie jemanden mit zwei getroffen hat.', optionen: [
      { text: 'Kultur! Hingehen!', schauplatz: 'puppentheater', dann: 'gut', sonst: 'schlecht' },
      { text: 'Daheim mit zwei Socken nachspielen', probe: ['improvisation', 4], dann: 'socken', sonst: 'schlecht' } ] },
    socken: { text: 'Der Bösewicht ist eine Sportsocke. Man glaubt ihm sofort. {kind} will das Stück jetzt jeden Abend, bis zum Abitur.', effekt: { naehe: 45, zeit: 30, ich: 6 }, ende: 'gut' },
    gut: { text: '{kind} schläft auf dem Heimweg fast ein und murmelt: „Das Krokodil war gar nicht böse. Nur müde.“ Du fühlst dich dem Krokodil sehr nah.', effekt: { naehe: 20 }, ende: 'gut' },
    schlecht: { text: '„War schön“, sagt {kind}. Du bist dir nicht sicher, ob ihr im selben Stück wart.', effekt: { naehe: 15 }, ende: 'egal' } } },

  { id: 'hast_du_mal', titel: '„Hättest du doch was gesagt“', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 11, um: '10:00', ohneKind: true, szenen: {
    start: { text: 'Nachricht von {partner}: „Hatten wir eigentlich ein Geschenk für Leopolds Feier heute?“ WIR. Du spürst, wie 214 offene Aufgaben in deinem Kopf aufstehen.', optionen: [
      { text: 'Schnell selbst erledigen', dann: 'selbst' },
      { text: 'Die ganze Liste im Kopf einmal aufschreiben. Für beide.', probe: ['buerokratie', 4], dann: 'liste', sonst: 'streit' },
      { text: '„Nein. Kümmerst du dich?“ Und dann wirklich loslassen.', probe: ['entspanntheit', 5], dann: 'los', sonst: 'selbst' } ] },
    selbst: { text: 'Erledigt, eingepackt, Karte unterschrieben, von „euch allen“. Aufgabe 215: Wut verstauen.', effekt: { ruhe: -12, paar: -8, geld: -15 }, ende: 'schlecht' },
    liste: { text: 'Vier Seiten. {partner} liest. Lange. „Das machst du ALLES?“ Jetzt hängt sie zweigeteilt am Kühlschrank.', effekt: { paar: 20, ruhe: 14, pxp: { sehen: 8 } }, ende: 'gut' },
    streit: { text: 'Die Liste kommt als Vorwurf an. Sie war auch einer. Ihr klärt das. Später. Aufgabe 216.', effekt: { paar: -10, pxp: { sehen: 3 } }, ende: 'egal' },
    los: { text: '{partner} besorgt einen lebensgroßen Plüschhai. Unpassend, riesig, ein Volltreffer. Du hast nichts getan. NICHTS. Es war berauschend.', effekt: { paar: 12, ich: 14, pxp: { sehen: 6 } }, ende: 'gut' } } },

  { id: 'detektiv', titel: 'Der Ladendetektiv', ausloeser: 'folge', szenen: {
    start: { text: 'Hinterzimmer. Neonlicht. Der Ladendetektiv legt eine Tomate auf den Tisch. „Kennen Sie die?“ {kind} winkt ihr zu.', optionen: [
      { text: 'Alles gestehen und Kuchen versprechen', probe: ['charme', 4], dann: 'milde', sonst: 'strafe' },
      { text: '„Ohne mein Kind sage ich nichts.“ Dann {kind} reden lassen.', probe: ['kind:mut', 3], dann: 'aussage', sonst: 'strafe' },
      { text: 'Hausordnung verlangen, Absatz Gemüse', probe: ['buerokratie', 4], dann: 'absatz', sonst: 'strafe' } ] },
    milde: { text: 'Er seufzt. „Zwillinge“, sagt er und zeigt auf seine Augenringe. Die Akte Tomate wird geschlossen.', effekt: { ruhe: 12 }, ende: 'gut' },
    aussage: { text: '{kind} berichtet lückenlos, mit Geräuschen, von allem, was bei euch zu Hause so passiert. Nach vier Minuten hält er euch die Tür auf.', effekt: { ruhe: 8, kxp: { mut: 3 } }, ende: 'gut' },
    absatz: { text: 'Türme über 1,20 Meter sind unzulässig. Der Turm maß 1,43. Du bekommst einen Einkaufsgutschein und eine förmliche Entschuldigung.', effekt: { geld: 25, ich: 12, xp: { buerokratie: 2 } }, ende: 'gut' },
    strafe: { text: 'Du stapelst 214 Tomaten. Nach Größe. {kind} sitzt auf dem Schoß des Detektivs, isst Eis und gibt Anweisungen.', effekt: { zeit: 45, ruhe: -10, geld: -12 }, ende: 'schlecht' } } },

  { id: 'renate_ratschlag', titel: 'Tante Renate hat gelesen', ausloeser: 'zeit', vorrat: true, ab: 3, bis: 10, um: '13:00', ohneKind: true, szenen: {
    start: { text: 'Tante Renate ruft an. Sie hat einen Artikel gelesen. Es geht um „verwöhnte Kinder heutzutage“. Sie möchte keine Namen nennen. Sie nennt deinen.', optionen: [
      { text: '„Spannend! Magst du Samstag aufpassen und es uns zeigen?“', probe: ['verhandeln', 4], dann: 'babysit', sonst: 'monolog' },
      { text: 'Handy neben das singende Plastikschaf legen', probe: ['improvisation', 3], dann: 'schaf', sonst: 'monolog' },
      { text: 'Zuhören. Atmen.', dann: 'monolog' } ] },
    babysit: { text: 'Pause. „Samstag … ja. Gern!“ Sie kommt tatsächlich. Danach schickt sie nie wieder einen Artikel, aber jeden Monat einen Kuchen.', effekt: { ruhe: 14, ich: 14, paar: 10 }, ende: 'gut' },
    schaf: { text: 'Vierzig Minuten lang unterhalten sich Renate und das Schaf. Beide fanden es sehr nett.', effekt: { zeit: 40, ruhe: 16 }, ende: 'gut' },
    monolog: { text: '„… und du hattest NIE eine Matschhose!“ Du bügelst nebenbei. Du besitzt gar kein Bügeleisen.', effekt: { ruhe: -10, zeit: 25, xp: { nerven: 2 } }, ende: 'schlecht' } } },

  { id: 'andere_eltern', titel: 'Freunde mit Kindern', ausloeser: 'aktion:spielplatz', vorrat: true, ab: 5, bis: 11, um: '08:00', szenen: {
    start: { text: 'Endlich Leute, die es verstehen! Leopolds Eltern laden ein. Hausregeln: kein Zucker, kein Plastik, kein „Nein“. {kind} hat einen Plastikdino voller Gummibärchen dabei.', optionen: [
      { text: 'Offen auf den Tisch stellen', probe: ['charme', 5], dann: 'offen', sonst: 'schweigen' },
      { text: 'Alle Gummibärchen sofort selbst essen', probe: ['nerven', 3], dann: 'essen', sonst: 'schweigen' } ] },
    offen: { text: 'Leopolds Vater sieht sich um, greift zu und kaut mit geschlossenen Augen. „Erzähl es ihr nicht.“ Sie kaut auch schon.', effekt: { freunde: 34, ruhe: 10 }, ende: 'gut' },
    essen: { text: '43 Bärchen in neun Sekunden. Du sprichst danach sehr schnell und sehr ehrlich. Alle finden dich toll.', effekt: { freunde: 24, schlaf: 8 }, ende: 'gut' },
    schweigen: { text: 'Leopold hält einen Vortrag über Gelatine. {kind} hört gebannt zu und schreit dann drei Tage „SCHWEINEKNOCHEN!“', effekt: { freunde: 8, ruhe: -8 }, ende: 'schlecht' } } },

  // --- Abende: starten kurz nachdem das Kind abends im Bett liegt ---
  { id: 'abend_kerze', titel: 'Endlich zu zweit', ausloeser: 'abend', vorrat: true, ab: 5, bis: 12, um: '19:00', ohneKind: true, szenen: {
    start: { text: 'Kerze an, Handys weg. {partner} rückt näher. Ein Kuss. Noch einer. Das Licht geht aus … tapp, tapp, tapp. „Was macht ihr daaa?“', effekt: { paar: 6 }, optionen: [
      { text: '„Halt den Gedanken fest!“ Kind ins Bett bringen, schnell', schauplatz: 'abend', dann: 'weiter', sonst: 'verschlafen' },
      { text: '„Wir … suchen eine Kontaktlinse“', probe: ['ausreden', 5], dann: 'linse', sonst: 'suchen' } ] },
    linse: { text: '„Du hast gar keine Kontaktlinsen“, sagt {kind}, gähnt, dreht um und geht von allein ins Bett. Das hat noch nie jemand erlebt.', effekt: { paar: 24, ruhe: 10 }, ende: 'gut' },
    suchen: { text: '{kind} hilft suchen. Mit Taschenlampe. Gründlich. Fast eine Stunde lang.', effekt: { paar: -4, zeit: 50, naehe: 20 }, ende: 'schlecht' },
    weiter: { text: '{partner} ist noch wach und hebt die Decke an. Die Kerze erlischt. Den Rest erzählen wir nicht, hier spielen Eltern mit.', effekt: { paar: 45, ich: 12, ruhe: 14 }, ende: 'gut' },
    verschlafen: { text: 'Auf dem Kissen liegt ein Zettel: „Nächstes Jahr, gleiche Zeit? ♥“', effekt: { paar: 4 }, ende: 'schlecht' } } },

  { id: 'abend_folge', titel: 'Folge 1, Minute 4', ausloeser: 'abend', vorrat: true, ab: 6, bis: 12, um: '19:00', ohneKind: true, szenen: {
    start: { text: 'Eure Serie. Alle reden davon. Ihr seht seit zwei Jahren Folge 1, Minute 4. Heute kommt ihr zu Minute 5! Da steht jemand im Türrahmen. Im Taucheranzug.', optionen: [
      { text: 'Pause drücken und los', schauplatz: 'abend', dann: 'minute5', sonst: 'schlecht' },
      { text: '{partner} macht das. Du hältst das Sofa warm.', probe: ['partner:einschlafen', 3], dann: 'partner', sonst: 'beide' } ] },
    minute5: { text: 'Minute 5! Und 6! In Minute 7 stirbt die Hauptfigur. Ihr hattet sie gerade erst lieb gewonnen.', effekt: { paar: 28, ich: 18, ruhe: 10 }, ende: 'gut' },
    partner: { text: 'Nach zwölf Minuten kommt {partner} zurück. Wach! Mit Chips! Du hast damals so richtig gewählt.', effekt: { zeit: 12, paar: 30, ruhe: 12, ich: 12, pxp: { einschlafen: 4 } }, ende: 'gut' },
    beide: { text: 'Nach vierzig Minuten siehst du nach. Beide schlafen im Kinderbett, in Löffelstellung, {partner} mit Taucherbrille.', effekt: { ich: 14, paar: 6, zeit: 40, pxp: { einschlafen: 4 } }, ende: 'egal' },
    schlecht: { text: 'Auf dem Bildschirm steht: „Schauen Sie noch?“ Nein. Nein, tun wir nicht.', effekt: { paar: -2 }, ende: 'schlecht' } } },

  { id: 'abend_grundsatz', titel: 'Eine letzte Frage', ausloeser: 'abend', vorrat: true, ab: 9, bis: 12, um: '19:00', ohneKind: true, szenen: {
    start: { text: 'Deine Hand liegt in der von {partner}, zum ersten Mal seit Tagen. Aus dem Flur, sehr ernst: „Ich hab nachgedacht. Über den Tod von Gerlinde.“', optionen: [
      { text: 'Mitgehen. So was fragt man nicht tagsüber.', schauplatz: 'abend', dann: 'weiter', sonst: 'schlecht' },
      { text: '„Komm her. Du darfst fünf Minuten in die Mitte.“', probe: ['kind:geduld', 5], dann: 'mitte', sonst: 'stunde' } ] },
    weiter: { text: '„Gerlinde ist jetzt beim Teich“, habt ihr beschlossen. {partner} hat gewartet und reicht dir ein Glas. „Du bist gut darin.“', effekt: { paar: 40, ruhe: 12 }, ende: 'gut' },
    mitte: { text: 'Fünf Minuten. Exakt. {kind} geht von allein. Ihr seht euch an: Wann ist das passiert?', effekt: { zeit: 5, paar: 34, naehe: 40, ruhe: 14, kxp: { geduld: 2 } }, ende: 'gut' },
    stunde: { text: 'Aus fünf Minuten werden sechzig. Zu dritt auf dem Sofa, ein Haufen aus Armen und Beinen. Es gibt Schlimmeres. Es gibt wenig Besseres.', effekt: { paar: 12, naehe: 60, zeit: 60 }, ende: 'egal' },
    schlecht: { text: '{partner} hat das Licht im Flur angelassen. Für wen von euch beiden, bleibt offen.', effekt: { paar: 3 }, ende: 'schlecht' } } },

  // --- Das zweite Kind: kommt, wenn die Partnerschaft an zwei Abenden in Folge bei mindestens 65 steht (Kapitel 5 bis 10) ---
  { id: 'zwei_striche', titel: 'Zwei Striche', ausloeser: 'folge', ohneKind: true, szenen: {
    start: { text: 'Ihr hattet Zeit füreinander. Offenbar richtig viel. Auf dem Waschbeckenrand liegt ein Test. Zwei Striche. Ihr seht euch an, müde und strahlend: „Wir haben doch noch alle Bodys.“', effekt: { paar: 10, merke: 'erwartet', film: 'erwartet' }, optionen: [
      { text: '„Beim zweiten läuft das ja nebenher“', dann: 'neben' }, { text: 'Den Windelvorrat neu berechnen', probe: ['logistik', 4], dann: 'plan', sonst: 'neben' } ] },
    neben: { text: 'Irgendwo auf der Welt lachen in diesem Moment alle Eltern von zwei Kindern gleichzeitig auf, ohne zu wissen, warum.', ende: 'egal' },
    plan: { text: 'Du legst eine Tabelle an. Spalte „Schlaf“: leer. Du bist bereit. (Du bist nicht bereit.)', effekt: { windeln: 6, xp: { logistik: 2 } }, ende: 'gut' } } },

  { id: 'geschwister', titel: 'Und dann waren es vier', ausloeser: 'folge', ohneKind: true, szenen: {
    start: { text: 'Level aufgestiegen! {baby} ist da: 3480 Gramm, Lungen in Konzertqualität. {kind} betrachtet das Baby lange. „Schön. Und wann bringen wir es zurück?“', optionen: [
      { text: '„Du bist jetzt groß und mein Assistent“', probe: ['kind:selbst', 4], dann: 'assistent', sonst: 'eifersucht' }, { text: 'Erst mal {kind} auf den Schoß nehmen', dann: 'schoss' } ] },
    assistent: { text: '{kind} holt Windeln, verteilt Schnuller und erstellt Dienstpläne. Du wirst Dienstag beurteilt.', effekt: { ruhe: 10, kxp: { selbst: 4 } }, ende: 'gut' },
    schoss: { text: 'Platz ist für beide. Ein Knie pro Kind. Für den {trank} hast du kein Knie mehr.', effekt: { naehe: 50, kxp: { mut: 2 } }, ende: 'gut' },
    eifersucht: { text: '{kind} ist ab sofort auch ein Baby und möchte getragen werden. 14 Kilo Baby. Mit Meinung.', effekt: { naehe: -30, ruhe: -10, xp: { nerven: 2 } }, ende: 'schlecht' } } },

  { id: 'beide_schreien', titel: 'Stereo', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 13, um: '16:30', zweit: true, szenen: {
    start: { text: '{baby} schreit. {kind} schreit, weil {baby} schreit. Du hast zwei Arme und ein Paar Ohren. Rechnerisch sollte das gehen.', effekt: { naehe: -25 }, optionen: [
      { text: 'Beide in die Badewanne, Problem in Wasser auflösen', probe: ['improvisation', 5], dann: 'wanne', sonst: 'trio' }, { text: '{kind} singt für {baby}', probe: ['kind:mut', 4], dann: 'lied', sonst: 'trio' } ] },
    wanne: { text: 'Stille. Schaum. Zwei Köpfe mit Schaumkronen. Du machst ein Foto für ganz, ganz schlechte Tage.', effekt: { naehe: 45, ruhe: 14, zeit: 25 }, ende: 'gut' },
    lied: { text: '„Schlaf, Baby, schlaf, du bist ein kleines Schaf.“ {baby} hört auf und starrt {kind} an wie einen Rockstar.', effekt: { naehe: 50, ruhe: 18, kxp: { mut: 3 } }, ende: 'gut' },
    trio: { text: 'Du steigst ein. Zu dritt klingt es fast nach Neuer Musik. Der Nachbar klopft den Takt.', effekt: { ruhe: -14, xp: { nerven: 3 } }, ende: 'schlecht' } } },

  // --- Der große Urlaub ---
  { id: 'urlaub', titel: 'Der große Urlaub', ausloeser: 'zeit', szenen: {
    start: { text: 'Der letzte Sommer vor der Schule. Zwei Wochen Meer! In den Kofferraum passen: das Laufrad, das Reisebett, 40 Kilo Sand vom letzten Jahr und, wenn man drückt, eine Unterhose für dich.', optionen: [
      { text: 'Packen nach System', spiel: { art: 'merken', symbole: ['hut', 'schaufel', 'windel', 'creme'], schwer: 1 }, skill: 'logistik', dann: 'gepackt', sonst: 'vergessen' },
      { text: '{partner} packt', probe: ['partner:sehen', 3], dann: 'partner', sonst: 'vergessen' } ] },
    gepackt: { text: 'Tetris, Weltklasse. Der Kofferraum schließt mit einem Klicken. Ihr seid nur ein kleines bisschen später dran als geplant.', effekt: { ich: 8 }, optionen: [{ text: 'Abfahrt!', schauplatz: 'autofahrt', dann: 'da', sonst: 'da' }] },
    partner: { text: 'Alles drin. Sogar dein Buch! Du hast vergessen, dass du ein Buch hattest. Du verliebst dich neu.', effekt: { paar: 20 }, optionen: [{ text: 'Abfahrt!', schauplatz: 'autofahrt', dann: 'da', sonst: 'da' }] },
    vergessen: { text: 'Auf der Autobahn fällt euch ein, was auf dem Küchentisch liegt. Herr Möhrle. Vollbremsung im Kopf. Ihr fahrt noch mal zurück.', effekt: { ruhe: -10, zeit: 30 }, optionen: [{ text: 'Abfahrt, Versuch 2', schauplatz: 'autofahrt', dann: 'da', sonst: 'da' }] },
    da: { text: 'Das Meer! {kind} rennt los, bleibt am Wasser stehen und sagt: „Das ist zu nass.“', optionen: [{ text: 'An den Strand', schauplatz: 'strand', dann: 'hotel', sonst: 'hotel' }] },
    hotel: { text: 'Im Hotel heißt euer Zimmer „Familiensuite“. Es ist ein Doppelzimmer mit einer Matratze im Schrank. Unten ruft das Buffet.', optionen: [{ text: 'Zum Buffet', schauplatz: 'buffet', dann: 'abend', sonst: 'abend' }] },
    abend: { text: 'Nach dem Buffet noch mal ans Wasser. {kind} schläft an deiner Schulter ein, sandig und warm. {partner} nimmt deine Hand. „Nächstes Jahr wieder?“ „Auf keinen Fall“, sagst du. Ihr bucht noch am selben Tag.', effekt: { paar: 30, ruhe: 22, ich: 10, merke: 'urlaub' }, optionen: [{ text: 'Zurück ins Apartment', dann: 'alltag' }] },
    alltag: { text: 'Das Ferienapartment sieht aus wie eure Wohnung. Ihr wickelt, kocht und wischt wie zu Hause, nur mit schlechterem Messer. Urlaub mit Kindern heißt in Fachkreisen: Ortswechsel.', ende: 'gut' } } },

  // --- Öffnen sich nur bei bestimmten Eigenschaften, Skills oder Entscheidungen ---
  { id: 'oma_fahrt', titel: 'Kaffee bei Oma', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 11, um: '14:30', szenen: {
    start: { text: 'Oma hat gebacken. 60 Kilometer. „Ihr kommt ja NIE.“ Ihr wart vorgestern da.', optionen: [
      { text: 'Alle ins Auto', schauplatz: 'autofahrt', dann: 'da', sonst: 'da' }, { text: 'Videoanruf mit Kuchen auf beiden Seiten', probe: ['charme', 4], dann: 'video', sonst: 'beleidigt' } ] },
    da: { text: 'Oma steckt {kind} Schokolade zu, heimlich, vor deinen Augen, zwinkernd. Dann nimmt sie dir das Kind ab. „Leg dich hin.“ Du liebst diese Frau.', effekt: { schlaf: 14, ruhe: 16, naehe: 30, luft: 40, zeit: 40 }, ende: 'gut' },
    video: { text: 'Zu sehen: Omas Ohr, dreißig Minuten lang, in bester Auflösung. {kind} erzählt dem Ohr alles.', effekt: { ruhe: 10, naehe: 25, zeit: 30 }, ende: 'gut' },
    beleidigt: { text: '„Nein, nein, ist schon gut.“ Es ist nicht gut. Der Kuchen kommt am nächsten Tag per Post. Mit Datum.', effekt: { ruhe: -8 }, ende: 'schlecht' } } },

  { id: 'platzwunde', titel: 'Fliegen gelernt', ausloeser: 'aktion:spielplatz', vorrat: true, ab: 6, bis: 11, um: '08:00', szenen: {
    start: { text: '„GUCK MAL, OHNE HÄNDE!“ Du guckst. Es ging tatsächlich ohne Hände. Die Landung ging ohne Zähne. Beinahe.', effekt: { naehe: -30 }, optionen: [
      { text: 'Pusten, Pflaster, Heldenlied', probe: ['medizin', 4], dann: 'pflaster', sonst: 'praxis' }, { text: 'Zur Kinderärztin', dann: 'weg' } ] },
    pflaster: { text: 'Das Dino-Pflaster heilt durch reine Autorität. Es klebt am falschen Knie. Es hilft trotzdem.', effekt: { naehe: 55, xp: { medizin: 2 } }, ende: 'gut' },
    praxis: { text: 'Das Pflaster klebt an dir, am Kind und an einem Passanten. Also doch zur Ärztin.', optionen: [{ text: 'Los', dann: 'weg' }] },
    weg: { gehe: 'kinderarzt', hinweis: 'Kinderärztin: Wunde ansehen lassen', dann: 'arzt' },
    arzt: { text: '„Einmal im Monat sehe ich Sie, oder?“, sagt die Ärztin. „Sie haben jetzt eine Stempelkarte.“ Beim zehnten Mal gibt es eine Rassel.', effekt: { naehe: 45, ruhe: 5, zeit: 30, xp: { medizin: 3 }, kxp: { mut: 2 } }, ende: 'gut' } } },

  { id: 'spielzeugdieb', titel: 'Alte Bekannte', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 12, um: '12:00', ohneKind: true, wenn: { skill: ['einbruch', 4] }, szenen: {
    start: { text: 'Eine Mutter aus der Kita zieht dich hinter den Fahrradständer. „Man sagt, du kannst Türen. Mein Sohn hat den Autoschlüssel verschluckt … geglaubt. Er liegt IM Auto.“', optionen: [
      { text: 'Ein Draht, ein Kaugummi, neunzig Sekunden', spiel: { art: 'zeitpunkt', schritte: ['Draht', 'Haken', 'Klack'], schwer: 2 }, skill: 'einbruch', dann: 'klack', sonst: 'alarm' }, { text: '„Ich weiß nicht, wovon Sie reden“', probe: ['ausreden', 4], dann: 'nein', sonst: 'klack' } ] },
    klack: { text: 'Klack. Sie drückt dir einen Zwanziger und eine Dose Kekse in die Hand. In der Kita grüßt man dich jetzt mit einem Kopfnicken.', effekt: { geld: 20, ich: 16, freunde: 12, merke: 'schluesseldienst' }, ende: 'gut' },
    alarm: { text: 'Die Alarmanlage kennt nur ein Lied und spielt es in Dauerschleife. Du hast geholfen. Irgendwie.', effekt: { ruhe: -10 }, ende: 'schlecht' },
    nein: { text: 'Du gehst pfeifend davon. Deine Fingerspitzen kribbeln.', effekt: { ruhe: 8 }, ende: 'egal' } } },

  { id: 'ruf_eilt_voraus', titel: 'Der Hase und das Gesetz', ausloeser: 'zeit', vorrat: true, ab: 10, bis: 12, um: '10:00', ohneKind: true, wenn: { merke: 'meisterdieb' }, szenen: {
    start: { text: 'Die Kita hat deinen Zettel eingerahmt. Und eine Frage: Die neue Seitentür soll getestet werden. „Von jemandem mit Erfahrung.“ Bezahlt.', optionen: [
      { text: 'Annehmen. Beruflicher Wiedereinstieg!', probe: ['einbruch', 5], dann: 'job', sonst: 'sicher' }, { text: 'Ablehnen, mit Rücksicht auf den Hasen', dann: 'ehre' } ] },
    job: { text: 'Elf Sekunden. „Zu leicht“, notierst du. Auf deiner Visitenkarte steht jetzt: Sicherheitsberatung, Schwerpunkt Kuscheltiere.', effekt: { geld: 90, ich: 22 }, ende: 'gut' },
    sicher: { text: 'Die Tür hält. Glückwunsch an die Tür. Kaffee gab es trotzdem.', effekt: { geld: 30, ruhe: 5 }, ende: 'egal' },
    ehre: { text: 'Herr Möhrle nickt. Bilde dir das ruhig ein.', effekt: { ruhe: 10 }, ende: 'gut' } } },

  { id: 'behoerdenlegende', titel: 'Frau Lohmann ruft an', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 12, um: '09:30', ohneKind: true, wenn: { skill: ['buerokratie', 5] }, szenen: {
    start: { text: 'Das Rathaus. Frau Lohmann, Zimmer 4.13. Diesmal braucht SIE Hilfe: Formular 88c verweist auf sich selbst. Das halbe Amt steht still.', optionen: [
      { text: 'Hingehen. Langsam. Mit Sonnenbrille.', dann: 'weg' }, { text: '„Bearbeitungszeit fünf bis fünfzehn Wochen“', probe: ['charme', 4], dann: 'rache', sonst: 'weg' } ] },
    weg: { gehe: 'rathaus', hinweis: 'Dem Rathaus helfen. Ja, wirklich.', dann: 'knoten' },
    knoten: { text: 'Du ziehst eine einzige Büroklammer. Der Aktenturm atmet aus. Stempel erklingen. Ein Azubi weint.', effekt: { geld: 80, ich: 20, ruhe: 8, xp: { buerokratie: 2 } }, ende: 'gut' },
    rache: { text: 'Stille am anderen Ende. Dann, voller Respekt: „Touché.“', effekt: { ich: 26, ruhe: 10 }, ende: 'gut' } } },

  { id: 'impftermin', titel: 'Impftermin', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 8, um: '09:30', szenen: {
    start: { text: 'U-Untersuchung mit Piks. {kind} strahlt die Ärztin an. Noch. Du fühlst dich wie Judas mit Wickeltasche.', optionen: [ { text: 'Hingehen', dann: 'weg' } ] },
    weg: { gehe: 'kinderarzt', hinweis: 'Zur U-Untersuchung', dann: 'piks' },
    piks: { text: '„Das merkt es kaum“, sagt die Ärztin. Der Blick von {kind} sagt: Das wird ein Nachspiel haben. In etwa 14 Jahren.', optionen: [
      { text: 'Seifenblasen im genau richtigen Moment', spiel: { art: 'zeitpunkt', schritte: ['Ablenken', 'Pusten', 'Jetzt!'] }, skill: 'medizin', dann: 'blasen', sonst: 'verrat' }, { text: 'Selbst nicht umkippen', probe: ['nerven', 4], dann: 'blasen', sonst: 'kipp' } ] },
    blasen: { text: 'Nicht mal gemerkt! Du bekommst einen Tapferkeitsaufkleber. Du klebst ihn dir auf und trägst ihn drei Tage.', effekt: { naehe: 35, ich: 8, xp: { medizin: 3 } }, ende: 'gut' },
    verrat: { text: 'Ein Schrei, der Glas und Vertrauen zerspringen lässt. Nach vier Minuten ist alles vergessen. Bei {kind}.', effekt: { naehe: -20, ruhe: -10, xp: { medizin: 2 } }, ende: 'schlecht' },
    kipp: { text: 'Du wachst auf der Kinderliege auf. {kind} hält deine Hand. Die Ärztin hat dir auch gleich die Tetanus aufgefrischt.', effekt: { schlaf: 6, naehe: 15, zeit: 25, xp: { medizin: 2 } }, ende: 'egal' } } },

  { id: 'imaginaer', titel: 'Der unsichtbare Freund', satz: '„Für Knut auch.“ Knut ist unsichtbar.', icon: 'frage', ausloeser: 'aktion:kochen', vorrat: true, ab: 9, bis: 12, um: '07:00', unmoeglich: true, szenen: {
    start: { text: '„Für Knut auch.“ Knut ist unsichtbar, 43 Jahre alt, Steuerberater und mag keine Paprika. {kind} besteht auf einem vierten Teller.', optionen: [
      { text: 'Knut nach der Steuererklärung fragen', probe: ['buerokratie', 4], absurd: true, dann: 'steuer', sonst: 'gekraenkt' }, { text: 'Knut höflich den Stuhl zurechtrücken', dann: 'stuhl' },
      { text: 'Fragen, wie es Knut in letzter Zeit so geht', probe: ['beruhigen', 3], dann: 'gefuehl', sonst: 'gekraenkt' } ] },
    steuer: { text: '{kind} lauscht, nickt und übersetzt: „Kinderbetreuungskosten kann man absetzen.“ Das stimmt. Du bekommst 60 Euro wieder. Danke, Knut.', effekt: { geld: 60, ich: 8 }, ende: 'gut' },
    stuhl: { text: 'Knut isst manierlich. Er ist der Einzige am Tisch, der nicht kleckert.', effekt: { naehe: 35, ruhe: 6 }, ende: 'gut' },
    gefuehl: { text: '„Knut hat manchmal Angst im Dunkeln“, sagt {kind} und malt mit dem Finger Kreise auf den Tisch. „Aber nur Knut.“ Am Abend stellst du ein Nachtlicht auf. Für Knut. {kind} bedankt sich in seinem Namen.', effekt: { naehe: 70, ruhe: 10, kxp: { mut: 3 } }, ende: 'gut' },
    gekraenkt: { text: '„Du hast dich auf Knut GESETZT!“ Gedenkminute. Danach will er Nachtisch.', effekt: { naehe: -15, ruhe: -5 }, ende: 'schlecht' } } },

  { id: 'friseur', titel: 'Selbst geschnitten', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '16:30', szenen: {
    start: { text: 'Es war sehr lange sehr still. Du hättest es wissen müssen. {kind} steht vor dir, stolz, mit der Bastelschere. Der Pony ist jetzt eine Meinung.', optionen: [
      { text: 'Angleichen. Nur ein bisschen.', probe: ['basteln', 5], dann: 'frisur', sonst: 'kurz' }, { text: '„Das trägt man jetzt so in Berlin“', probe: ['charme', 4], dann: 'berlin', sonst: 'kurz' } ] },
    frisur: { text: 'Links ein Stück, rechts ein Stück. Es sieht aus wie Absicht! Leopolds Mutter fragt nach dem Salon.', effekt: { ich: 14, naehe: 15 }, ende: 'gut' },
    berlin: { text: 'Drei Tage später tragen vier Kitakinder denselben Schnitt. Der Elternchat brennt.', effekt: { ruhe: 12, naehe: 15 }, ende: 'gut' },
    kurz: { text: 'Links ein Stück, rechts ein Stück, links ein Stück. Es wächst ja nach. Alles wächst nach. Außer dem Kuscheltier, das war auch dran.', effekt: { ruhe: -10, xp: { basteln: 2 } }, ende: 'schlecht' } } },

  { id: 'erster_witz', titel: 'Der erste Witz', ausloeser: 'aktion:troesten', vorrat: true, ab: 8, bis: 12, um: '10:00', szenen: {
    start: { text: '„Klopf, klopf.“ „Wer ist da?“ „Banane.“ „Banane wer?“ {kind} liegt am Boden vor Lachen. Das war schon die Pointe.', optionen: [
      { text: 'Aufrichtig lachen', dann: 'lachen' }, { text: 'Zurückwitzeln', probe: ['improvisation', 4], dann: 'duell', sonst: 'flop' } ] },
    lachen: { text: 'Es folgen 45 weitere Bananenwitze. Bei Nummer 38 lachst du wirklich. Du bist gebrochen, aber glücklich.', effekt: { naehe: 40, ruhe: -2, ich: 6 }, ende: 'gut' },
    duell: { text: '„Klopf, klopf.“ „Wer?“ „Bett.“ „Bett wer?“ „Bettzeit!“ Totenstille. Dann: „Der war gut.“ Ritterschlag.', effekt: { naehe: 30, muede: -5, ich: 14 }, ende: 'gut' },
    flop: { text: '„Das ist nicht lustig. Das ist ja nicht mal eine Banane.“', effekt: { ich: -4, naehe: 10 }, ende: 'egal' } } },

  { id: 'foto', titel: 'Das Familienfoto', ausloeser: 'zeit', vorrat: true, ab: 4, bis: 12, um: '15:00', szenen: {
    start: { text: 'Einmal alle drauf, alle sauber, alle gucken. Für Oma. Die Fotografin hat 45 Minuten und keine eigenen Kinder.', optionen: [
      { text: 'Quietscheente hinter der Kamera', spiel: { art: 'zeitpunkt', schritte: ['Kämmen', 'Hinstellen', 'Klick!'], schwer: 1 }, skill: 'nerven', dann: 'bild', sonst: 'unscharf' }, { text: 'Vier Einzelfotos nehmen und zusammenkleben', probe: ['basteln', 4], dann: 'montage', sonst: 'unscharf' } ] },
    bild: { text: 'Ein Bild von 212 ist perfekt. {partner} blinzelt zwar, aber es ist ein würdevolles Blinzeln.', effekt: { paar: 12, ich: 10, geld: -25 }, ende: 'gut' },
    montage: { text: 'Oma lobt die Natürlichkeit. Du hast ihr nicht gesagt, dass dein Kopf vom Betriebsausflug ist.', effekt: { ich: 16 }, ende: 'gut' },
    unscharf: { text: 'Alle unscharf, einer weint, im Hintergrund brennt etwas. Es wird das Lieblingsbild. Es ist das ehrlichste.', effekt: { paar: 8, ruhe: -5, geld: -25 }, ende: 'egal' } } },
];
