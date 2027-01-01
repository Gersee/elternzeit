// Große Momente der jüngeren Kinder. {kind} ist hier das Kind, um das es geht, {gross} das nächstältere.
// ausloeser 'meilenstein': kommt nach dem eigenen Alter des Kindes, siehe meilensteine in daten/geschwister.js.
// Dahinter: Quests für alle, sobald es Geschwister gibt (zweit: true).
export default [
  { id: 'g_brei', titel: 'Brei, zweite Auflage', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} ist ein halbes Jahr alt und soll Brei essen. Beim ersten Kind hast du Pastinaken gedämpft. Jetzt hast du ein Gläschen, einen Löffel und {gross}. {gross} hat auch einen Löffel.', optionen: [
      { text: '{gross} darf füttern', probe: ['bande:harmonie', 2], dann: 'team', sonst: 'schlacht' }, { text: 'Selbst füttern, mit Flugzeug', spiel: { art: 'loeffel' }, skill: 'kochen', dann: 'flug', sonst: 'schlacht' } ] },
    team: { text: 'Ein Löffel für {kind}, ein Löffel für {gross}, ein Löffel für die Wand. {kind} sperrt den Mund auf wie ein Spatz. Für dich hat es das nie getan.', effekt: { hunger: 50, naehe: 15, ruhe: 6 }, ende: 'gut' },
    flug: { text: 'Das Flugzeug landet. Elfmal hintereinander. Der Tower, also {gross}, gibt jede Landung einzeln frei.', effekt: { hunger: 55, zeit: 10 }, ende: 'gut' },
    schlacht: { text: 'Der Brei ist überall, nur nicht in {kind}. {gross} ist begeistert und fragt, ob es morgen wieder Brei gibt.', effekt: { hunger: 15, ruhe: -8, zeit: 20 }, ende: 'schlecht' } } },

  { id: 'g_krabbeln', titel: 'Jetzt kann es überall hin', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} krabbelt. Geradewegs auf die kleinen Bausteine von {gross} zu. {gross} schreit: „Das sind MEINE!“ {kind} schreit nicht. {kind} hat schon etwas im Mund.', optionen: [
      { text: 'Den Baustein herausfischen', probe: ['reflexe', 3], dann: 'gefischt', sonst: 'weg' }, { text: '{gross} baut eine Festung mit Tor', probe: ['kind:selbst', 2], dann: 'festung', sonst: 'belagert' } ] },
    gefischt: { text: 'Erwischt. Es war ein Vierer. Ab heute wohnen die Bausteine einen Meter höher, und {gross} ist Wächter.', effekt: { ruhe: 5 }, ende: 'gut' },
    weg: { text: 'Zu spät. Die Kinderärztin sagt: „Kommt auf natürlichem Weg.“ {gross} möchte den Baustein danach zurück. Du nicht.', effekt: { ruhe: -10, zeit: 20 }, ende: 'schlecht' },
    festung: { text: 'Hinter dem Sofa entsteht ein Reich. {kind} darf rein, wenn es „bitte“ sagt. Es sagt „ba“. Das gilt.', effekt: { ruhe: 9, naehe: 15 }, ende: 'gut' },
    belagert: { text: 'Die Festung hält elf Sekunden. {kind} sitzt in den Trümmern und strahlt. {gross} ruft nach der Regierung. Das bist du.', effekt: { ruhe: -7, zeit: 15 }, ende: 'schlecht' } } },

  { id: 'g_kita', titel: 'Eingewöhnung, diesmal bist du Profi', ausloeser: 'aktion:kita', meilenstein: true, ohneKind: true, szenen: {
    start: { text: 'Erster Kita-Tag für {kind}. Du kennst die Garderobe, die Regeln und den Trick mit dem schnellen Abschied. Du weinst also nur ein bisschen. {kind} sieht dich an, die Unterlippe bebt.', optionen: [
      { text: 'Kurzer Abschied, fester Schritt', probe: ['nerven', 4], dann: 'profi', sonst: 'zurueck' }, { text: 'Erzählen, was {gross} hier alles erlebt hat', probe: ['erzaehlen', 3], dann: 'erbe', sonst: 'zurueck' } ] },
    profi: { text: 'Du gehst, ohne dich umzudrehen. Hinter dem Müllhäuschen stehen drei neue Eltern. Du reichst ihnen wortlos ein Feuchttuch. So schließt sich das.', effekt: { ruhe: 8, ich: 12 }, ende: 'gut' },
    erbe: { text: '„Das ist der Haken von {gross}!“ {kind} legt die Hand darauf und lässt dich los. Derselbe Haken. Dein Herz macht kurz etwas Medizinisches.', effekt: { ruhe: 10, naehe: 20, ich: 6, kxp: { mut: 2 } }, ende: 'gut' },
    zurueck: { text: 'Du bist viermal zurückgekommen. Beim vierten Mal hat {kind} dir gewunken, damit du endlich gehst. Die Erzieherin kennt dich ja.', effekt: { ruhe: -4, ich: 4, zeit: 25, kxp: { mut: 1 } }, ende: 'egal' } } },

  { id: 'g_nein', titel: 'Das zweite Nein', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} hat ein neues Wort: Nein. Es hat es von {gross}, aber {kind} spielt es auf einem ganz anderen Niveau. Gerade liegt es vor der Haustür, in einer Socke.', optionen: [
      { text: 'Danebenlegen', probe: ['entspanntheit', 4], dann: 'liegen', sonst: 'lang' }, { text: '{gross} um fachlichen Rat bitten', probe: ['bande:harmonie', 4], dann: 'rat', sonst: 'lang' } ] },
    liegen: { text: 'Ihr liegt zu zweit im Flur. Dann zu dritt. Von hier sieht man den Staub unter der Kommode. {kind} steht auf und holt den Besen. Nein, sagt es dabei.', effekt: { ruhe: 8, naehe: 25, zeit: 15 }, ende: 'gut' },
    rat: { text: '{gross} beugt sich hinunter und flüstert etwas. {kind} steht auf und zieht die zweite Socke an. Den Satz verrät dir niemand.', effekt: { ruhe: 12, naehe: 10, kxp: { geduld: 2 } }, ende: 'gut' },
    lang: { text: 'Eine halbe Stunde. Eine Socke. Am Ende geht ihr mit einer Socke. Der Fuß ohne Socke hat gewonnen und lässt sich feiern.', effekt: { ruhe: -11, zeit: 30, kxp: { geduld: 1 } }, ende: 'schlecht' } } },

  { id: 'g_toepfchen', titel: 'Publikum am Töpfchen', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} sitzt auf dem Töpfchen. {gross} sitzt davor und erklärt, wie es geht, mit Vorführung. {kind} hält das alles für eine Theateraufführung und klatscht.', optionen: [
      { text: '{gross} zum Trainer ernennen', probe: ['bande:harmonie', 4], dann: 'trainer', sonst: 'daneben' }, { text: 'Publikum raus, Tür zu, singen', probe: ['improvisation', 4], dann: 'solo', sonst: 'daneben' } ] },
    trainer: { text: '„Und jetzt drücken. Gut. Sehr gut.“ Ein Geräusch. Stille. Dann Jubel wie im Stadion. Das Töpfchen wird herumgezeigt. Leider.', effekt: { windel: 80, ruhe: 9, kxp: { selbst: 3 } }, ende: 'gut' },
    solo: { text: 'Drei Strophen, ein Erfolg. {kind} winkt zum Abschied hinterher. {gross} auch, durch den Türspalt.', effekt: { windel: 70, ruhe: 5, zeit: 15, kxp: { selbst: 2 } }, ende: 'gut' },
    daneben: { text: 'Neben dem Töpfchen. Auf dem Teppich. Auf {gross}. Alle drei sind überrascht, du am wenigsten.', effekt: { windel: 40, ruhe: -9, zeit: 20, tuecher: -1, kxp: { selbst: 1 } }, ende: 'schlecht' } } },

  { id: 'g_zimmer', titel: 'Die Grenze', ausloeser: 'meilenstein', szenen: {
    start: { text: '{gross} hat eine Linie durchs Kinderzimmer geklebt. Auf der einen Seite: das Bett, das Spielzeug, das Fenster. Auf der anderen: {kind} und ein Kaktus.', optionen: [
      { text: 'Einen Staatsvertrag aushandeln', probe: ['verhandeln', 5], dann: 'vertrag', sonst: 'krieg' }, { text: 'Die Linie zur Rennstrecke erklären', probe: ['improvisation', 5], dann: 'rennen', sonst: 'krieg' } ] },
    vertrag: { text: 'Paragraf 1: Der Kaktus ist neutral. Paragraf 2: Das Fenster gehört allen, auch der Mond. Unterschrieben mit Fingerfarbe.', effekt: { ruhe: 8, naehe: 20, zeit: 20, kxp: { geduld: 2 } }, ende: 'gut' },
    rennen: { text: 'Autos rollen die Grenze entlang, hin und her, bis niemand mehr weiß, welche Seite wem gehörte. Abends klebt die Linie an deiner Socke.', effekt: { ruhe: 10, naehe: 15, luft: 20 }, ende: 'gut' },
    krieg: { text: '{kind} hat einen Fuß über die Linie gestellt. Nur einen. Ganz langsam. Mit Blickkontakt. Du hörst es durch zwei Türen.', effekt: { ruhe: -12, naehe: -15, zeit: 15 }, ende: 'schlecht' } } },

  { id: 'g_warum', titel: '„Warum darf {gross} das?“', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} führt Buch. {gross} darf länger aufbleiben, hat das größere Messer und war „ZUERST da, das ist gemein“. {kind} verlangt eine Erklärung.', optionen: [
      { text: 'Etwas finden, das nur {kind} darf', probe: ['verhandeln', 5], dann: 'nur', sonst: 'liste' }, { text: '„Weil du noch wächst. Dein Messer auch“', probe: ['halbwissen', 4], dann: 'messer', sonst: 'liste' } ] },
    nur: { text: '{kind} darf ab sofort als Einziges auf den Aufzugknopf drücken. Ein Amt auf Lebenszeit. {gross} tut, als wäre das egal. Es ist nicht egal.', effekt: { ruhe: 8, naehe: 25 }, ende: 'gut' },
    messer: { text: '{kind} misst das Messer jeden Abend nach. Es wächst wirklich, sagt es. Du wirst irgendwann ein größeres kaufen müssen.', effekt: { ruhe: 6, naehe: 15 }, ende: 'gut' },
    liste: { text: 'Die Liste hat 31 Punkte. Punkt 12 ist berechtigt. Ihr vertagt euch. {gross} hat heimlich auch eine Liste angefangen.', effekt: { ruhe: -9, naehe: -10, zeit: 20 }, ende: 'schlecht' } } },

  { id: 'g_schultuete', titel: 'Schultüte Nummer zwei', ausloeser: 'meilenstein', szenen: {
    start: { text: 'Einschulung von {kind}. Auf dem Schrank liegt noch die Tüte von {gross}, leicht eingedrückt. {kind} sieht sie an. „Ich will eine EIGENE.“ Es ist halb sieben.', optionen: [
      { text: 'Heißkleber. Der zweite Frühling', spiel: { art: 'zeitpunkt', schritte: ['Falten', 'Kleben', 'Finger retten', 'Glitzer'], schwer: 1 }, skill: 'basteln', dann: 'eigen', sonst: 'schief' }, { text: '{gross} gestaltet sie um', probe: ['bande:harmonie', 5], dann: 'erbe', sonst: 'schief' } ] },
    eigen: { text: 'Ein Drache mit Glitzerzähnen. {kind} stellt sich daneben. Die Tüte ist größer. Noch.', effekt: { naehe: 30, ich: 10, zeit: 30 }, ende: 'gut' },
    erbe: { text: '{gross} hat die ganze alte Tüte beklebt und innen etwas hineingeschrieben: „Keine Angst. Die Toiletten sind links.“ Du musst kurz in die Küche.', effekt: { naehe: 40, ruhe: 15, zeit: 20 }, ende: 'gut' },
    schief: { text: 'Sie ist schief. „Wie die von {gross}!“, ruft {kind}. Es war nie ein größeres Kompliment gemeint.', effekt: { naehe: 30, ruhe: 5, zeit: 30 }, ende: 'gut' } } },

  { id: 'g_schule', titel: 'Der große Tag, noch einmal', ausloeser: 'meilenstein', szenen: {
    start: { text: '{kind} hat den Ranzen schon seit fünf Uhr auf. Auch beim Frühstück, auch auf dem Klo. {gross} geht voran: „Ich zeig dir alles.“', optionen: [{ text: 'Alle zusammen zur Schule', dann: 'weg' }] },
    weg: { gehe: 'schule', hinweis: 'Zur Grundschule', dann: 'hof' },
    hof: { text: 'Derselbe Schulhof, dieselbe Aula, andere Handys. {kind} wird aufgerufen. Auf halbem Weg bleibt es stehen und dreht sich um. Zu dir. Und zu {gross}.', optionen: [
      { text: 'Winken. Alle. Wie ein Kreuzfahrtschiff', dann: 'winken' }, { text: '{gross} den Daumen heben lassen', probe: ['bande:harmonie', 5], dann: 'daumen', sonst: 'winken' } ] },
    winken: { text: 'Ihr winkt mit allem, was ihr habt. {partner} filmt den Boden. Später werdet ihr sagen: Es war ein schöner Boden.', effekt: { ruhe: 22, paar: 18, ich: 10, naehe: 30 }, ende: 'gut' },
    daumen: { text: '{gross} hebt den Daumen. {kind} hebt den Daumen. Dann geht es los, ohne sich noch einmal umzudrehen. Sie haben das ohne dich geregelt. Genau dafür hast du das alles gemacht.', effekt: { ruhe: 28, paar: 18, ich: 20, naehe: 30 }, ende: 'gut' } } },

  // --- Für alle mit Geschwistern, zufällig ausgelost ---
  { id: 'g_zwei_termine', titel: 'Zwei Orte, eine Uhrzeit', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 13, um: '09:45', zweit: true, ohneKind: true, szenen: {
    start: { text: 'Zettel am Kühlschrank: Elterncafé für {gross}, zehn Uhr. U-Untersuchung für {klein}, zehn Uhr. Beides in deiner Schrift. Du hast dir selbst eine Falle gestellt.', optionen: [
      { text: 'Die Praxis bezirzen', probe: ['charme', 5], dann: 'verschoben', sonst: 'rennen' }, { text: 'Beides. In zwanzig Minuten', probe: ['logistik', 5], dann: 'beides', sonst: 'rennen' } ] },
    verschoben: { text: '„Kommen Sie um elf, dann ist auch das Wartezimmer leer.“ Ein leeres Wartezimmer. Du legst vorsichtig auf, um nichts kaputt zu machen.', effekt: { ruhe: 9, freunde: 10 }, ende: 'gut' },
    beides: { text: 'Du warst bei beidem. Kurz. Im Elterncafé hast du gewogen, in der Praxis einen Kuchen abgegeben. Niemand hat sich beschwert.', effekt: { ruhe: 4, freunde: 12, zeit: 40 }, ende: 'gut' },
    rennen: { text: 'Du kommst überall zu spät und überall mit dem falschen Heft an. Dafür kennt man dich jetzt an zwei Orten.', effekt: { ruhe: -12, zeit: 45, xp: { logistik: 2 } }, ende: 'schlecht' } } },

  { id: 'g_verkauf', titel: '{gross} möchte {klein} verkaufen', ausloeser: 'zeit', vorrat: true, ab: 9, bis: 13, um: '15:45', zweit: true, szenen: {
    start: { text: 'Am Gartenzaun steht ein Schild: „{klein}. 2 Euro. Fast neu.“ {gross} sitzt daneben mit einer Kasse. Frau Petersen hat schon das Portemonnaie in der Hand.', optionen: [
      { text: 'Selbst mitbieten', probe: ['verhandeln', 5], dann: 'gekauft', sonst: 'auktion' }, { text: 'Die Garantiebedingungen vorlesen', probe: ['buerokratie', 4], dann: 'garantie', sonst: 'auktion' } ] },
    gekauft: { text: 'Für 2 Euro 50 und ein Eis geht {klein} an dich. {gross} zählt das Geld und schluckt. „Kann man auch zurückkaufen?“ Kann man.', effekt: { geld: -3, naehe: 30, ruhe: 10 }, ende: 'gut' },
    garantie: { text: '„Keine Rücknahme, auch nicht an Geburtstagen.“ {gross} klappt langsam das Schild zu. {klein} bleibt im Sortiment.', effekt: { naehe: 15, ruhe: 12 }, ende: 'gut' },
    auktion: { text: 'Herr Yilmaz bietet drei Euro. Frau Petersen vier. {klein} bietet auch, mit einem Blatt. Du brauchst eine Weile, um das wieder einzufangen.', effekt: { ruhe: -8, freunde: 10, zeit: 25 }, ende: 'schlecht' } } },

  { id: 'g_krank', titel: 'Erst das eine, dann das andere', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 12, um: '17:15', zweit: true, szenen: {
    start: { text: '{gross} ist seit heute wieder gesund. {klein} niest. Du rechnest: Inkubationszeit, {partner}, du, dann wieder {gross}. Ihr seid fertig im April.', optionen: [
      { text: 'Quarantäne mit getrennten Löffeln', probe: ['medizin', 5], dann: 'dicht', sonst: 'alle' }, { text: 'Alle in ein Bett, dann haben es alle gleichzeitig', probe: ['halbwissen', 5], dann: 'bett', sonst: 'alle' } ] },
    dicht: { text: 'Die Löffel haben Namensschilder. Der Erreger gibt auf. Er hat so etwas noch nie gesehen.', effekt: { ruhe: 9, schlaf: 6, zeit: 20 }, ende: 'gut' },
    bett: { text: 'Medizinisch fragwürdig, menschlich unschlagbar. Vier Köpfe, ein Hörspiel, ein Taschentuch. Am Ende war es nur Staub.', effekt: { naehe: 45, ruhe: 10, zeit: 40 }, ende: 'gut' },
    alle: { text: 'Beim Abendessen trinkt {klein} aus dem Becher von {gross}, {gross} aus deinem, du aus dem von {partner}. Die Kette ist lückenlos.', effekt: { schlaf: -10, ruhe: -7, xp: { medizin: 2 } }, ende: 'schlecht' } } },
];
