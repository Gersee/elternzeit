// Kapitel 5 bis 8: Kita, Seuchen, eigener Wille
export default [
  { id: 'eingewoehnung', titel: 'Eingewöhnung', ausloeser: 'aktion:kita', ohneKind: true, szenen: {
    start: { text: 'Der Moment ist da. {kind} winkt fröhlich und geht spielen. Alles gut. Nur dein Gesicht macht Sachen.', optionen: [
      { text: 'Erhobenen Hauptes gehen und erst draußen weinen', probe: ['nerven', 2], dann: 'draussen', sonst: 'drinnen' },
      { text: 'Als Topfpflanze getarnt im Flur bleiben', probe: ['improvisation', 3], dann: 'pflanze', sonst: 'enttarnt' } ] },
    draussen: { text: 'Hinter dem Müllhäuschen stehen schon drei Eltern. Jemand reicht dir wortlos ein Feuchttuch.', effekt: { ruhe: 6, ich: 10, xp: { nerven: 2 } }, ende: 'gut' },
    drinnen: { text: 'Die Erzieherin nimmt dich auf den Schoß. „Alles gut, {ich}. {kind} schafft das. Du auch.“', effekt: { ruhe: 4, ich: 4, xp: { nerven: 1 } }, ende: 'egal' },
    pflanze: { text: 'Eine Stunde als Ficus. Du siehst: Es lacht, es teilt, es isst Rohkost. Rohkost! Wer IST dieses Kind?', effekt: { ruhe: 14, zeit: 60, xp: { improvisation: 1 } }, ende: 'gut' },
    enttarnt: { text: 'Ein Dreijähriger gießt dich. Danach weiß es das ganze Haus.', effekt: { ruhe: -4, zeit: 15 }, ende: 'schlecht' } } },

  { id: 'kita_anruf_schuhe', titel: 'Die Kita ruft an', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 9, um: '11:00', ohneKind: true, kitaZeit: true, szenen: {
    start: { text: 'KITA steht auf dem Display. Dein Herz setzt aus, dein Leben zieht vorbei. „Nichts Schlimmes! Es fehlen nur die Hausschuhe. Und die Wechselhose. Und ein gerahmtes Familienfoto. Bis zwölf?“', optionen: [
      { text: 'Alles in einem Rutsch packen', spiel: { art: 'merken', symbole: ['schuh', 'hose', 'bild', 'herz'] }, skill: 'logistik', dann: 'gepackt', sonst: 'halb' },
      { text: '„Die sind schon unterwegs!“', probe: ['ausreden', 3], dann: 'aufschub', sonst: 'halb' } ] },
    gepackt: { gehe: 'kita', hinweis: 'Hausschuhe zur Kita bringen', dann: 'abgabe' },
    abgabe: { text: 'Hausschuhe, beschriftet. Hose, beschriftet. Foto, beschriftet. Du hast aus Schwung auch die Erzieherin beschriftet.', effekt: { ruhe: 10, xp: { logistik: 3 } }, ende: 'gut' },
    aufschub: { text: 'Technisch gesehen ist alles unterwegs. Seit dem Urknall.', effekt: { ruhe: 6, xp: { ausreden: 1 } }, ende: 'gut' },
    halb: { text: 'In der Tasche: ein Hausschuh, Größe 43, und ein Foto von eurem Drucker. Die Kita leiht euch was aus der Kiste der Schande.', effekt: { ruhe: -8 }, ende: 'schlecht' } } },

  { id: 'erste_schritte', titel: 'Der erste Schritt', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 5, um: '16:30', szenen: {
    start: { text: '{kind} lässt das Sofa los. Ein Schritt. Zwei. Drei! Direkt in deine Arme. {partner} ist gerade beim Altglas.', effekt: { ruhe: 15, naehe: 40 }, optionen: [
      { text: '{partner} sofort anrufen und alles erzählen', dann: 'ehrlich' },
      { text: 'Nichts sagen. Gleich passiert „das erste Mal“ noch mal.', probe: ['ausreden', 3], dann: 'geheim', sonst: 'verplappert' } ] },
    ehrlich: { text: '{partner} rennt mit dem Korb voller Flaschen heim. Es scheppert durch die ganze Straße. Ihr weint zu dritt.', effekt: { paar: 22 }, ende: 'gut' },
    geheim: { text: '{partner} sieht „den allerersten Schritt“ und strahlt. Du nimmst es mit ins Grab. In dieses eine Spiel hier und ins Grab.', effekt: { paar: 28, xp: { ausreden: 2 } }, ende: 'gut' },
    verplappert: { text: '„Und dieses Mal sogar ohne Hinfallen!“, rufst du. Dieses Mal. Au weia.', effekt: { paar: -10 }, ende: 'schlecht' } } },

  { id: 'elternchat', titel: '148 neue Nachrichten', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 11, um: '07:00', ohneKind: true, szenen: {
    start: { text: 'Gruppe „Regenbogenfrösche“: 148 Nachrichten seit 22 Uhr. Auslöser: „Wem gehört diese Mütze?“ Es ist eskaliert.', optionen: [
      { text: 'Alles lesen', dann: 'lesen' },
      { text: 'Gruppe stumm schalten. Für 82 Jahre.', dann: 'stumm' },
      { text: 'Einen versöhnlichen Schlusssatz schreiben', probe: ['charme', 4], dann: 'frieden', sonst: 'oel' } ] },
    lesen: { text: 'In Nachricht 97, zwischen zwei Sprachnachrichten: „Übrigens: Hand-Fuß-Mund geht rum.“ Du wäschst dir präventiv alles.', effekt: { ruhe: -8, zeit: 25, xp: { medizin: 3 } }, ende: 'egal' },
    stumm: { text: 'Ruhe. Später stellt sich heraus: Es war deine Mütze.', effekt: { ruhe: 12 }, ende: 'gut' },
    frieden: { text: '„Ist nicht jede Mütze ein bisschen unsere Mütze?“ 31 Herzen. Du bist für das Amt der Elternvertretung im Gespräch. Sei vorsichtig.', effekt: { ich: 14, xp: { charme: 1 } }, ende: 'gut' },
    oel: { text: 'Du hast ein Emoji benutzt, das für die eine Hälfte „Danke“ heißt und für die andere „Krieg“.', effekt: { ruhe: -12 }, ende: 'schlecht' } } },

  { id: 'fieberanruf', titel: '37,9 Grad', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 9, um: '10:15', ohneKind: true, kitaZeit: true, szenen: {
    start: { text: 'KITA. Du hast dich gerade hingesetzt. „{kind} hat 37,9. Sie müssten bitte sofort kommen.“ Im Hintergrund lacht {kind} und rennt.', optionen: [{ text: 'Unterwegs', dann: 'holen' }] },
    holen: { gehe: 'kita', hinweis: '{kind} aus der Kita abholen', dann: 'tuer' },
    tuer: { text: 'Kaum an der frischen Luft: 36,8. Kerngesund. Zurück darf es trotzdem nicht: 24 Stunden Regel.', effekt: { kind: 'dabei', merke: 'krank' }, optionen: [{ text: 'Sicherheitshalber zur Kinderärztin', dann: 'arzt' }, { text: 'Heim, Zwieback, Decke, Schnabeltasse', dann: 'daheim' }] },
    arzt: { gehe: 'kinderarzt', hinweis: 'Zur Kinderärztin', dann: 'wartezimmer' },
    wartezimmer: { text: 'Das Wartezimmer. Hier tauschen Viren ihre Visitenkarten. {kind} leckt am Aquarium.', optionen: [
      { text: 'Alles mit Feuchttüchern abwischen, auch die anderen Kinder', probe: ['medizin', 3], dann: 'sauber', sonst: 'drei' },
      { text: 'Vordrängeln mit einem sehr überzeugenden Husten', probe: ['charme', 3], dann: 'vorne', sonst: 'drei' } ] },
    sauber: { text: 'Die Ärztin sieht das glänzende Wartezimmer und schreibt dir ein Rezept: für dich, eine Tafel Nussschokolade, einzunehmen sofort.', effekt: { ruhe: 12, tuecher: -2, zeit: 30, xp: { medizin: 3 } }, ende: 'gut' },
    vorne: { text: '„Das ist ein Infekt.“ „Kann man was machen?“ „Warten.“ Neun Semester Medizin, und sie hat recht.', effekt: { ruhe: 4, zeit: 25, xp: { medizin: 2 } }, ende: 'gut' },
    drei: { text: 'Ihr kommt mit null Diagnosen und drei neuen Infekten nach Hause. Einer davon hat einen Namen, den die Ärztin googeln musste.', effekt: { ruhe: -12, schlaf: -8, zeit: 60, xp: { medizin: 2 } }, ende: 'schlecht' },
    daheim: { text: 'Auf dem Sofa, unter der Decke, heißer kleiner Kopf auf deiner Brust. Die Arbeit kann warten. Sie wird es dir nie verzeihen.', effekt: { naehe: 50, ruhe: 6, geld: -10, zeit: 30 }, ende: 'gut' } } },

  { id: 'medizin_geben', titel: 'Drei Milliliter', ausloeser: 'zeit', vorrat: true, ab: 5, bis: 9, um: '17:00', szenen: {
    start: { text: 'Drei Milliliter Saft, Geschmack „Erdbeere“. {kind} presst die Lippen zusammen. Du hast zwei Hände. Es hat gefühlt neun.', optionen: [
      { text: 'Saft im Joghurt verstecken', probe: ['ausreden', 4], dann: 'joghurt', sonst: 'wand' },
      { text: 'Erst bekommt Herr Möhrle einen Löffel', probe: ['charme', 3], dann: 'moehrle', sonst: 'wand' },
      { text: 'Schnell und beherzt', spiel: { art: 'zeitpunkt', schritte: ['Ablenken', 'Mund auf!', 'Rein damit'] }, skill: 'medizin', dann: 'treffer', sonst: 'wand' } ] },
    joghurt: { text: 'Aufgegessen. {kind} lobt den Joghurt. Du fühlst dich wie {w:eine sehr gute Giftmischerin|ein sehr guter Giftmischer} im Dienste des Guten.', effekt: { xp: { medizin: 3 } }, ende: 'gut' },
    moehrle: { text: 'Der Hase zeigt sich tapfer. {kind} will tapferer sein. Seitdem hat Herr Möhrle rosa Zähne.', effekt: { naehe: 20, xp: { medizin: 3 } }, ende: 'gut' },
    treffer: { text: 'Drin. Geschluckt. Beide überrascht.', effekt: { xp: { medizin: 3 } }, ende: 'gut' },
    wand: { text: 'Die Wand hat jetzt kein Fieber mehr. Sie ist außerdem rosa.', effekt: { ruhe: -10, xp: { medizin: 1 } }, ende: 'schlecht' } } },

  { id: 'nicht_raus', titel: 'Schneeanzug im Juli', satz: '„Nur im Schneeanzug.“ Bei 29 Grad.', icon: 'jacke', ausloeser: 'tuer', vorrat: true, ab: 6, bis: 9, um: '06:30', unmoeglich: true, szenen: {
    start: { text: 'Draußen sind es 29 Grad. {kind} geht nur im Schneeanzug aus dem Haus. Oder gar nicht. Oder nackt. Es ist gesprächsbereit.', optionen: [
      { text: '„Möchtest du die rote oder die blaue Hose?“', probe: ['verhandeln', 4], dann: 'hose', sonst: 'keine' },
      { text: 'Den Juli absagen. Jemand muss im Rathaus anrufen.', probe: ['buerokratie', 6], absurd: true, dann: 'januar', sonst: 'keine' },
      { text: '„Gut, dann ziehe ich den Schneeanzug an“', probe: ['improvisation', 3], absurd: true, dann: 'selbst', sonst: 'keine' },
      { text: 'Schneeanzug. Du suchst dir deine Schlachten aus.', dann: 'anzug' } ] },
    hose: { text: 'Die Illusion der freien Wahl. Seit Jahrtausenden bewährt in Politik und Kinderzimmer.', effekt: { ruhe: 10, xp: { verhandeln: 2 } }, ende: 'gut' },
    selbst: { text: 'Er reicht dir bis zum Knie. {kind} lacht so sehr, dass es vergisst, was es wollte. Der Nachbar fotografiert.', effekt: { naehe: 25, ruhe: 8 }, ende: 'gut' },
    keine: { text: '„KEINE HOSE!“ Ihr sitzt eine halbe Stunde im Flur. Dann will {kind} raus. Und zwar sofort. Wo bleibst du denn?', effekt: { ruhe: -14, zeit: 30, xp: { nerven: 2 } }, ende: 'schlecht' },
    januar: { text: '„Für Ihre Straße können wir Januar anbieten“, sagt Frau Lohmann. „Aber nur bis zur Ecke.“ Es ist ein schmaler Streifen Winter, mit Flocken, 80 Meter lang. {kind} stapft hindurch, perfekt gekleidet. An der Ecke zieht es den Anzug freiwillig aus. Es ist ja Juli.', effekt: { naehe: 55, luft: 35, ich: 18, zeit: 20 }, ende: 'gut' },
    anzug: { text: 'Ihr geht spazieren wie ein Mensch und ein Astronaut. „Ist dem nicht zu warm?“, fragen elf Personen. Nach 200 Metern trägst du den Anzug.', effekt: { ruhe: -3, luft: 10 }, ende: 'egal' } } },

  { id: 'banane', titel: 'Die zerbrochene Banane', satz: '„Die ist kaputt. Mach die wieder zusammen!“', icon: 'banane', ausloeser: 'aktion:kochen', vorrat: true, ab: 6, bis: 9, um: '15:00', unmoeglich: true, szenen: {
    start: { text: 'Die Banane ist durchgebrochen. {kind} wollte sie ganz. Es hält dir beide Hälften hin: „Die ist kaputt. Mach die wieder zusammen!“ Die Unterlippe bebt.', effekt: { naehe: -30 }, optionen: [
      { text: 'Mit Zahnstocher und ruhiger Hand operieren', spiel: { art: 'zeitpunkt', schritte: ['Ansetzen', 'Ausrichten', 'Fixieren'] }, skill: 'basteln', absurd: true, dann: 'op', sonst: 'nochmehr' },
      { text: 'Notaufnahme. Es ist ein glatter Bruch.', probe: ['medizin', 5], absurd: true, dann: 'gips', sonst: 'nochmehr' },
      { text: '„Das ist eine Zwillingsbanane. Sehr selten.“', probe: ['ausreden', 4], dann: 'zwilling', sonst: 'expertise' },
      { text: 'Neue Banane holen', dann: 'neu' } ] },
    op: { text: 'Die Naht hält. Du überreichst eine reparierte Banane. {kind}: „Will Apfel.“', effekt: { naehe: 40, xp: { basteln: 2 } }, ende: 'gut' },
    zwilling: { text: 'Ehrfurcht. {kind} erzählt noch wochenlang davon. In der Kita wollen jetzt alle eine Zwillingsbanane. Der Elternchat hat Fragen.', effekt: { naehe: 45, ruhe: 8 }, ende: 'gut' },
    expertise: { text: '„NEIN. IST PUTT.“ Du hast es mit einer Fachkraft zu tun.', effekt: { ruhe: -10 }, optionen: [{ text: 'Neue Banane holen', dann: 'neu' }] },
    nochmehr: { text: 'Jetzt sind es vier Teile. Du hast es schlimmer gemacht, Frankenstein.', effekt: { ruhe: -10 }, optionen: [{ text: 'Neue Banane holen', dann: 'neu' }] },
    gips: { text: 'Mit Puls, Mundschutz und einer Mullbinde aus der Hausapotheke. {kind} hält der Banane die Hand. „Sechs Wochen nicht belasten“, sagst du. Sie liegt jetzt in der Obstschale auf der Intensivstation. Der Apfel daneben hat Besuchsrecht.', effekt: { naehe: 55, ich: 14, ruhe: 6, zeit: 20 }, ende: 'gut' },
    neu: { text: 'Falsch. Es muss DIESE Banane sein. Ihr sitzt auf dem Küchenboden und trauert. Dann isst {kind} beide Hälften. Einfach so.', effekt: { naehe: 25, hunger: 15, ruhe: -5, zeit: 20, xp: { nerven: 2 } }, ende: 'egal' } } },

  { id: 'planungstag', titel: 'Pädagogischer Planungstag', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 8, um: '07:00', szenen: {
    start: { text: 'Zettel an der Kitatür, Foto im Chat, seit sechs Wochen bekannt: HEUTE GESCHLOSSEN. Du hast in 30 Minuten eine Videokonferenz.', optionen: [
      { text: 'Kind als „neue Praktikumskraft“ vorstellen', probe: ['charme', 4], dann: 'praktikum', sonst: 'bagger' },
      { text: '„Kamera ist kaputt, Mikro auch, ich höre nur zu“', probe: ['ausreden', 3], dann: 'stumm', sonst: 'bagger' } ] },
    praktikum: { text: '{kind} sagt zum Quartalsbericht: „Das ist langweilig.“ Der Vorstand nickt. Das Projekt wird gestrichen. Alle sind dankbar.', effekt: { geld: 60, ich: 12, zeit: 40 }, ende: 'gut' },
    stumm: { text: 'Du kochst, wischst und nickst. Am Ende bekommst du ein Lob für deine konzentrierte Zurückhaltung.', effekt: { geld: 35, hunger: 20, zeit: 40 }, ende: 'gut' },
    bagger: { text: 'Mikro war an. 14 Kolleginnen und Kollegen kennen jetzt die Umstände auf eurer Toilette. In Echtzeit.', effekt: { geld: 15, ruhe: -14, zeit: 40 }, ende: 'schlecht' } } },

  { id: 'jetzt_sofort', titel: 'Muss mal', ausloeser: 'aktion:spielplatz', vorrat: true, ab: 8, bis: 10, um: '10:00', szenen: {
    start: { text: '„Muss mal.“ Ihr seid auf dem Spielplatz. Vor zwei Minuten musste es noch nicht. Verbleibende Zeit: etwa vierzig Sekunden.', effekt: { windel: -80 }, optionen: [
      { text: 'Abhalten hinter dem Busch, Tarnung: Picknickdecke', probe: ['improvisation', 4], dann: 'busch', sonst: 'nass' },
      { text: 'Sprint zum Café!', dann: 'lauf' } ] },
    busch: { text: 'Niemand hat etwas gesehen. Außer einem Dackel. Der Dackel nickt anerkennend.', effekt: { windel: 95, xp: { improvisation: 2 } }, ende: 'gut' },
    lauf: { gehe: 'cafe', hinweis: 'SCHNELL! Zur Toilette im Café', dann: 'schluessel' },
    schluessel: { text: '„Toilette nur für Gäste. Der Schlüssel hängt an der Kuhglocke.“ Dein Kind tanzt. Es ist kein Freudentanz.', optionen: [
      { text: '„Einen Espresso. Und alles, was Sie wollen.“', dann: 'geschafft', effekt: { geld: -4 } },
      { text: 'Das Kind sprechen lassen', probe: ['charme', 3], dann: 'geschafft', sonst: 'nass' } ] },
    geschafft: { text: 'Geschafft. Von innen klingt es wie ein Gebirgsbach. Applaus aus dem Gastraum.', effekt: { windel: 95, ruhe: 10, ich: 5 }, ende: 'gut' },
    nass: { text: 'Zu spät. Deine Jacke ist nun ein Rock. {kind} findet ihn „schick“ und behält ihn.', effekt: { windel: 70, ruhe: -8, xp: { nerven: 2 } }, ende: 'schlecht' } } },

  { id: 'mond', titel: 'Der Mond, bitte', satz: '„Ich will den Mond mal halten!“', icon: 'mond', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 10, um: '18:00', unmoeglich: true, szenen: {
    start: { text: '{kind} steht am Fenster. „Ich will den Mond mal halten!“ „Der Mond ist sehr weit weg.“ „Dann hol die Leiter.“ Der Tonfall lässt keinen Spielraum.', effekt: { naehe: -25 }, optionen: [
      { text: 'Den Mond im Waschbecken fangen', probe: ['improvisation', 5], dann: 'becken', sonst: 'nochmond' },
      { text: 'Ihn holen. Leiter, Wäscheleine, Aufzugsdach vom Rathaus.', probe: ['logistik', 7], absurd: true, dann: 'geholt', sonst: 'nochmond' },
      { text: 'Einen Mond basteln. Aus Pappe, Alufolie, Ehrgeiz.', probe: ['basteln', 4], dann: 'pappe', sonst: 'kaese' },
      { text: 'Bei der Raumfahrtbehörde anrufen. Auf Lautsprecher.', probe: ['charme', 5], absurd: true, dann: 'esa', sonst: 'nochmond' } ] },
    becken: { text: 'Fenster auf, Wasser rein, Licht aus. Da schwimmt er. {kind} streichelt ihn, bis er Wellen schlägt. Du merkst dir diesen Abend.', effekt: { naehe: 60, ruhe: 20, ich: 8 }, ende: 'gut' },
    pappe: { text: 'Er glänzt. Er hat Krater vom Nudelsieb. Er hängt ab jetzt über dem Bett und kippt nachts um 3 auf jemanden.', effekt: { naehe: 50, zeit: 30, xp: { basteln: 2 } }, ende: 'gut' },
    kaese: { text: 'Es sieht aus wie ein Käse. {kind} beißt hinein. Es ist Pappe. Das Vertrauen ist erschüttert.', effekt: { ruhe: -8, zeit: 30, xp: { basteln: 2 } }, ende: 'schlecht' },
    esa: { text: 'Eine Nachtschicht mit Herz: „Der Mond ist gerade verliehen. Ab morgen steht er wieder am Himmel.“ Offizieller geht es nicht.', effekt: { naehe: 55, ruhe: 14 }, ende: 'gut' },
    geholt: { text: 'Er ist leichter, als man denkt, und kalt wie ein Kissen auf der anderen Seite. {kind} hält ihn mit beiden Armen, das Kinn darauf. Die Wohnung ist voller Silber. „Jetzt muss er wieder hoch“, sagt es irgendwann. „Sonst findet keiner nach Hause.“ Ihr hängt ihn zurück. Etwas schief.', effekt: { naehe: 90, ich: 24, ruhe: 14, zeit: 40, merke: 'mond' }, ende: 'gut' },
    nochmond: { text: '„Dann will ich einen ANDEREN Mond.“ Du erklärst die Astronomie. Es hilft nicht. Es hat noch nie geholfen.', effekt: { ruhe: -12, zeit: 20 }, ende: 'schlecht' } } },
];
