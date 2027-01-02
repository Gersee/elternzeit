// Schauplätze: eigene Karten, in die man hineinwarpt. Die Tagesuhr steht, dafür läuft hier eine eigene.
//
// karte      Jedes Zeichen ist ein Feld:
//              # Wand   . Boden   , Wiese   ~ Wasser   : Sand   = Weg   P Start   A Ausgang
//              R Regal  K Kasse   S Stuhl   T Tisch   C Sofa   B Busch   Y Baum   Z Zaun   G Garderobe   O Bühne
//              Ziffern = Ziele, kleine Buchstaben = Verlockungen (beide unten beschrieben)
// ziele      { zeichen, name, bild, tun, szene?, kinder?: so viele müssen dabei sein, dauer?: Sekunden stehen bleiben, skill?: macht es pro Level 5 % schneller }
//            spiel: { art } statt dauer, skill macht es leichter, punkte: [geschafft, nicht geschafft], sonst [2, 1]. Mit dann / sonst geht es danach in einer Szene weiter, geschafft oder nicht. Ohne sonst muss man es noch mal versuchen
//            spiel.titel = Überschrift im Spiel, sonst der Name des Ziels
// ereignisse { nach: Sekunden, szene } oder { nach, ab?: Kapitel, name, spiel, skill, punkte, dann, sonst }, auch ohne Fahrt
// amAusgang  Minispiel, bevor es durch den Ausgang geht: { ab: Kapitel, name, spiel, skill, punkte, gut, schlecht, effektSchlecht }
// verlockungen { zeichen, name, bild, ruf, chaos, szene? }   zieht Kinder an. Kommt eines an, steigt das Chaos.
// gross      optional: Bild größer malen (Standard 1.8)
// kinder     Namen aus kinder.js. Das eigene Kind ist immer dabei ('eigenes: false' schaltet es ab).
// gewinn     'ziele' (alles erledigen, dann zum Ausgang) oder 'zeit' (durchhalten bis zum Schluss)
// licht      'nacht' = dunkel. eigenLust = Sekunden, bis das eigene Kind abgelenkt wird. krabbelt = Babys krabbeln
// szenen     wie bei Quests, ende: 'weiter' oder 'flucht'. Zusätzliche Effekte: chaos, sek (Sekunden auf der Uhr)
// ergebnis   gut | schlecht | flucht, jeweils text und effekt; folge = Quest, die direkt danach startet
export default [
  { id: 'supermarkt', titel: 'Supermarkt', auftrag: 'Alles von der Liste holen, dann zur Kasse. Und {kind} von der Süßigkeitenwand fernhalten.', sekunden: 65, minuten: 50, boden: 'fliesen', gewinn: 'ziele',
    karte: [
      '######################',
      '#1.....2.....t..3....#',
      '#....................#',
      '#..RRRRR....RRRRRR...#',
      '#....................#',
      '#.s................4.#',
      '#..RRRRR....RRRRRR...#',
      '#....................#',
      '#...........w........#',
      '#..RRRRR....RRRRRR.5.#',
      '#....................#',
      '#..K..K..K.....q.....#',
      '#....................#',
      '#...P........A.......#',
      '######################'],
    kinder: ['mats'],
    ziele: [
      { zeichen: '1', name: 'Windeln', bild: 'windel', tun: 'Einpacken' }, { zeichen: '2', name: 'Feuchttücher', bild: 'tuch', tun: 'Einpacken' },
      { zeichen: '3', name: 'Möhren', bild: 'moehre', tun: 'Einpacken' }, { zeichen: '4', name: 'Nudeln', bild: 'nudel', tun: 'Einpacken' }, { zeichen: '5', name: 'Kaffee', bild: 'kaffee', tun: 'Einpacken' } ],
    ausgang: 'Kasse',
    amAusgang: { ab: 5, name: 'Guck mal da!', spiel: { art: 'guckmal' }, skill: 'ablenken', punkte: [3, 1], gut: 'Bezahlt, eingepackt, draußen. {kind} hat die Schokolade nicht gesehen. Du hast ihr im Vorbeigehen zugezwinkert.', schlecht: 'Der Blick ist angekommen. Jetzt liegt auf dem Band eine Tüte mit Glitzer. Niemand weiß, was drin ist. Sie kostet 4 Euro.', effektSchlecht: { geld: -4, ruhe: -5 } },
    verlockungen: [
      { zeichen: 's', name: 'Süßigkeitenwand', bild: 'bonbon', ruf: 'DAS DA!', chaos: 10, szene: 'suess' },
      { zeichen: 't', name: 'Tomatenturm', bild: 'tomaten', ruf: 'Ich schieb den Wagen!', chaos: 25, szene: 'turm' },
      { zeichen: 'w', name: 'Pfandautomat', bild: 'automat', ruf: 'Piep! Piep! Piep!', chaos: 12 },
      { zeichen: 'q', name: 'Quengelzone', bild: 'bonbon', ruf: 'BIIIITTEEEE!', chaos: 12, szene: 'boden' } ],
    szenen: {
      suess: { text: '{kind} hat beide Arme voll Schokoriegel und den Blick eines Drachen auf seinem Hort.', optionen: [
        { text: '„Einen. Für nach dem Essen.“', probe: ['verhandeln', 4], dann: 'einer', sonst: 'wut' }, { text: '„Die sind nur Deko“', probe: ['ausreden', 4], dann: 'deko', sonst: 'wut' }, { text: '„Kannst du sie nach Größe sortieren?“', probe: ['kind:geduld', 3], dann: 'sortiert', sonst: 'wut' } ] },
      einer: { text: 'Handschlag. Der Riegel wird mit beiden Händen getragen wie eine Kronjuwele.', effekt: { chaos: -15, geld: -1, kxp: { geduld: 2 } }, ende: 'weiter' },
      deko: { text: '„Ach so.“ Es legt alles zurück. Du kannst selbst kaum fassen, dass das ging.', effekt: { chaos: -15 }, ende: 'weiter' },
      sortiert: { text: 'Vier Minuten Hochkonzentration. Das Regal war noch nie so ordentlich.', effekt: { chaos: -25, kxp: { geduld: 2 } }, ende: 'weiter' },
      wut: { text: 'Wutanfall, Kategorie 4. Im Kühlregal beschlagen die Scheiben. Ein Joghurt fällt um, aus Solidarität.', effekt: { chaos: 22, ruhe: -6, xp: { nerven: 1 } }, ende: 'weiter' },
      turm: { text: '{kind} wollte den Wagen schieben. Der Wagen wollte in den Tomatenturm. 214 Strauchtomaten sind jetzt in Bewegung. Eine Verkäuferin biegt um die Ecke.', optionen: [
        { text: 'Charmant lächeln: „Die lagen sehr mutig“', probe: ['charme', 4], dann: 'betoert', sonst: 'streng' },
        { text: 'Pfeifen und hoffen, dass niemand was macht', probe: ['glueck', 4], dann: 'glueck', sonst: 'streng' },
        { text: 'Gemeinsam aufsammeln', dann: 'sammeln' },
        { text: 'Kind schnappen und ABHAUEN', dann: 'weg' } ] },
      betoert: { text: '„Ich hab auch drei“, sagt sie, lacht und kickt eine Tomate unters Regal. „Gehen Sie. Ich hab nichts gesehen.“', effekt: { chaos: -20, xp: { charme: 1 } }, ende: 'weiter' },
      glueck: { text: 'Genau in diesem Moment lässt Kasse 2 ein Glas Gurken fallen. Alle rennen zu den Gurken. Du glaubst wieder an etwas.', effekt: { chaos: -20 }, ende: 'weiter' },
      streng: { text: '„Wer hat DAS gemacht?“ {kind} zeigt sofort auf dich.', effekt: { chaos: 20, ruhe: -8 }, ende: 'weiter' },
      sammeln: { text: 'Ihr kniet nebeneinander. {kind} poliert jede einzeln am Pulli. Das kostet Zeit, aber der Turm ist jetzt höher als vorher.', effekt: { sek: -14, chaos: -10, kxp: { geduld: 2 } }, ende: 'weiter' },
      weg: { text: 'Du rennst. Unter dem Arm ein Kind, das „TOMATEN!“ jubelt. Hinter dir das Quietschen von Dienstschuhen.', ende: 'flucht' },
      boden: { text: 'Kurz vor der Kasse. {kind} liegt flach auf den Fliesen und wird schwer wie ein Klavier.', optionen: [
        { text: 'Danebenlegen', probe: ['nerven', 4], dann: 'liegen', sonst: 'wut' }, { text: '„Wer legt die Sachen aufs Band? Ich brauche einen Profi“', probe: ['verhandeln', 4], dann: 'profi', sonst: 'wut' }, { text: 'Kaufen. Frieden hat seinen Preis.', dann: 'kaufen' } ] },
      liegen: { text: '{kind} hält inne und sieht sich peinlich berührt um. „{w:Mama|Papa}, steh auf. Die Leute!“ Die Schlange klatscht.', effekt: { chaos: -30, ich: 10, kxp: { mut: 1 } }, ende: 'weiter' },
      profi: { text: 'Mit heiligem Ernst sortiert {kind} das Band nach Farben. Die Kassiererin bietet einen Ausbildungsplatz an.', effekt: { chaos: -30, kxp: { selbst: 3 } }, ende: 'weiter' },
      kaufen: { text: 'Frieden für 4,80 Euro. Weltgeschichtlich gesehen ein Schnäppchen.', effekt: { chaos: -20, geld: -5 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Alles auf der Liste, Kind an der Hand, Würde an der Kasse vergessen. Ein voller Erfolg.', effekt: { ruhe: 12, xp: { logistik: 3 } }, einkauf: true },
      schlecht: { text: 'Durchsage: „Die Familie mit den Tomaten bitte zum Ausgang.“ Du hast genau die Hälfte. Es ist die falsche Hälfte.', effekt: { ruhe: -12, windeln: 3, tuecher: 2, essen: 3, geld: -12, xp: { nerven: 2 } } },
      flucht: { text: 'Draußen. Frei! Eine Hand legt sich auf deine Schulter.', effekt: { ruhe: -6 }, folge: 'detektiv' } } },

  { id: 'spielplatz', titel: 'Spielplatz', auftrag: '{kind} will alles einmal machen. Du willst einmal mit einem Erwachsenen reden. Beides gleichzeitig.', sekunden: 60, minuten: 60, boden: 'wiese', gewinn: 'ziele',
    karte: [
      'ZZZZZZZZZZZZZZZZZZZZZZ',
      'Z,,Y,,,,,,,,,,,,,Y,,,Z',
      'Z,,,,1,,,,,,,2,,,,,,,Z',
      'Z,,,,,,,,,,,,,,,,,p,,Z',
      'Z,,::::::,,,,,,,,,,,,Z',
      'Z,,:::3::,,,,,,,,B,,,Z',
      'Z,,:::::e,,,,,,,,,,,,Z',
      'Z,,::::::,,,,4,,,,,,,Z',
      'Z,,,,,,,,,,,SS,,,,,,,Z',
      'Z,B,,,,,,,,,,,,,,,,k,Z',
      'Z,,,,,,,,,,,,,,,,,,,,Z',
      'Z,,,Y,,,,P,,,,,,,Y,,,Z',
      'ZZZZZZZZZ=ZgZZZZZZZZZZ'],
    kinder: ['leopold', 'mia', 'anton'],
    ziele: [
      { zeichen: '1', name: 'Rutsche', bild: 'rutsche', tun: 'Auffangen', kinder: 1, eigenes: true }, { zeichen: '2', name: 'Schaukel', bild: 'schaukel', tun: 'Anschubsen', kinder: 1, eigenes: true },
      { zeichen: '3', name: 'Sandburg', bild: 'burg', tun: 'Bauen', kinder: 1, eigenes: true }, { zeichen: '4', name: 'Gespräch auf der Bank', bild: 'reden', tun: 'Reden', spiel: { art: 'auge', titel: 'Nur ein Auge' }, skill: 'radar', punkte: [3, 1], dann: 'gespraech', sonst: 'plumps' } ],
    verlockungen: [
      { zeichen: 'p', name: 'Pfütze', bild: 'pfuetze', ruf: 'Pfützeeee!', chaos: 14 },
      { zeichen: 'e', name: 'Fremde Schaufel', bild: 'schaufel', ruf: 'MEINE Schaufel!', chaos: 16, szene: 'schaufel' },
      { zeichen: 'k', name: 'Hundekeks', bild: 'keks', ruf: 'Oh, ein Keks.', chaos: 18, szene: 'keks' },
      { zeichen: 'g', name: 'Offenes Tor', bild: 'tor', ruf: 'Tschühüüüs!', chaos: 24 } ],
    szenen: {
      gespraech: { text: 'Ein Gespräch mit Anfang, Mitte und Ende. Ihr habt beide kurz vergessen, wie das geht. {kind} winkt von oben.', effekt: { freunde: 26, kxp: { mut: 1 } }, ende: 'weiter' },
      plumps: { text: '„Wo waren wir?“ Niemand weiß es mehr. Ihr pustet abwechselnd auf ein Knie.', effekt: { freunde: 10, chaos: 8 }, ende: 'weiter' },
      schaufel: { text: 'Zwei Kinder, eine rote Schaufel. Drei weitere Schaufeln liegen unbeachtet daneben. Die anderen Eltern sehen interessiert zu, was du jetzt tust.', optionen: [
        { text: 'Friedensverhandlung mit Eieruhr', probe: ['verhandeln', 4], dann: 'frieden', sonst: 'krieg' }, { text: '{kind} selbst machen lassen', probe: ['kind:mut', 3], dann: 'selbst', sonst: 'krieg' }, { text: 'Sehr laut von der BLAUEN Schaufel schwärmen', probe: ['ausreden', 4], dann: 'blau', sonst: 'krieg' } ] },
      frieden: { text: 'Drei Minuten du, drei Minuten ich. Das Abkommen hält länger als manches aus Genf.', effekt: { chaos: -20, kxp: { geduld: 2 } }, ende: 'weiter' },
      selbst: { text: '„Wollen wir zusammen?“, sagt {kind}. Du suchst kurz nach der versteckten Kamera.', effekt: { chaos: -30, naehe: 10, kxp: { mut: 3 } }, ende: 'weiter' },
      blau: { text: 'Jetzt wollen alle die blaue. Aber das ist das Problem der anderen.', effekt: { chaos: -15 }, ende: 'weiter' },
      krieg: { text: 'Es fliegt Sand. Es fallen Worte. „Du kommst NICHT zu meinem Geburtstag!“ Der Geburtstag ist in elf Monaten.', effekt: { chaos: 20, ruhe: -5 }, ende: 'weiter' },
      keks: { text: '{kind} kaut. Der Dackel sieht seinen Keks verschwinden. Sein Mensch sieht dich an.', optionen: [
        { text: '„Bio?“', probe: ['charme', 3], dann: 'bio', sonst: 'husten' }, { text: 'Abwarten. Wird schon.', probe: ['glueck', 3], dann: 'bio', sonst: 'husten' } ] },
      bio: { text: '„Mit Lachs und Leinsamen.“ Es ist das Gesündeste, was {kind} diese Woche gegessen hat.', effekt: { chaos: -12, hunger: 10, kxp: { essen: 2 } }, ende: 'weiter' },
      husten: { text: '{kind} bellt. Aus Spaß. Hoffentlich.', effekt: { chaos: 10, ruhe: -4 }, ende: 'weiter' } },
    ausgang: null,
    ergebnis: {
      gut: { text: 'Gerutscht, geschaukelt, gebuddelt und acht vollständige Sätze mit einem Erwachsenen gewechselt. Ein Rekord.', effekt: { luft: 90, naehe: 40, ruhe: 10, xp: { nerven: 2 }, kxp: { mut: 2 } } },
      schlecht: { text: 'Ihr geht. {kind} waagerecht unter deinem Arm, einen fremden Schuh in der Hand. Der eigene bleibt als Pfand im Sand.', effekt: { luft: 70, ruhe: -12, xp: { nerven: 3 } } } } },

  { id: 'garderobe', titel: 'Kita-Garderobe', auftrag: 'Alles einsammeln, was {kind} gehört. {kind} spielt derweil „Ich wohne jetzt hier“.', sekunden: 50, minuten: 25, boden: 'linoleum', gewinn: 'ziele',
    karte: [
      '####################',
      '#GGGG.GGGG.GGGG.GGG#',
      '#1.....2......3....#',
      '#..................#',
      '#..SS....TT....SS..#',
      '#..................#',
      '#b...........4.....#',
      '#....SS............#',
      '#..............TT..#',
      '#...5......m.......#',
      '#..................#',
      '#..P........l...A..#',
      '####################'],
    kinder: ['emil', 'lotte', 'frida', 'mats'],
    ziele: [
      { zeichen: '1', name: 'Linker Gummistiefel', bild: 'schuh', tun: 'Finden' }, { zeichen: '2', name: 'Matschhose', bild: 'hose', tun: 'Finden' }, { zeichen: '3', name: 'Mütze (Regenbogenfrösche)', bild: 'muetze', tun: 'Finden' },
      { zeichen: '4', name: 'Kunstwerk, noch nass', bild: 'bild', tun: 'Tragen' }, { zeichen: '5', name: 'Rechter Gummistiefel', bild: 'schuh', tun: 'Finden', spiel: { art: 'stiefel', titel: 'Wessen Stiefel?' }, skill: 'spuernase', punkte: [3, 1], dann: 'paar', sonst: 'fremd' } ],
    ausgang: 'Ausgang',
    verlockungen: [
      { zeichen: 'b', name: 'Bauteppich', bild: 'kloetze', ruf: 'Nur noch fertig bauen!', chaos: 10 },
      { zeichen: 'm', name: 'Matschtisch', bild: 'pfuetze', ruf: 'Matsch!', chaos: 18, szene: 'matsch' },
      { zeichen: 'l', name: 'Feuermelder', bild: 'alarm', ruf: 'Was macht der Knopf?', chaos: 26, szene: 'knopf' } ],
    szenen: {
      paar: { text: 'Links. Rechts. Gleiche Farbe, gleiche Größe, beide trocken. {kind} zieht sie allein an. Falsch herum, aber allein.', effekt: { chaos: -10, kxp: { selbst: 1 } }, ende: 'weiter' },
      fremd: { text: 'Einer ist gelb, einer ist Mats seiner. Morgen tauscht ihr zurück. Wie gestern.', effekt: { chaos: 8 }, ende: 'weiter' },
      matsch: { text: 'Frisch angezogen, direkt in den Matschtisch. Bis zu den Ellenbogen. Die Erzieherin sagt: „Er war eigentlich schon sauber.“ Der Tisch, meint sie.', optionen: [
        { text: '„Zieh dich mal alleine um“', probe: ['kind:selbst', 3], dann: 'allein', sonst: 'nochmal' }, { text: 'So mitnehmen. Trocknet.', dann: 'mitnehmen' } ] },
      allein: { text: 'Es dauert, aber: Arme in den Ärmeln! Kopf im Kopfloch! Hose auf den Armen! Fast!', effekt: { chaos: -20, kxp: { selbst: 3 } }, ende: 'weiter' },
      nochmal: { text: 'Ihr fangt von vorn an. Socke, Socke, Hose. Socke ist weg.', effekt: { sek: -9, ruhe: -4, kxp: { selbst: 2 } }, ende: 'weiter' },
      mitnehmen: { text: 'Pragmatismus ist auch eine Erziehungsform.', effekt: { chaos: -8, windel: -10 }, ende: 'weiter' },
      knopf: { text: 'Ein kleiner Finger schwebt vor dem roten Knopf. Die Zeit friert ein.', optionen: [
        { text: '„Wer zuerst am Ausgang ist!“', probe: ['verhandeln', 4], dann: 'rennen', sonst: 'alarm' }, { text: 'Auf das Glück vertrauen', probe: ['glueck', 5], dann: 'kaputt', sonst: 'alarm' } ] },
      rennen: { text: 'Funktioniert immer. Funktioniert übrigens auch bei dir.', effekt: { chaos: -20 }, ende: 'weiter' },
      kaputt: { text: 'Er drückt. Nichts passiert. Der Melder ist seit 2014 kaputt. Beruhigend und beunruhigend.', effekt: { chaos: -10 }, ende: 'weiter' },
      alarm: { text: 'Die Feuerwehr ist in drei Minuten da. {kind} findet das den besten Tag der Woche. Du nicht.', effekt: { chaos: 28, ruhe: -8 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Zwei Stiefel! Vom selben Paar! Du reckst sie in die Höhe wie einen Pokal. Später fällt dir auf: Herr Möhrle war nicht auf der Liste.', effekt: { ruhe: 8, naehe: 25, xp: { logistik: 3 } } },
      schlecht: { text: 'Ihr geht mit drei Stiefeln, zwei davon fremd, und einem Kind in Strumpfhosen. Irgendwas fehlt. Du kommst nicht drauf.', effekt: { ruhe: -10, xp: { logistik: 3 } } } } },

  { id: 'puppentheater', titel: 'Puppentheater', auftrag: 'Halte bis zum Vorhang durch. Hol die Kinder von der Bühne weg, bevor das Chaos voll ist.', sekunden: 60, minuten: 60, boden: 'holz', gewinn: 'zeit',
    karte: [
      '####################',
      '#OOOOOOOOOOOOOOOOOO#',
      '#OOOOOOOOOOOOOOOOOO#',
      '#...v....h.........#',
      '#..................#',
      '#..SSSS....SSSS....#',
      '#..................#',
      '#..SSSS....SSSS....#',
      '#.........P........#',
      '#..SSSS....SSSS....#',
      '#..................#',
      '#n...............c.#',
      '####################'],
    kinder: ['leopold', 'mia', 'anton', 'frida'],
    ziele: [],
    ereignisse: [{ nach: 22, name: 'Psst!', spiel: { art: 'psst' }, skill: 'haltung', punkte: [3, 1], dann: 'saalstill', sonst: 'saallaut' }],
    verlockungen: [
      { zeichen: 'v', name: 'Vorhang', bild: 'vorhang', ruf: 'Da ist ein Mann drin!', chaos: 20, szene: 'mann' },
      { zeichen: 'h', name: 'Kasper', bild: 'kasper', ruf: 'DAS KROKODIL IST HINTER DIR!', chaos: 14, szene: 'krokodil' },
      { zeichen: 'c', name: 'Popcorn', bild: 'popcorn', ruf: 'Popcooorn!', chaos: 10 },
      { zeichen: 'n', name: 'Lichtschalter', bild: 'alarm', ruf: 'Licht an! Licht aus!', chaos: 18 } ],
    szenen: {
      saalstill: { text: 'Sechzig Kinder, und man hört den Teppich. {kind} legt den Finger an die Lippen und sieht dich streng an.', effekt: { chaos: -25, kxp: { geduld: 1 } }, ende: 'weiter' },
      saallaut: { text: 'Das halbe Publikum ruft jetzt Dinge. Manche gehören zum Stück.', effekt: { chaos: 10 }, ende: 'weiter' },
      mann: { text: 'Der Vorhang ist weg. Dahinter kniet Herr Pohl, 58, mit einem Krokodil an der Hand. Sechzig Kinder erkennen in diesem Moment das Wesen der Illusion.', optionen: [
        { text: '„Das ist der Hausmeister vom Krokodil“', probe: ['ausreden', 5], dann: 'meister', sonst: 'illusion' }, { text: 'Den Vorhang sehr langsam wieder schließen', probe: ['glueck', 4], dann: 'zu', sonst: 'illusion' } ] },
      meister: { text: '„Aaaah“, sagen sechzig Kinder. Herr Pohl nickt dir zu. Er wird dich in sein Abendgebet einschließen.', effekt: { chaos: -25 }, ende: 'weiter' },
      zu: { text: 'Es war nie offen. Niemand hat etwas gesehen. Weiterspielen.', effekt: { chaos: -20 }, ende: 'weiter' },
      illusion: { text: '„GIBT ES DANN DEN WEIHNACHTSMANN AUCH NICHT?“ Achtundfünfzig Eltern drehen sich zu dir um.', effekt: { chaos: 24, ruhe: -10 }, ende: 'weiter' },
      krokodil: { text: '„Seid ihr alle daaa?“ {kind}: „NEIN. OMA FEHLT.“ Kasper hat dafür keinen Text.', optionen: [
        { text: 'Mitspielen: „Sie kommt mit dem Bus!“', probe: ['improvisation', 4], dann: 'bus', sonst: 'pause' }, { text: '{kind} zum Flüstern bringen', probe: ['kind:geduld', 3], dann: 'fluestern', sonst: 'pause' } ] },
      bus: { text: 'Kasper wartet nun im Stück auf den Bus. Die Kritik wird es „beckettsch“ nennen.', effekt: { chaos: -20, ich: 6 }, ende: 'weiter' },
      fluestern: { text: '{kind} flüstert. Man hört es bis zum Parkplatz, aber der Wille zählt.', effekt: { chaos: -15, kxp: { geduld: 3 } }, ende: 'weiter' },
      pause: { text: 'Kasper improvisiert. Man merkt, dass er es nicht gelernt hat.', effekt: { chaos: 12 }, ende: 'weiter' } },
    ausgang: null,
    ergebnis: {
      gut: { text: 'Vorhang! {kind} klatscht mit glühenden Wangen. „Noch mal!“ Herr Pohl schaut dich flehend an.', effekt: { naehe: 45, ich: 12, ruhe: 6, luft: 20, kxp: { geduld: 3 }, xp: { nerven: 2 } } },
      schlecht: { text: 'Vorstellung abgebrochen. Kasper hat gekündigt, das Krokodil überlegt noch. Ihr geht durch den Hinterausgang.', effekt: { ruhe: -14, naehe: 25, xp: { nerven: 3 } } } } },

  { id: 'schnitzeljagd', titel: 'Schnitzeljagd', auftrag: 'Sechs Gäste und das Geburtstagskind. An jeder Station müssen genug Kinder bei dir sein. Reihenfolge zählt!', sekunden: 90, minuten: 75, boden: 'wiese', gewinn: 'ziele', reihenfolge: true,
    karte: [
      'YYYYYYYYYYYYYYYYYYYYYYYYYY',
      'Y,,,,,,,,,,,Y,,,,,,,,,,,,Y',
      'Y,,2,,,,,,,,,,,,,,,,3,,,,Y',
      'Y,,,,,,,,B,,,,,,,,,,,,,,,Y',
      'Y,,,,,,,,,,,,,~~~~,,,,,,,Y',
      'Y,,Y,,,,,,,,,~~~~~~,,,,f,Y',
      'Y,,,,,,,,,,,d~~~~~~,,,,,,Y',
      'Y,,,,,B,,,,,,,~~~~,,,,,,,Y',
      'Y,,,,,,,,,,,,,,,,,,,,Y,,,Y',
      'Y,i,,,,,1,,,,,,,,,B,,,,,,Y',
      'Y,,,,,,,,,,,,,,,,,,,,,4,,Y',
      'Y,,,,Y,,,,,,,,,j,,,,,,,,,Y',
      'Y,,,,,,,,,,P,,,,,,,,,,,,,Y',
      'Y,,,,,,,,,,,,A,,,,,,,,,,,Y',
      'YYYYYYYYYYYYYYYYYYYYYYYYYY'],
    kinder: ['leopold', 'mia', 'emil', 'frida', 'anton', 'lotte'],
    ziele: [
      { zeichen: '1', name: 'Hinweis am Busch', bild: 'karte', tun: 'Rätsel lösen', kinder: 3 }, { zeichen: '2', name: 'Der hohle Baum', bild: 'karte', tun: 'Gänsemarsch!', kinder: 4, spiel: { art: 'schlange', titel: 'Alle hinter mir her' }, skill: 'charme', punkte: [3, 1], dann: 'reihe', sonst: 'haufen' },
      { zeichen: '3', name: 'Die Pirateninsel (Parkbank)', bild: 'karte', tun: 'Entern', kinder: 4, szene: 'pirat' }, { zeichen: '4', name: 'Der Schatz', bild: 'truhe', tun: 'Ausgraben', kinder: 5 } ],
    ausgang: 'Heimweg',
    verlockungen: [
      { zeichen: 'd', name: 'Ententeich', bild: 'ente', ruf: 'Enteee! Komm heeer!', chaos: 16, szene: 'ente' },
      { zeichen: 'f', name: 'Eiswagen', bild: 'eis', ruf: 'EIS! EIS! EIS!', chaos: 18, szene: 'eis' },
      { zeichen: 'i', name: 'Ameisenhaufen', bild: 'ameise', ruf: 'Die wohnen da!', chaos: 10 },
      { zeichen: 'j', name: 'Ein sehr guter Stock', bild: 'stock', ruf: 'MEIN Stock!', chaos: 12 } ],
    szenen: {
      ente: { text: 'Ein Schuh schwimmt. Die Ente hat ihn adoptiert. Vier Kinder möchten sofort hinterher.', optionen: [
        { text: 'Mit einem sehr guten Stock angeln', probe: ['improvisation', 5], dann: 'geangelt', sonst: 'nass' }, { text: '„Der Schuh macht jetzt Ferien“', probe: ['ausreden', 5], dann: 'ferien', sonst: 'nass' } ] },
      geangelt: { text: 'Gefangen, ausgeleert, ein Frosch war drin. Der Frosch heißt jetzt auch Leopold.', effekt: { chaos: -18 }, ende: 'weiter' },
      ferien: { text: 'Alle winken dem Schuh. Er bekommt später eine Postkarte.', effekt: { chaos: -15 }, ende: 'weiter' },
      nass: { text: 'Du stehst bis zur Hüfte im Teich. Es ist März. Die Kinder feuern dich an.', effekt: { chaos: 10, sek: -8, ruhe: -6 }, ende: 'weiter' },
      eis: { text: 'Der Eiswagen. Mit Melodie. Sieben Kinder erstarren und drehen gleichzeitig die Köpfe, wie Erdmännchen.', optionen: [
        { text: 'Eis für alle', dann: 'fueralle', effekt: { geld: -14 } }, { text: '„Wenn die Musik spielt, ist das Eis alle“', probe: ['ausreden', 6], dann: 'alle', sonst: 'meuterei' }, { text: 'Den Eismann als Station 3½ anwerben', probe: ['charme', 5], dann: 'station', sonst: 'meuterei' } ] },
      fueralle: { text: 'Stille. Klebrige, glückliche Stille. Lotte wollte Vanille, aber in Rosa.', effekt: { chaos: -35 }, ende: 'weiter' },
      alle: { text: 'Der Klassiker. Leopold runzelt die Stirn. „Statistisch gesehen …“ Weiter, schnell weiter!', effekt: { chaos: -15 }, ende: 'weiter' },
      station: { text: '„Das Losungswort?“, fragt er mit Piratenstimme. Dieser Mann bekommt einen Platz in deinem Testament.', effekt: { chaos: -30, ich: 8 }, ende: 'weiter' },
      meuterei: { text: 'Meuterei. Sie wählen einen neuen Kapitän. Es ist Mats. Mats war gar nicht eingeladen.', effekt: { chaos: 20, ruhe: -6 }, ende: 'weiter' },
      reihe: { text: 'Sieben Kinder in einer Reihe. Eine Spaziergängerin fragt, ob du das beruflich machst.', effekt: { chaos: -20, kxp: { mut: 1 } }, ende: 'weiter' },
      haufen: { text: 'Aus der Reihe ist ein Haufen geworden. Er bewegt sich, das zählt.', effekt: { chaos: 8 }, ende: 'weiter' },
      pirat: { text: 'Lotte will Kapitänin sein. Mia auch. Leopold weist darauf hin, dass Piraten demokratisch wählten.', optionen: [
        { text: 'Rotierendes Kapitänsamt, alle 30 Sekunden', probe: ['verhandeln', 5], dann: 'rotation', sonst: 'zank' }, { text: '{kind} entscheiden lassen, ist ja der Geburtstag', probe: ['kind:mut', 4], dann: 'entscheid', sonst: 'zank' } ] },
      rotation: { text: 'Es funktioniert besser als in den meisten Vereinen.', effekt: { chaos: -15 }, ende: 'weiter' },
      entscheid: { text: '„Alle sind Kapitän. Und Anton ist das Schiff.“ Anton ist überglücklich.', effekt: { chaos: -25, kxp: { mut: 2 } }, ende: 'weiter' },
      zank: { text: 'Es gibt jetzt drei Piratenstaaten und ein Embargo.', effekt: { chaos: 14 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Der Schatz ist gehoben: Schokotaler und ein Radiergummi in Dinoform. Du zählst durch. Sieben. Du zählst sicherheitshalber noch mal.', effekt: { ich: 20, naehe: 40, xp: { logistik: 3, nerven: 3 }, kxp: { mut: 3 } } },
      schlecht: { text: 'Der Trupp ist in alle Himmelsrichtungen zerfallen. Es dauert, bis du alle hast. Der Schatz wurde von einem Dackel gefunden.', effekt: { ruhe: -16, xp: { nerven: 4 } } } } },

  { id: 'freundeabend', titel: 'Bei Jonas und Kim', auftrag: 'Drei echte Gespräche führen. In einer Wohnung, in der alles weiß, spitz oder aus Glas ist.', sekunden: 60, minuten: 90, boden: 'parkett', gewinn: 'ziele',
    karte: [
      '####################',
      '#..p.....TT......v.#',
      '#..................#',
      '#..................#',
      '#...CCCC....1......#',
      '#...o..............#',
      '#...........TT.....#',
      '#..............2...#',
      '#..................#',
      '#.3......r.........#',
      '#..................#',
      '#.........P......z.#',
      '####################'],
    kinder: [],
    ziele: [
      { zeichen: '1', name: 'Jonas: „Und, was machst du so den ganzen Tag?“', bild: 'jonas', tun: 'Reden', dauer: 5, szene: 'jonas' }, { zeichen: '2', name: 'Kim: „Kommt doch mit nach Lissabon!“', bild: 'kim', tun: 'Reden', dauer: 5, szene: 'kim' }, { zeichen: '3', name: 'Häppchen, warm, im Sitzen', bild: 'topf', tun: 'Essen', spiel: { art: 'glas', titel: 'Alles aus Glas' }, skill: 'reflexe', punkte: [3, 1], dann: 'heil', sonst: 'geklirrt' } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'o', name: 'Weißes Sofa', bild: 'schoko', ruf: 'Hüpfen!', chaos: 20, szene: 'sofa' }, { zeichen: 'p', name: 'Kaktus', bild: 'kaktus', ruf: 'Ei, streicheln.', chaos: 14 },
      { zeichen: 'v', name: 'Vase, Einzelstück', bild: 'vase', ruf: 'Ball!', chaos: 26, szene: 'vase' }, { zeichen: 'r', name: 'Plattensammlung', bild: 'platte', ruf: 'Frisbee!', chaos: 18 }, { zeichen: 'z', name: 'Saugroboter', bild: 'robo', ruf: 'Hü-hott!', chaos: 8 } ],
    szenen: {
      heil: { text: 'Drei Häppchen, alle Vasen, ein Lächeln. Kim sagt: „Mit euch ist es so entspannt!“ Dein Hemd ist durchgeschwitzt.', effekt: { ich: 8, chaos: -10, kxp: { geduld: 1 } }, ende: 'weiter' },
      geklirrt: { text: '„Scherben bringen Glück“, sagt Jonas. Er fegt sehr lange.', effekt: { ich: 4, chaos: 10 }, ende: 'weiter' },
      jonas: { text: '„Du bist ja jetzt zu Hause. Voll entspannt, oder? Ich bin total im Stress, ich hab Montag Pilates.“ Dein linkes Augenlid zuckt.', optionen: [
        { text: 'Ihm wortlos das Kind auf den Arm setzen', probe: ['kind:mut', 2], dann: 'arm', sonst: 'klette' }, { text: 'Lachen. Etwas zu lange.', probe: ['nerven', 4], dann: 'lachen', sonst: 'klette' }, { text: 'Einen ganzen Tag schildern, minutengenau', probe: ['charme', 4], dann: 'protokoll', sonst: 'klette' } ] },
      arm: { text: 'Zwanzig Sekunden. Dann flüstert Jonas: „Es ist … sehr aktiv. Ist das immer an?“ Er holt dir ein Stück Kuchen. Zwei.', effekt: { freunde: 22, ich: 10, chaos: -10, kxp: { mut: 2 } }, ende: 'weiter' },
      lachen: { text: 'Du hörst nicht auf. Jonas lacht erst mit, dann vorsichtiger, dann bringt er dir Wein.', effekt: { freunde: 14, ruhe: 8 }, ende: 'weiter' },
      protokoll: { text: 'Bei 9:20 Uhr setzt er sich. Bei 11:05 Uhr legt er dir die Hand auf den Arm. „Das machst du JEDEN Tag?“', effekt: { freunde: 26 }, ende: 'weiter' },
      klette: { text: '„{w:Mama|Papa}. {w:Mama|Papa}. {w:Mama|Papa}. {w:Mama|Papa}. Guck mal. {w:Mama|Papa}.“ Es ist eine Socke. Das Gespräch ist vorbei.', effekt: { freunde: 6, chaos: 8 }, ende: 'weiter' },
      kim: { text: '„Nächstes Wochenende, ganz spontan, vier Tage Lissabon! Das Kind kann doch einfach mitkommen. Oder zur Oma?“', optionen: [
        { text: '„Spontan passt mir in vier Jahren, an einem Dienstag“', probe: ['charme', 3], dann: 'dienstag', sonst: 'traurig' }, { text: 'Packliste für ein Wochenende mit Kind vorlesen', probe: ['logistik', 3], dann: 'packliste', sonst: 'traurig' } ] },
      dienstag: { text: 'Kim trägt es tatsächlich in den Kalender ein. Beste Freundin seit der Siebten. Du musst kurz blinzeln.', effekt: { freunde: 30 }, ende: 'weiter' },
      packliste: { text: 'Bei „Reisebett, Zweitreisebett, Wasserkocher, der EINE Löffel“ nimmt Kim still den Laptop und storniert. „Ich komm einfach zu euch.“', effekt: { freunde: 34 }, ende: 'weiter' },
      traurig: { text: '„Du hast dich echt verändert“, sagt Kim. Stimmt. Du hast jetzt eine Meinung zu Bio-Reiswaffeln.', effekt: { freunde: 8, ich: -6 }, ende: 'weiter' },
      sofa: { text: 'Das weiße Sofa. Die braune Hand. Woher hat es Schokolade? Ihr habt keine Schokolade dabei!', optionen: [
        { text: 'Feuchttuch. Jetzt.', probe: ['wickeln', 4], dann: 'retter', sonst: 'fleck' }, { text: 'Ein Kissen drauflegen und nie wieder darüber sprechen', probe: ['glueck', 4], dann: 'kissen', sonst: 'fleck' }, { text: '„Das ist jetzt Kunst“', probe: ['charme', 5], dann: 'kunst', sonst: 'fleck' } ] },
      retter: { text: 'Weg. Rückstandslos. Mit den Reflexen von tausend Windeln. Jonas will wissen, was in diesen Tüchern ist. Niemand weiß das.', effekt: { chaos: -25, tuecher: -1 }, ende: 'weiter' },
      kissen: { text: 'Das Kissen liegt perfekt. In zwei Jahren werden sie umziehen und einen Verdacht haben.', effekt: { chaos: -20 }, ende: 'weiter' },
      kunst: { text: 'Kim tritt zurück, kneift die Augen zusammen. „Es bricht die Strenge.“ Jonas fragt nach dem Preis.', effekt: { chaos: -25, geld: 20 }, ende: 'weiter' },
      fleck: { text: 'Du reibst. Der Fleck wächst. Er hat jetzt die Form von Portugal.', effekt: { chaos: 20, freunde: -5 }, ende: 'weiter' },
      vase: { text: '{kind} hält die Vase. Mundgeblasen, Murano, drei Monatsmieten. Es sagt: „Fang!“', optionen: [
        { text: 'FANGEN', spiel: { art: 'zeitpunkt', schritte: ['Nicht atmen', 'Fangen!'], schwer: 1 }, skill: 'nerven', dann: 'gefangen', sonst: 'scherben' }, { text: '„Tauschst du gegen den Autoschlüssel?“', probe: ['verhandeln', 4], dann: 'gefangen', sonst: 'scherben' } ] },
      gefangen: { text: 'Die Vase lebt. Jonas auch, aber er muss sich kurz setzen.', effekt: { chaos: -25, freunde: 8 }, ende: 'weiter' },
      scherben: { text: 'Klirr. „Ist nicht schlimm“, sagt Kim, mit der Stimme eines Menschen, für den es sehr schlimm ist.', effekt: { chaos: 25, geld: -40, freunde: -8 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Beim Gehen sagt Jonas: „Kommt bald wieder!“ Dann, leise zu Kim: „Wir behalten die Pflanzen, oder?“ Kim nickt sehr schnell.', effekt: { freunde: 25, ich: 12, naehe: 15, xp: { charme: 2 } } },
      schlecht: { text: 'Ihr geht als Erste. „Früher seid ihr bis vier geblieben“, sagt Jonas. Du bist seit fünf wach. Morgens.', effekt: { freunde: 6, ruhe: -10, xp: { nerven: 2 } } } } },

  { id: 'krabbelgruppe', titel: 'Krabbelgruppe', auftrag: 'Drei Dinge schaffen, während vier Babys den Raum in ihre Einzelteile zerlegen.', sekunden: 50, minuten: 60, boden: 'parkett', gewinn: 'ziele', krabbelt: true, eigenLust: 8,
    karte: [
      '##################',
      '#..TT.........u..#',
      '#..2.............#',
      '#................#',
      '#.....::::::.....#',
      '#.....::::::.....#',
      '#.....::1:::...x.#',
      '#.....::::::.....#',
      '#................#',
      '#.y..............#',
      '#...........CC...#',
      '#...P.......3....#',
      '#..............o.#',
      '##################'],
    kinder: ['leopold', 'mia', 'emil'],
    ziele: [
      { zeichen: '1', name: 'Begrüßungslied, alle Strophen', bild: 'reden', tun: 'Singen', kinder: 3, spiel: { art: 'strophen', titel: 'Alle Strophen' }, skill: 'multitasking', punkte: [3, 1], dann: 'chor', sonst: 'summen' }, { zeichen: '2', name: 'Kaffee', bild: 'kaffee', tun: 'Trinken', dauer: 4, effekt: { schlaf: 8 } },
      { zeichen: '3', name: 'Mit den anderen reden', bild: 'reden', tun: 'Reden', dauer: 6, effekt: { freunde: 28 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'u', name: 'Steckdose, gesichert', bild: 'dose', ruf: 'Da! Da!', chaos: 18, szene: 'dose' }, { zeichen: 'x', name: 'Straßenschuhe', bild: 'schuh', ruf: 'Mjam.', chaos: 14, szene: 'schuh' },
      { zeichen: 'y', name: 'Zimmerpalme', bild: 'kaktus', ruf: 'Ba!', chaos: 14 }, { zeichen: 'o', name: 'Fremder Schnuller', bild: 'schnuller', ruf: 'Hehe.', chaos: 10 } ],
    szenen: {
      chor: { text: 'Vierzehn Strophen, jedes Kind beim richtigen Namen, alle Babys auf der Decke. Die Leiterin fragt, ob du donnerstags auch kannst.', effekt: { chaos: -20, freunde: 6 }, ende: 'weiter' },
      summen: { text: 'Am Ende summen alle. Ein Baby singt lauter als der Chor. Es hat recht.', effekt: { chaos: 8 }, ende: 'weiter' },
      dose: { text: '1200 Euro Spielzeug liegen auf der Matte. {kind} studiert die einzige Steckdose im Raum, kindersicher seit 1994, mit der Miene eines Elektrikermeisters.', optionen: [
        { text: 'Einen Kochlöffel anbieten', probe: ['improvisation', 3], dann: 'loeffel', sonst: 'zurueck' }, { text: '„Nein“, ruhig und bestimmt', probe: ['nerven', 4], dann: 'nein', sonst: 'zurueck' } ] },
      loeffel: { text: 'Der Kochlöffel ist das beste Spielzeug der Welt. Die Hersteller sollen das nie erfahren.', effekt: { chaos: -20 }, ende: 'weiter' },
      nein: { text: '{kind} dreht sich um, sieht dich an und lernt sein erstes Wort. Es ist „Nein“.', effekt: { chaos: -12 }, ende: 'weiter' },
      zurueck: { text: 'Du trägst es weg. Es krabbelt hin. Du trägst es weg. Es krabbelt hin. Ihr habt jetzt ein Hobby.', effekt: { chaos: 10, sek: -5 }, ende: 'weiter' },
      schuh: { text: '{kind} hat einen Straßenschuh erwischt. Größe 45. Er wird verkostet. Leopolds Mutter hält hörbar die Luft an.', optionen: [
        { text: '„Fürs Immunsystem“', probe: ['charme', 3], dann: 'immun', sonst: 'blick' }, { text: 'Abwischen, weiteratmen', probe: ['medizin', 2], dann: 'immun', sonst: 'blick' } ] },
      immun: { text: '„Meiner hat gestern eine Raupe …“, flüstert eine Mutter. „Zwei“, sagt ein Vater. Das Eis ist gebrochen.', effekt: { chaos: -15, freunde: 12 }, ende: 'weiter' },
      blick: { text: 'Leopold bekommt derweil ein Stück gedämpften Fenchel und sagt „Danke“. Mit zehn Monaten.', effekt: { chaos: 10, ruhe: -5 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Alle Strophen gesungen, einen halben {trank} getrunken, zwei Handynummern bekommen. Sozialleben, Stufe eins.', effekt: { naehe: 35, ich: 12, ruhe: 8, xp: { nerven: 2, beruhigen: 2 } } },
      schlecht: { text: 'Beim Gehen stellst du fest, dass du ein fremdes Baby im Arm hast. Kurzer Tausch, höfliches Lachen, schnell weg.', effekt: { ruhe: -10, naehe: 20, xp: { nerven: 2 } } } } },

  { id: 'abend', titel: 'Abendbegleitung', auftrag: '{kind} ist wach. Zähne, Wasser, Monster, Buch, Bett. Bevor {partner} auf dem Sofa einschläft.', sekunden: 55, minuten: 45, boden: 'parkett', gewinn: 'ziele', reihenfolge: true, licht: 'nacht', eigenLust: 6,
    zeitName: '{partner} ist noch wach',
    karte: [
      '####################',
      '#.1....#........5..#',
      '#......#...........#',
      '#..............4...#',
      '#......#...........#',
      '####.#####.......d.#',
      '#..............3...#',
      '#..................#',
      '####..######..######',
      '#..........#.......#',
      '#.2...f....#..CCC..#',
      '#..............P...#',
      '#..........#.......#',
      '####################'],
    kinder: [],
    ziele: [
      { zeichen: '1', name: 'Zähne putzen (noch mal)', bild: 'zahn', tun: 'Putzen', kinder: 1, eigenes: true }, { zeichen: '2', name: 'Wasser, richtiger Becher', bild: 'wasser', tun: 'Einschenken', kinder: 1, eigenes: true, szene: 'becher' },
      { zeichen: '3', name: 'Monsterkontrolle', bild: 'monster', tun: 'Nachsehen', kinder: 1, eigenes: true, szene: 'monster' }, { zeichen: '4', name: 'Nur noch EIN Buch', bild: 'buch', tun: 'Vorlesen', dauer: 4 },
      { zeichen: '5', name: 'Bett, und raus', bild: 'bett', tun: 'Zudecken', kinder: 1, eigenes: true, spiel: { art: 'schleichen' }, skill: 'einschlafen' } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'd', name: 'Spielzeugkiste', bild: 'kloetze', ruf: 'Ich bin gar nicht müde!', chaos: 14, szene: 'dino' }, { zeichen: 'f', name: 'Kühlschrank', bild: 'keks', ruf: 'Hunger!', chaos: 14, szene: 'hunger' } ],
    szenen: {
      becher: { text: 'Der blaue Becher ist in der Spülmaschine. Der grüne ist „für Babys“. Der rote war gestern noch der Lieblingsbecher. Gestern.', optionen: [
        { text: 'Grünen Becher unter blaues Nachtlicht halten', probe: ['improvisation', 4], dann: 'blau', sonst: 'falsch' }, { text: '„Such du einen aus“', probe: ['kind:selbst', 3], dann: 'selbst', sonst: 'falsch' } ] },
      blau: { text: 'Physik! Endlich hat sich die Schule gelohnt.', effekt: { chaos: -15 }, ende: 'weiter' },
      selbst: { text: 'Es wählt die Gießkanne. In Ordnung. Alles ist in Ordnung.', effekt: { chaos: -15, kxp: { selbst: 2 } }, ende: 'weiter' },
      falsch: { text: 'Falscher Becher. Falsches Wasser. Falscher Planet.', effekt: { chaos: 14, sek: -6 }, ende: 'weiter' },
      monster: { text: '„Hast du unterm Bett geguckt? Richtig? Mit Licht?“ Du liegst auf dem Bauch und siehst: Staub, eine Socke, dich selbst.', optionen: [
        { text: 'Monsterkontrolle mit Taschenlampe', spiel: { art: 'monster' }, skill: 'ausreden', punkte: [3, 1], dann: 'zusammen', sonst: 'angst' },
        { text: '„Hier ist nur Uwe, und Uwe hat Feierabend“', probe: ['ausreden', 4], dann: 'uwe', sonst: 'angst' }, { text: '„Wir gucken zusammen“', probe: ['kind:mut', 3], dann: 'zusammen', sonst: 'angst' } ] },
      uwe: { text: '„Gute Nacht, Uwe“, sagt {kind}. Etwas unter dem Bett sagt nichts. Gut so.', effekt: { chaos: -15 }, ende: 'weiter' },
      zusammen: { text: 'Hand in Hand, Taschenlampe an. „Da ist ja gar nix.“ Fast ein bisschen enttäuscht.', effekt: { chaos: -20, naehe: 15, kxp: { mut: 3 } }, ende: 'weiter' },
      angst: { text: '„Und IM Schrank? Und HINTER dem Schrank? Und wenn es unsichtbar ist?“ Gute Frage, eigentlich.', effekt: { chaos: 12, sek: -8 }, ende: 'weiter' },
      dino: { text: '{kind} baut jetzt noch schnell eine Stadt. Mit Kanalisation.', optionen: [
        { text: '„Die Stadt schläft auch gleich. Licht aus in Haus Nummer eins …“', probe: ['beruhigen', 4], dann: 'stadt', sonst: 'bau' }, { text: 'Kind unter den Arm, wortlos', dann: 'arm' } ] },
      stadt: { text: 'Haus für Haus gehen die Lichter aus. {kind} gähnt beim Rathaus.', effekt: { chaos: -20 }, ende: 'weiter' },
      bau: { text: 'Die Stadt braucht jetzt einen Flughafen. Der dauert, wie man weiß.', effekt: { chaos: 12, sek: -7 }, ende: 'weiter' },
      arm: { text: '„ICH! BIN! NICHT! MÜDE!“ Zwei Sekunden Protest, dann ein Gähnen vom Ausmaß eines Nilpferds.', effekt: { chaos: 4 }, ende: 'weiter' },
      hunger: { text: '„Ich hab sooo Hunger.“ Beim Abendbrot war es noch pappsatt. Jetzt droht der Hungertod.', optionen: [
        { text: 'Trockenes Brot anbieten. Wer Hunger hat, isst das.', probe: ['verhandeln', 4], dann: 'brot', sonst: 'joghurt' }, { text: 'Eine Banane, zack, fertig', dann: 'bananen', effekt: { essen: -1 } } ] },
      brot: { text: '„So viel Hunger hab ich nicht.“ Schach. Matt.', effekt: { chaos: -15 }, ende: 'weiter' },
      joghurt: { text: '„Joghurt. Ohne Stücke. Mit Stücken extra.“ Du bist jetzt ein Restaurant.', effekt: { chaos: 8, sek: -7 }, ende: 'weiter' },
      bananen: { text: 'Und jetzt noch mal Zähne putzen. Moment. Nein. Heute nicht. Pssst.', effekt: { chaos: -10, hunger: 15 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Es schläft. Du gehst rückwärts, auf Socken, ohne zu atmen, ins Wohnzimmer. Die Kerze brennt noch.', effekt: { xp: { einschlafen: 4, beruhigen: 2 }, kxp: { geduld: 2 }, merke: 'abend_ok' } },
      schlecht: { text: 'Du wachst um halb eins im Kinderbett auf, einen Dino im Rücken, das Buch auf dem Gesicht. {kind} hat dich zugedeckt.', effekt: { naehe: 40, schlaf: 10, zeit: 40, xp: { einschlafen: 3 } } } } },

  // art 'fahrt': eigenes Spiel. Links/rechts lenken, die Aktionstaste reicht Snacks nach hinten.
  { id: 'weihnachten', titel: 'Kurz vor der Bescherung', auftrag: 'Kerzen, Musik, Geschenke unter den Baum, Glöckchen. Alles, bevor {kind} oder Leopold die Tür aufbekommen. Und niemand darf den Baum anfassen.', sekunden: 60, minuten: 30, boden: 'parkett', gewinn: 'ziele', reihenfolge: true,
    karte: [
      '####################',
      '#RR....g....1....RR#',
      '#..................#',
      '#..................#',
      '#..CCC.......b.....#',
      '#..................#',
      '#..................#',
      '#2.....TTTT.......3#',
      '#..................#',
      '#......k......P....#',
      '#..................#',
      '#..................#',
      '#CC......4.......CC#',
      '####################'],
    kinder: ['leopold'],
    ziele: [
      { zeichen: '1', name: 'Lichterkette entwirren', bild: 'stern', tun: 'Entwirren', spiel: { art: 'kette', titel: 'Lichterkette' }, skill: 'entspanntheit', punkte: [3, 1], dann: 'leuchtet', sonst: 'knoten' }, { zeichen: '2', name: 'Weihnachtsplatte auflegen', bild: 'platte', tun: 'Auflegen', szene: 'lied' },
      { zeichen: '3', name: 'Geschenke holen', bild: 'truhe', tun: 'Schleppen', dauer: 3 }, { zeichen: '4', name: 'Glöckchen läuten', bild: 'glocke', tun: 'Klingeling' } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'b', name: 'Der Baum', bild: 'baum', gross: 4.4, ruf: 'Nur EINE Kugel!', chaos: 20, szene: 'baum' },
      { zeichen: 'g', name: 'Das größte Paket', bild: 'truhe', ruf: 'Ist das MEINS?', chaos: 14, szene: 'paket' },
      { zeichen: 'k', name: 'Plätzchenteller', bild: 'keks', ruf: 'Ein Bagger-Keks!', chaos: 10 } ],
    szenen: {
      leuchtet: { text: 'Entwirrt, festgedreht, an. Du stehst im bunten Licht und atmest einmal ganz langsam aus.', effekt: { ruhe: 6, chaos: -8 }, ende: 'weiter' },
      knoten: { text: 'Du hängst sie als Knäuel auf. Tante Renate findet es „modern“.', effekt: { chaos: 5 }, ende: 'weiter' },
      lied: { text: 'Tante Renate stimmt an, zwei Töne zu hoch. Alle sehen dich an. Strophe zwei. Niemand kennt Strophe zwei.', optionen: [
        { text: 'Mit voller Überzeugung „La la la“', probe: ['improvisation', 3], dann: 'lala', sonst: 'brumm' }, { text: 'Leise mitbrummen', dann: 'brumm' } ] },
      lala: { text: '{kind} übernimmt dein „La la la“ und singt es bis Silvester. Tante Renate wischt sich eine Träne weg. „Fast wie im Chor.“', effekt: { chaos: -20, ich: 6 }, ende: 'weiter' },
      brumm: { text: 'Es klingt nach Heizungskeller. Aber alle brummen mit, und auf einmal ist es feierlich.', effekt: { chaos: -8 }, ende: 'weiter' },
      baum: { text: 'Der Baum neigt sich. {kind} hält eine Kugel in der Hand und in den Augen ein ganzes Universum. „Ich seh mich da drin!“', optionen: [
        { text: 'Baum mit dem Rücken abstützen und lächeln', probe: ['nerven', 4], dann: 'stuetze', sonst: 'nadeln' }, { text: '„Zeig mal. Ich seh uns beide!“', probe: ['beruhigen', 4], dann: 'beide', sonst: 'nadeln' } ] },
      stuetze: { text: 'Du stehst da als Teil der Dekoration. Tante Renate hängt dir einen Strohstern ans Ohr.', effekt: { chaos: -18 }, ende: 'weiter' },
      beide: { text: 'Zwei Nasen, riesengroß, in einer kleinen roten Kugel. Drei Sekunden lang ist es vollkommen still.', effekt: { chaos: -25, naehe: 20, ruhe: 6 }, ende: 'weiter' },
      nadeln: { text: 'Er steht wieder. Die Nadeln liegen. Man wird sie bis Pfingsten finden.', effekt: { chaos: 14 }, ende: 'weiter' },
      paket: { text: '{kind} schüttelt das Paket und horcht. „Es sagt was. Es sagt: Aufmachen.“', optionen: [
        { text: '„Es sagt: Noch zehn Minuten.“', probe: ['ausreden', 4], dann: 'warten', sonst: 'ecke' }, { text: 'Zusammen ganz langsam bis hundert zählen', probe: ['kind:geduld', 4], dann: 'warten', sonst: 'ecke' } ] },
      warten: { text: '{kind} setzt sich davor und bewacht es. Mit verschränkten Armen. Wegen Leopold.', effekt: { chaos: -20, kxp: { geduld: 2 } }, ende: 'weiter' },
      ecke: { text: 'Eine Ecke ist schon auf. „Das war Leopold“, sagt {kind}. Leopold ist am anderen Ende des Raums.', effekt: { chaos: 12 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Licht, Musik, Pakete, Glöckchen. Du hast noch Tesafilm im Haar und es ist dir vollkommen egal.', effekt: { ich: 10, xp: { logistik: 3 } } },
      schlecht: { text: 'Die Tür fliegt auf, bevor du fertig bist. Du stehst mitten in der Lichterkette. „{w:MAMA|PAPA} IST DER BAUM!“ Schöner hätte man es nicht planen können.', effekt: { ruhe: -6, naehe: 15, xp: { nerven: 2 } } },
      flucht: { text: 'Man flieht nicht vor Weihnachten.', effekt: {} } } },

  { id: 'autofahrt', titel: 'Autofahrt', art: 'fahrt', auftrag: 'Sicher ankommen. Die Rückbank ist lauter als der Motor. Reich Reiswaffeln nach hinten, bevor das Chaos voll ist.', sekunden: 55, minuten: 60, gewinn: 'zeit',
    snack: 'Reiswaffel reichen',
    rufe: ['Sind wir bald da?', 'Ich muss mal.', 'Mir ist langweilig.', 'Mir ist schlecht.', 'Er guckt aus MEINEM Fenster!', 'NOCH MAL das Lied!', 'Ich hab den Schuh ausgezogen. Er ist weg.', 'Wie lange noch? Und jetzt?'],
    ereignisse: [{ nach: 14, szene: 'lied' }, { nach: 25, ab: 6, name: 'Ich sehe was, was du nicht siehst', spiel: { art: 'sehen' }, skill: 'ablenken', punkte: [3, 1], dann: 'gesehen', sonst: 'schuhblau' }, { nach: 38, szene: 'pipi' }],
    szenen: {
      gesehen: { text: 'Zwölf Kilometer ohne ein einziges „Wann sind wir da?“. {partner} schreibt sich das Datum auf.', effekt: { chaos: -28, kxp: { geduld: 1 } }, ende: 'weiter' },
      schuhblau: { text: '„Es war MEIN Schuh!“ Der Schuh ist blau. Gesucht war rot. Diskutieren zwecklos.', effekt: { chaos: 8 }, ende: 'weiter' },
      lied: { text: '„Noch mal!“ Das Baggerlied läuft zum 23. Mal. {partner} blickt aus dem Fenster wie jemand in einem Musikvideo.', optionen: [
        { text: '„Das Radio ist müde“', probe: ['ausreden', 4], dann: 'ruhe', sonst: 'laut' }, { text: 'Mitsingen. Zweite Stimme.', probe: ['nerven', 4], dann: 'chor', sonst: 'laut' } ] },
      ruhe: { text: '„Pssst“, flüstert {kind} dem Armaturenbrett zu und deckt es mit einer Jacke zu.', effekt: { chaos: -30 }, ende: 'weiter' },
      chor: { text: 'Dreistimmig. Beim Refrain blinkst du im Takt.', effekt: { chaos: -25, ich: 5 }, ende: 'weiter' },
      laut: { text: '„NOCH MAL!“ Nummer 24. Du hörst inzwischen Botschaften darin.', effekt: { chaos: 14, ruhe: -5 }, ende: 'weiter' },
      pipi: { text: '„Ich muss mal.“ Vor vier Minuten kam die Raststätte. „Da musste ich noch nicht.“ Nächste: 31 Kilometer.', optionen: [
        { text: 'Trichter, Flasche, Gottvertrauen', probe: ['improvisation', 5], dann: 'flasche', sonst: 'sitz' }, { text: 'Rechts raus, Feldweg, Rekordzeit', dann: 'feld' }, { text: 'Hoffen, dass es blinder Alarm ist', probe: ['glueck', 4], dann: 'blind', sonst: 'sitz' } ] },
      flasche: { text: 'Niemand spricht je wieder über diesen Vorgang. Die Flasche hat einen Orden verdient.', effekt: { chaos: -25 }, ende: 'weiter' },
      feld: { text: 'Ein Reh hat zugesehen. Ihr verliert Zeit, aber keinen Kindersitz.', effekt: { chaos: -20, sek: 8 }, ende: 'weiter' },
      blind: { text: '„Ist weg.“ Was weg ist und wohin, fragst du nicht.', effekt: { chaos: -10 }, ende: 'weiter' },
      sitz: { text: 'Der Kindersitz ist laut Hersteller „abwaschbar“. Das wird jetzt überprüft.', effekt: { chaos: 18, windel: -30, ruhe: -6 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Angekommen! {kind} ist genau jetzt eingeschlafen. In der Einfahrt. Natürlich.', effekt: { ruhe: 5, xp: { nerven: 2, logistik: 2 } } },
      schlecht: { text: 'Du musstest rechts ranfahren und einmal um das Auto gehen. Dreimal. Danach ging es wieder.', effekt: { ruhe: -12, xp: { nerven: 3 } } } } },

  { id: 'zoo', titel: 'Zoo', auftrag: 'Du hast 32 Euro Eintritt gezahlt. {kind} soll wenigstens ein Tier sehen, das keine Taube ist.', sekunden: 70, minuten: 90, boden: 'wiese', gewinn: 'ziele',
    karte: [
      'YYYYYYYYYYYYYYYYYYYYYYYY',
      'Y,ZZZZZZ,,,,ZZZZZZZ,,,,Y',
      'Y,Z,,,,Z,,,,Z~~~~~Z,,,,Y',
      'Y,Z,,,,Z,,a,Z~~~~~Z,,,,Y',
      'Y,ZZZZZZ,,,,ZZZZZZZ,,,,Y',
      'Y,,,1,,,,,,,,,,2,,,,,j,Y',
      'Y======================Y',
      'Y======================Y',
      'Y,,,,,,,g,,,,,,,,,,3,,,Y',
      'Y,B,,,,,,,,,,,,,ZZZZZZ,Y',
      'Y,,,,,SS,,,,,,,,Z::::Z,Y',
      'Y,,,,,4,,,,,,i,,Z::::Z,Y',
      'Y,,,,,,,,,P,,,,,ZZZZZZ,Y',
      'YYYYYYYYYYYYYYYYYYYYYYYY'],
    kinder: ['leopold', 'frida'],
    ziele: [
      { zeichen: '1', name: 'Löwe (schläft)', bild: 'loewe', tun: 'Erklären', kinder: 1, eigenes: true, spiel: { art: 'zootier', titel: 'Das ist ein … äh' }, skill: 'halbwissen', punkte: [3, 1], dann: 'weise', sonst: 'leopold' }, { zeichen: '2', name: 'Pinguine', bild: 'pinguin', tun: 'Hochheben', kinder: 1, eigenes: true },
      { zeichen: '3', name: 'Elefant', bild: 'elefant', tun: 'Hochheben', kinder: 1, eigenes: true, szene: 'elefant' }, { zeichen: '4', name: 'Einmal kurz hinsetzen', bild: 'bank', tun: 'Sitzen', dauer: 5, effekt: { ruhe: 12 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'a', name: 'Eine Taube', bild: 'taube', ruf: 'EINE TAUBEEE!', chaos: 10, szene: 'taube' }, { zeichen: 'j', name: 'Bagger im Bärengehege', bild: 'bagger', ruf: 'BAGGER!', chaos: 14 },
      { zeichen: 'g', name: 'Souvenirladen', bild: 'bonbon', ruf: 'Den Plüschwal!', chaos: 20, szene: 'laden' }, { zeichen: 'i', name: 'Pommes', bild: 'pommes', ruf: 'Pommes!', chaos: 10 } ],
    szenen: {
      taube: { text: 'Hinter dir gähnt ein sibirischer Tiger. {kind} steht mit dem Rücken zu ihm und betrachtet verzückt eine Taube. Eine Bahnhofstaube.', optionen: [
        { text: '„Oh! Ist der Tiger etwa eine Riesentaube?“', probe: ['ausreden', 4], dann: 'tiger', sonst: 'taubenfan' }, { text: 'Na gut. Schöne Taube.', dann: 'taubenfan' } ] },
      tiger: { text: '{kind} dreht sich um. Der Tiger auch. Drei Sekunden echte Magie, 32 Euro wert.', effekt: { chaos: -20, luft: 10 }, ende: 'weiter' },
      taubenfan: { text: 'Sie heißt Bernd. Ihr macht 14 Fotos von Bernd. Vom Tiger keins.', effekt: { sek: -7, naehe: 8 }, ende: 'weiter' },
      weise: { text: 'Der Löwe schläft weiter. {kind} erklärt inzwischen einer fremden Familie das Erdferkel. Mit deinen Worten.', effekt: { chaos: -15, ich: 6, kxp: { mut: 1 } }, ende: 'weiter' },
      leopold: { text: '„Streng genommen“, sagt ein fremder Junge, und dann hört er nicht mehr auf. {kind} hängt an seinen Lippen.', effekt: { chaos: 6, ruhe: -3 }, ende: 'weiter' },
      elefant: { text: 'Der Elefant erledigt sein Geschäft. Etwa vierzig Kilo. {kind} ruft über den ganzen Platz: „{w:MAMA|PAPA}, DER BRAUCHT EINE GRÖSSERE WINDEL ALS DU!“', optionen: [
        { text: 'Würdevoll nicken', probe: ['nerven', 4], dann: 'nicken', sonst: 'rot' }, { text: 'Fachlich antworten: Größe 9, mit Bündchen', probe: ['wickeln', 5], dann: 'fach', sonst: 'rot' } ] },
      nicken: { text: 'Ein Schulausflug applaudiert. Du verbeugst dich.', effekt: { ruhe: 8 }, ende: 'weiter' },
      fach: { text: 'Der Tierpfleger hört zu. Er macht sich Notizen.', effekt: { ich: 10, xp: { wickeln: 1 } }, ende: 'weiter' },
      rot: { text: 'Du untersuchst sehr lange die Infotafel zum Erdferkel.', effekt: { ruhe: -5, chaos: 8 }, ende: 'weiter' },
      laden: { text: 'Man verlässt den Zoo nur durch den Souvenirladen. Das ist kein Zufall. {kind} umarmt einen Plüschwal im Maßstab eins zu eins.', optionen: [
        { text: '„Wir machen ein Foto für die Wunschliste“', probe: ['verhandeln', 5], dann: 'foto', sonst: 'wal' }, { text: 'Kaufen', dann: 'walkauf', effekt: { geld: -35 } } ] },
      foto: { text: 'Der alte Trick mit der Wunschliste. Sie hat inzwischen 340 Einträge, darunter „der Mond“.', effekt: { chaos: -18, kxp: { geduld: 2 } }, ende: 'weiter' },
      walkauf: { text: 'Er heißt Walter. Er bekommt den Beifahrersitz. {partner} fährt mit dem Bus.', effekt: { chaos: -30, naehe: 15 }, ende: 'weiter' },
      wal: { text: 'Der Wal und das Kind bilden eine Einheit. Drei Angestellte ziehen am Wal. Du ziehst am Kind.', effekt: { chaos: 20, ruhe: -7 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: '„Was war am schönsten?“ „Die Taube.“ „Und der Elefant?“ „Welcher Elefant?“', effekt: { luft: 100, naehe: 35, ruhe: 6, xp: { logistik: 3 }, kxp: { mut: 2 } } },
      schlecht: { text: 'Ihr habt den Parkplatz ausführlich gesehen. Und eine Taube.', effekt: { luft: 60, ruhe: -14, xp: { nerven: 3 } } } } },

  { id: 'strand', titel: 'Am Strand', auftrag: 'Eincremen, Hut, Burg. Und ein einziges Mal selbst ins Wasser. Die Sonne wartet nicht.', sekunden: 65, minuten: 110, boden: 'sand', gewinn: 'ziele', eigenLust: 7,
    karte: [
      '~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~',
      '::::::::4:::::::::q:::',
      '::::::::::::::::::::::',
      ':::3::::::::::::::::::',
      ':::::::::::::::::u::::',
      '::::::::1:::::::::::::',
      '::::::::::::::::::::::',
      ':e:::::::::P::::2:::::',
      '::::::::::::::::::::::',
      ',,,,,,,Y,,,,,,o,,,Y,,,',
      'ZZZZZZZZZZZZZZZZZZZZZZ'],
    kinder: ['mia', 'lotte'],
    ziele: [
      { zeichen: '1', name: 'Eincremen, ganz', bild: 'creme', tun: 'Cremen', kinder: 1, eigenes: true, szene: 'creme' }, { zeichen: '2', name: 'Hut (zum 4. Mal)', bild: 'hut', tun: 'Aufsetzen', kinder: 1, eigenes: true },
      { zeichen: '3', name: 'Burg mit Graben', bild: 'burg', tun: 'Buddeln', kinder: 1, eigenes: true, spiel: { art: 'burg' }, skill: 'basteln', punkte: [3, 1], dann: 'burgsteht', sonst: 'burgweg' }, { zeichen: '4', name: 'Du. Im Meer. Allein.', bild: 'welle', tun: 'Schwimmen', dauer: 6, effekt: { ich: 25 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'q', name: 'Qualle', bild: 'qualle', ruf: 'Wackelpudding!', chaos: 20, szene: 'qualle' }, { zeichen: 'u', name: 'Fremde Sandburg', bild: 'burg', ruf: 'Ich bin ein Riese!', chaos: 20, szene: 'riese' },
      { zeichen: 'e', name: 'Eisbude', bild: 'eis', ruf: 'EIIIIS!', chaos: 12 }, { zeichen: 'o', name: 'Müllmöwe', bild: 'taube', ruf: 'Die hat meinen Keks!', chaos: 14 } ],
    szenen: {
      burgsteht: { text: 'Die dritte Welle zieht sich zurück. Die Burg steht. {kind} salutiert. Ein fremder Opa auch. Du bist jetzt offiziell Bauleitung.', effekt: { chaos: -15, naehe: 8, kxp: { selbst: 1 } }, ende: 'weiter' },
      burgweg: { text: 'Das Meer hat gewonnen. {kind} winkt der Burg nach: „Die wohnt jetzt in Dänemark.“ Ihr habt beide nasse Hosen und keine Reue.', effekt: { chaos: 8, naehe: 5 }, ende: 'weiter' },
      creme: { text: 'Lichtschutzfaktor 50. Einzucremen: ein nasser, sandiger, kichernder Aal. Ergebnis bisher: paniert.', optionen: [
        { text: '„Ich male dir ein Tigerfell“', probe: ['basteln', 4], dann: 'tiger', sonst: 'paniert' }, { text: 'Technik vom Wickeltisch', probe: ['wickeln', 5], dann: 'griff', sonst: 'paniert' } ] },
      tiger: { text: 'Streifen für Streifen, bis alles voll ist. Der Tiger brüllt zufrieden.', effekt: { chaos: -15, naehe: 10 }, ende: 'weiter' },
      griff: { text: 'Fünf Jahre Training, neun Sekunden. Die Bademeisterin pfeift anerkennend.', effekt: { chaos: -15, sek: 5 }, ende: 'weiter' },
      paniert: { text: 'Schnitzel Wiener Art. Schützt vermutlich auch.', effekt: { chaos: 8, sek: -6 }, ende: 'weiter' },
      qualle: { text: '{kind} trägt eine Qualle auf der Schaufel. „Die ist traurig. Sie kommt mit ins Hotel.“', optionen: [
        { text: '„Ihre Mutter ruft sie, hörst du?“', probe: ['ausreden', 5], dann: 'mutter', sonst: 'glibber' }, { text: 'Feierliche Rückgabe ans Meer', probe: ['charme', 3], dann: 'mutter', sonst: 'glibber' } ] },
      mutter: { text: 'Ihr winkt der Qualle. Sie wabert. Das ist Quallisch für Danke.', effekt: { chaos: -20 }, ende: 'weiter' },
      glibber: { text: 'Sie ist jetzt in deiner Strandtasche. Beim Autoschlüssel. Bei ALLEM.', effekt: { chaos: 14, ruhe: -7 }, ende: 'weiter' },
      riese: { text: 'Die Burg hatte Türme, eine Zugbrücke und vier Stunden Vater-Tochter-Zeit. „Hatte“, weil {kind} ein Riese war.', optionen: [
        { text: 'Wiederaufbau. Mit Subunternehmer.', probe: ['basteln', 5], dann: 'aufbau', sonst: 'zorn' }, { text: '„Das war die Flut“', probe: ['ausreden', 6], dann: 'flut', sonst: 'zorn' }, { text: 'Auf ein Wunder hoffen', probe: ['glueck', 5], dann: 'flut', sonst: 'zorn' } ] },
      aufbau: { text: 'Größer, schöner, mit Tiefgarage. Der fremde Vater weint und bietet euch Melone an.', effekt: { chaos: -20, freunde: 10 }, ende: 'weiter' },
      flut: { text: 'Im selben Moment kommt eine Welle und nimmt den Rest mit. Das Meer deckt dich.', effekt: { chaos: -20 }, ende: 'weiter' },
      zorn: { text: 'Der Vater sagt nichts. Er dreht nur sein Handtuch, Zentimeter für Zentimeter, in deine Sonne.', effekt: { chaos: 14, ruhe: -6 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Salz auf der Haut, Sand an Stellen, die du nicht kanntest. Du warst schwimmen! Sechs Sekunden. Es war das ganze Meer.', effekt: { luft: 100, naehe: 40, ich: 15, ruhe: 14, xp: { logistik: 3 } } },
      schlecht: { text: 'Ihr zieht ab. Mit zwei Schaufeln, drei Schuhen und einem Schwimmflügel. Der Strand folgt euch, er ist in der Tasche.', effekt: { luft: 80, ruhe: -10, xp: { nerven: 3 } } } } },

  { id: 'buffet', titel: 'Hotelbuffet', auftrag: 'Alle satt bekommen. Auch dich. Das Hotel nennt sich „familienfreundlich“, die weißen Tischdecken wissen davon nichts.', sekunden: 60, minuten: 60, boden: 'fliesen', gewinn: 'ziele',
    karte: [
      '####################',
      '#.1....2......3....#',
      '#.TTTTTTTTTTTTTTTT.#',
      '#..................#',
      '#....b.............#',
      '#..TT....TT....TT..#',
      '#..SS....SS....SS..#',
      '#...............h..#',
      '#..TT....TT....TT..#',
      '#..SS....SS....SS..#',
      '#.k................#',
      '#.........P....4...#',
      '####################'],
    kinder: ['leopold', 'frida', 'emil'],
    ziele: [
      { zeichen: '1', name: 'Pommes für {kind}', bild: 'pommes', tun: 'Auftun' }, { zeichen: '2', name: 'Eine Gurkenscheibe, symbolisch', bild: 'gurke', tun: 'Auftun', szene: 'gurke' }, { zeichen: '3', name: 'Teller für {partner}', bild: 'nudel', tun: 'Stapeln', spiel: { art: 'turm', titel: 'Der Turm' }, skill: 'einhand', punkte: [3, 1], dann: 'serviert', sonst: 'rutsch' },
      { zeichen: '4', name: 'Selbst essen. Im Sitzen.', bild: 'topf', tun: 'Essen', dauer: 6, effekt: { ich: 14 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'b', name: 'Schokobrunnen', bild: 'schoko', ruf: 'Da kann man DUSCHEN!', chaos: 26, szene: 'brunnen' }, { zeichen: 'h', name: 'Tischdecke', bild: 'tuch', ruf: 'Zaubertrick!', chaos: 20 }, { zeichen: 'k', name: 'Rezeptionsklingel', bild: 'glocke', ruf: 'Pling! Pling! Pling!', chaos: 12 } ],
    szenen: {
      serviert: { text: '{partner} sieht den Turm, dann dich, dann den Turm. {kind} nimmt von ganz oben etwas Grünes. Und kaut.', effekt: { paar: 6, chaos: -12, kxp: { essen: 1 } }, ende: 'weiter' },
      rutsch: { text: 'Der Teppich hat jetzt ein Muster. {partner} bekommt eine Banane. „Danke, Schatz.“', effekt: { chaos: 10 }, ende: 'weiter' },
      gurke: { text: 'Eine Gurkenscheibe. Fürs Gewissen. {kind} hat sie aus zwölf Metern Entfernung gesehen.', optionen: [
        { text: '„Die ist nur zum Angucken“', probe: ['kind:essen', 4], dann: 'isst', sonst: 'nein' }, { text: 'Als Auge auf ein Pommesgesicht legen', probe: ['basteln', 4], dann: 'isst', sonst: 'nein' } ] },
      isst: { text: 'Gegessen. Einfach so. Ihr seht euch an, {partner} und du, und sagt kein Wort. Nichts kaputt machen.', effekt: { chaos: -15, kxp: { essen: 3 } }, ende: 'weiter' },
      nein: { text: '„Die Gurke war an den Pommes!“ Alles kontaminiert. Neuer Teller.', effekt: { sek: -8, chaos: 8 }, ende: 'weiter' },
      brunnen: { text: '{kind}, Ärmel hochgekrempelt, steht vor dem Schokobrunnen. Der Oberkellner ist auch da. Sein Schnurrbart zittert.', optionen: [
        { text: '„Wir sind vom Hygieneinstitut“', probe: ['buerokratie', 5], dann: 'institut', sonst: 'braun' }, { text: 'Den Oberkellner um ein Autogramm bitten', probe: ['charme', 5], dann: 'institut', sonst: 'braun' }, { text: 'Hechtsprung', probe: ['nerven', 5], dann: 'gerettet', sonst: 'braun' } ] },
      institut: { text: 'Er steht stramm. Ihr bekommt einen Tisch am Fenster und Buntstifte.', effekt: { chaos: -28 }, ende: 'weiter' },
      gerettet: { text: 'Kind trocken. Du nicht. Du schmeckst hervorragend.', effekt: { chaos: -18 }, ende: 'weiter' },
      braun: { text: 'Bis zur Schulter. Danach Umarmung. Du trugst Leinen, in Weiß. Optimistisch.', effekt: { chaos: 24, ruhe: -8, naehe: 10 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Alle satt. Du hattest warme Kartoffeln. Du planst, das in den Lebenslauf zu schreiben.', effekt: { hunger: 100, ich: 10, paar: 12, ruhe: 10 } },
      schlecht: { text: 'Das Hotel empfiehlt für morgen den Zimmerservice. Dringend. Er ist auch gratis.', effekt: { hunger: 80, ruhe: -10, xp: { nerven: 2 } } } } },

  { id: 'rodelberg', titel: 'Rodelhügel', auftrag: 'Handschuhe an, Schlitten hoch, Schlitten runter, Kakao. Die Reihenfolge ist egal. Die Handschuhe sehen das anders.', sekunden: 65, minuten: 70, boden: 'schnee', gewinn: 'ziele', schnee: true, eigenLust: 7,
    karte: [
      'YYYYYYYYYYYYYYYYYYYYYY',
      'Y....................Y',
      'Y.....2.......e......Y',
      'Y....................Y',
      'Y..B..............B..Y',
      'Y....................Y',
      'Y.........3.......g..Y',
      'Y....................Y',
      'Y..m.................Y',
      'Y.............B......Y',
      'Y....1...P...........Y',
      'Y..............o.4...Y',
      'ZZZZZZZZZZZZZZZZZZZZZZ'],
    kinder: ['mats', 'frida'],
    ziele: [
      { zeichen: '1', name: 'Handschuhe (zum 3. Mal)', bild: 'handschuh', tun: 'Anziehen', kinder: 1, eigenes: true, szene: 'handschuh' }, { zeichen: '2', name: 'Schlitten hochziehen', bild: 'schlitten', tun: 'Ziehen', dauer: 4, skill: 'logistik' },
      { zeichen: '3', name: 'Abfahrt zu zweit', bild: 'stern', tun: 'Festhalten!', kinder: 1, eigenes: true, spiel: { art: 'rodeln' }, skill: 'reflexe', punkte: [2, 1], dann: 'flug', sonst: 'busch' }, { zeichen: '4', name: 'Kakao am Stand', bild: 'kaffee', tun: 'Anstehen', dauer: 4, skill: 'charme', effekt: { ich: 10, freunde: 8, geld: -5 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'g', name: 'Gelber Schnee', bild: 'banane', ruf: 'Zitroneneis!', chaos: 20, szene: 'gelb' }, { zeichen: 'e', name: 'Eiszapfen', bild: 'eiszapfen', ruf: 'Ein SCHWERT!', chaos: 18 },
      { zeichen: 'm', name: 'Fremder Schneemann', bild: 'schneemann', ruf: 'Ich umarm den!', chaos: 20, szene: 'kopf' }, { zeichen: 'o', name: 'Glatte Stelle', bild: 'pfuetze', ruf: 'GUCK MAL!', chaos: 12 } ],
    szenen: {
      handschuh: { text: 'Fünf Finger, vier Fächer. „Da ist schon einer drin!“ Im Daumen sitzen zwei Finger, im kleinen Finger sitzt keiner. Dafür Schnee.', optionen: [
        { text: '„Der Daumen wohnt allein. Der will das so“', probe: ['erzaehlen', 4], dann: 'sitzt', sonst: 'faust' }, { text: 'Pusten, zählen, schieben', probe: ['beruhigen', 4], dann: 'sitzt', sonst: 'faust' } ] },
      sitzt: { text: 'Alle fünf in ihren Zimmern. {kind} winkt jedem einzeln gute Nacht.', effekt: { chaos: -15, naehe: 8 }, ende: 'weiter' },
      faust: { text: 'Es ist jetzt ein Fäustling. Aus einem Fingerhandschuh. Geht auch.', effekt: { chaos: 6, sek: -4 }, ende: 'weiter' },
      flug: { text: 'Fahrtwind, Schnee im Gesicht, zwei Stimmen, ein Ton: „AAAAAAAH!“ Unten ist es kurz still. Dann: „NOCH MAL!“ Das warst du.', effekt: { chaos: -25, ich: 12, naehe: 10, kxp: { mut: 2 } }, ende: 'weiter' },
      busch: { text: 'Der Busch war weich. Ihr sitzt drin und spuckt Schnee. {kind} sagt: „Da wollte ich hin.“', effekt: { chaos: 8, ruhe: -3, naehe: 8 }, ende: 'weiter' },
      gelb: { text: '{kind} hält eine Handvoll gelben Schnee hoch. Der Mund ist schon offen. Du siehst den Dackel am Hang. Der Dackel sieht weg.', optionen: [
        { text: 'Hechtsprung', probe: ['reflexe', 4], dann: 'gerettet', sonst: 'zitrone' }, { text: '„Das gehört dem Dackel. Der ist da eigen“', probe: ['ausreden', 4], dann: 'gerettet', sonst: 'zitrone' } ] },
      gerettet: { text: 'Die Handvoll fliegt. In Zeitlupe. Der Dackel nickt dir zu. Unter Ehrenleuten.', effekt: { chaos: -20 }, ende: 'weiter' },
      zitrone: { text: '„Schmeckt nicht nach Zitrone.“ Du wäschst einen Mund mit sauberem Schnee aus und redest nie wieder darüber.', effekt: { chaos: 15, ruhe: -6, xp: { medizin: 1 } }, ende: 'weiter' },
      kopf: { text: 'Die Umarmung war herzlich. Der Kopf des Schneemanns liegt jetzt im Arm von {kind}. Drei große Jungs schauen sehr ernst.', optionen: [
        { text: 'Kopf wieder drauf, mit Statik', probe: ['basteln', 4], dann: 'heil', sonst: 'jungs' }, { text: '„Er wollte euch nur etwas zuflüstern“', probe: ['charme', 4], dann: 'heil', sonst: 'jungs' } ] },
      heil: { text: 'Er hat jetzt einen Schal, eine bessere Nase und deine Mütze. Die Jungs sind beeindruckt. Deine Ohren frieren.', effekt: { chaos: -20, freunde: 5 }, ende: 'weiter' },
      jungs: { text: 'Schneebälle von drei Seiten. Du hältst {kind} hinter dich und die Stellung. Ungefähr neun Sekunden.', effekt: { chaos: 14, ruhe: -6 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Auf dem Heimweg liegt {kind} auf dem Schlitten und sieht in den Himmel. „Es schneit mir in den Mund.“ Du ziehst. Es ist gar nicht schwer.', effekt: { luft: 100, naehe: 35, ich: 10, ruhe: 14, xp: { reflexe: 2 } } },
      schlecht: { text: 'Schnee im Nacken, im Stiefel und irgendwie in der Brotdose. {kind} möchte getragen werden. Der Schlitten auch.', effekt: { luft: 70, naehe: 10, ruhe: -10, xp: { nerven: 2 } } } } },

  { id: 'schwimmbad', titel: 'Schwimmbad', auftrag: 'Umziehen, Ringe tauchen, Rutsche. Und eine ganze Bahn nur für dich. Es hallt. Alles hallt.', sekunden: 70, minuten: 110, boden: 'bad', gewinn: 'ziele', eigenLust: 7,
    karte: [
      '######################',
      '#1.....#.......p.....#',
      '#......#.............#',
      '#....................#',
      '#..P.................#',
      '#......#..~~~~~~~~~..#',
      '########..~~~~~~~~~..#',
      '#.....4...~~~~~~~~~.t#',
      '#.........~~~~~~~~~..#',
      '#..~~~~...~~~~~~~~~..#',
      '#.w~~~~...2..........#',
      '#..~~~~..........3...#',
      '#...............f....#',
      '######################'],
    kinder: ['mia', 'anton'],
    ziele: [
      { zeichen: '1', name: 'Umkleide, zu zweit in einer', bild: 'hose', tun: 'Umziehen', kinder: 1, eigenes: true, szene: 'umkleide' }, { zeichen: '2', name: 'Nach Ringen tauchen', bild: 'seepferd', tun: 'Tauchen', kinder: 1, eigenes: true, szene: 'ringe' },
      { zeichen: '3', name: 'Die große Rutsche', bild: 'rutsche', tun: 'Rutschen', kinder: 1, eigenes: true, szene: 'rutsche' }, { zeichen: '4', name: 'Eine Bahn. Du. Allein.', bild: 'welle', tun: 'Schwimmen', dauer: 6, skill: 'entspanntheit', effekt: { ich: 22, schlaf: 4 } } ],
    ausgang: null,
    verlockungen: [
      { zeichen: 'p', name: 'Pommesbude', bild: 'pommes', ruf: 'POMMES!', chaos: 14, szene: 'pommes' }, { zeichen: 't', name: 'Fünfmeterturm', bild: 'ausruf', ruf: 'Ich spring da runter!', chaos: 22, szene: 'turm' },
      { zeichen: 'w', name: 'Babybecken', bild: 'ente', ruf: 'Da ist es so schön warm!', chaos: 12 }, { zeichen: 'f', name: 'Haartrockner', bild: 'robo', ruf: 'Der pustet mich weg!', chaos: 12 } ],
    szenen: {
      umkleide: { text: 'Ein Quadratmeter, zwei Menschen, eine nasse Bank. {kind} öffnet die Tür. Du hast gerade nichts an. {kind} winkt den Leuten.', optionen: [
        { text: 'Tür mit dem Fuß fangen', probe: ['reflexe', 5], dann: 'zu', sonst: 'offen' }, { text: 'Freundlich zurückwinken', probe: ['haltung', 5], dann: 'wuerde', sonst: 'offen' } ] },
      zu: { text: 'Klack. Niemand hat etwas gesehen. Fast niemand. Herr Yilmaz grüßt.', effekt: { chaos: -12, sek: 4 }, ende: 'weiter' },
      wuerde: { text: 'Du winkst wie die Königin. Alle winken zurück. Ein Mann verbeugt sich.', effekt: { chaos: -15, ich: 5 }, ende: 'weiter' },
      offen: { text: 'Du hältst dir vor, was da ist: einen Schwimmflügel. Er ist nicht aufgepustet.', effekt: { chaos: 10, ruhe: -5 }, ende: 'weiter' },
      ringe: { text: 'Der rote Ring liegt unten. {kind} holt Luft, bis die Backen rund sind, und sieht dich an. „Du lässt nicht los.“', optionen: [
        { text: 'Du zuerst: alle Ringe tauchen', spiel: { art: 'tauchen' }, skill: 'nerven', punkte: [3, 1], dann: 'ring', sonst: 'prust' },
        { text: '„Ich halte dich. Bis du loslässt“', probe: ['kind:mut', 4], dann: 'ring', sonst: 'prust' }, { text: 'Erst du, dann {kind}', probe: ['nerven', 4], dann: 'ring', sonst: 'prust' }, { text: 'Der Ring ist ein Schatz, und hier kommen Piraten', probe: ['erzaehlen', 4], dann: 'ring', sonst: 'prust' } ] },
      ring: { text: 'Zwei Füße, Blasen, Stille. Dann ein Ring. Darunter ein Arm. Darunter ein Strahlen, das bis ans Hallendach reicht.', effekt: { chaos: -25, naehe: 15, ruhe: 5, kxp: { mut: 3 } }, ende: 'weiter' },
      prust: { text: 'Viel Wasser, innen wie außen. „Der Ring wollte noch nicht.“ Ihr grüßt ihn von oben.', effekt: { chaos: 10, naehe: 8, kxp: { mut: 1 } }, ende: 'weiter' },
      rutsche: { text: '86 Meter, schwarze Röhre, Ampel. Vor euch weint ein Vater. {kind} sagt: „Du zuerst.“ Und dann: „Nein, ICH.“ Und dann schiebt jemand.', optionen: [
        { text: 'Zusammen, Kind auf den Schoß', probe: ['einhand', 4], dann: 'sause', sonst: 'wasserfall' }, { text: 'Todesmutig voran', probe: ['nerven', 5], dann: 'sause', sonst: 'wasserfall' } ] },
      sause: { text: 'Man hört euch im ganzen Bad. Euch beide. Der Bademeister lächelt. Er hat seit 1998 nicht gelächelt.', effekt: { chaos: -20, ich: 10, naehe: 12 }, ende: 'weiter' },
      wasserfall: { text: 'Du kommst rückwärts an. Deine Hose kommt später. {kind} erzählt es allen. „Und dann war sie WEG!“', effekt: { chaos: 12, ruhe: -4, luft: 10 }, ende: 'weiter' },
      pommes: { text: 'Nach sieben Minuten im Wasser ist {kind} „fast verhungert“. Vor der Bude stehen elf tropfende Kinder. Man riecht Glück und Frittierfett.', optionen: [
        { text: 'Kaufen. Es gehört dazu', effekt: { geld: -5 }, dann: 'fett' }, { text: '„Nach der Rutsche. Ehrenwort“', probe: ['verhandeln', 5], dann: 'spaeter', sonst: 'hunger' } ] },
      fett: { text: 'Eine Portion, zwei Gabeln, blaue Lippen. Kein Essen der Welt schmeckt so. Du hast nur neun probiert.', effekt: { chaos: -20, hunger: 30, ruhe: 4, sek: -5 }, ende: 'weiter' },
      spaeter: { text: 'Handschlag mit schrumpeligen Fingern. Der Vertrag ist nass, aber gültig.', effekt: { chaos: -18, kxp: { geduld: 2 } }, ende: 'weiter' },
      hunger: { text: '„ICH VERHUNGERE!“ Es hallt. „VERHUNGERE … hungere … ungere.“ Das ganze Bad sieht dich an.', effekt: { chaos: 15, ruhe: -6 }, ende: 'weiter' },
      turm: { text: '{kind} steht auf der zweiten Sprosse vom Fünfer. Oben wartet ein Jugendlicher und überlegt. Seit gestern.', optionen: [
        { text: '„Der Turm ist erst ab sieben. Steht da“', probe: ['ausreden', 5], dann: 'abstieg', sonst: 'klettern' }, { text: '„Zeig mir den Sprung vom Rand!“', probe: ['ablenken', 4], dann: 'rand', sonst: 'klettern' } ] },
      abstieg: { text: 'Da steht „Bitte nicht rennen“. {kind} kann noch nicht lesen. Diesen Trick hast du noch genau ein Jahr.', effekt: { chaos: -18 }, ende: 'weiter' },
      rand: { text: 'PLATSCH. „War der hoch?“ „Sehr hoch.“ Es waren zwanzig Zentimeter. Es war der höchste Sprung der Welt.', effekt: { chaos: -22, luft: 15, kxp: { mut: 1 } }, ende: 'weiter' },
      klettern: { text: 'Du kletterst hinterher. Oben kurze Aussprache, unten Publikum. Ihr kommt über die Treppe zurück. Zu dritt. Der Jugendliche bedankt sich.', effekt: { chaos: 14, ruhe: -7, sek: -5 }, ende: 'weiter' } },
    ergebnis: {
      gut: { text: 'Nasse Haare, rote Augen, ein Kind, das im Auto mitten im Wort einschläft. Auf dem Rücksitz liegt ein roter Ring. Ihr bringt ihn nächstes Mal zurück.', effekt: { luft: 100, naehe: 35, ich: 10, ruhe: 12, xp: { nerven: 2 }, kxp: { mut: 1 } } },
      schlecht: { text: 'Ihr seid draußen. Mit einer fremden Socke, ohne Brille, und deine Haare riechen bis Donnerstag. „Gehen wir morgen wieder?“', effekt: { luft: 85, naehe: 15, ruhe: -10, xp: { nerven: 3 } } } } },
];
