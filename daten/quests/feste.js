// Weihnachten und der dritte Geburtstag: eigene Tage (siehe festtage in daten/kapitel.js).
// Neid, Enttäuschung, Aufregung. Und dann doch sehr viel Freude.
export default [
  { id: 'plaetzchen', titel: 'Plätzchen backen, besinnlich', ausloeser: 'zeit', szenen: {
    start: { text: 'Heiligabend. {kind} ist seit 4:50 Uhr wach und fragt im Minutentakt, ob jetzt Abend ist. Zur Überbrückung backt ihr. „Ganz in Ruhe“, sagst du. Das Mehl hört mit.', optionen: [
      { text: 'An den Herd', dann: 'herd' } ] },
    herd: { gehe: 'herd', hinweis: 'Plätzchen backen am Herd', dann: 'teig' },
    teig: { text: '{kind} steht auf dem Hocker, das Nudelholz größer als der Arm. Die Ausstechformen: Stern, Herz und aus unklaren Gründen ein Bagger.', optionen: [
      { text: 'Rezept exakt einhalten', spiel: { art: 'merken', symbole: ['keks', 'stern', 'herz', 'topf'] }, skill: 'kochen', dann: 'duft', sonst: 'streusel' },
      { text: '{kind} einfach machen lassen', probe: ['kind:selbst', 3], dann: 'bagger', sonst: 'streusel' } ] },
    duft: { text: 'Die ganze Wohnung riecht nach Zimt. {kind} klebt mit der Nase an der Ofenscheibe: „Sie wachsen! Ich hab sie gemacht und sie WACHSEN!“', effekt: { ruhe: 14, naehe: 25, zeit: 40, xp: { kochen: 2 } }, ende: 'gut' },
    bagger: { text: 'Vierzehn Bagger, kein einziger Stern. „Das Christkind mag Bagger“, sagt {kind} mit Fachwissen. Du kennst keine Gegenbeweise.', effekt: { ruhe: 10, naehe: 30, zeit: 40, kxp: { selbst: 3 } }, ende: 'gut' },
    streusel: { text: 'Drei Dosen Streusel auf einem Plätzchen. Der Rest auf dem Boden, in den Haaren, in der Zukunft. {kind} hält das Ergebnis hoch wie einen Pokal. „Das ist für dich.“ Es knirscht. Es ist wunderbar.', effekt: { ruhe: -4, naehe: 30, zeit: 45, xp: { nerven: 2 } }, ende: 'gut' } } },

  { id: 'weihnachtsbaum', titel: 'Der Baum steht', ausloeser: 'zeit', ohneKind: true, szenen: {
    start: { text: 'Der Baum passt nicht durch die Tür, nicht in den Ständer und nicht ins Weltbild von {partner}. „Der ist schief.“ „Der ist lebendig.“ „Er war lebendig.“', optionen: [
      { text: 'Mit der Säge nachverhandeln', spiel: { art: 'zeitpunkt', schritte: ['Ansetzen', 'Sägen', 'Drehen', 'Nicht fluchen'], schwer: 1 }, skill: 'improvisation', dann: 'gerade', sonst: 'schief' },
      { text: '„Schief ist das neue Festlich“', probe: ['ausreden', 4], dann: 'trend', sonst: 'schief' },
      { text: '{partner} macht. Du reichst an und schweigst.', dann: 'team' } ] },
    gerade: { text: 'Kerzengerade! Dafür jetzt 1,10 Meter hoch. {kind} ist begeistert: „Der ist so groß wie ICH!“', effekt: { ich: 10, zeit: 30 }, ende: 'gut' },
    schief: { text: 'Ihr bindet ihn mit Schnürsenkeln an die Gardinenstange. {kind} hängt alle 40 Kugeln an denselben Ast. Es ist der schönste Baum, den ihr je hattet. Ihr sagt es gleichzeitig.', effekt: { paar: 14, naehe: 20, zeit: 35 }, ende: 'gut' },
    trend: { text: '„In Skandinavien machen das alle so.“ {partner} googelt. {partner} findet nichts. {partner} küsst dich trotzdem.', effekt: { paar: 18, zeit: 15 }, ende: 'gut' },
    team: { text: 'Zwanzig Minuten ohne ein einziges „Weiter links!“. Ihr seht euch an. Das ist also die große Liebe: Sie riecht nach Harz und hat Nadeln im Pulli.', effekt: { paar: 24, zeit: 30 }, ende: 'gut' } } },

  { id: 'heiligabend', titel: 'Bescherung', ausloeser: 'zeit', szenen: {
    start: { text: 'Tante Renate ist da, Leopold samt Eltern auch, „nur auf einen Punsch“. Hinter der Wohnzimmertür raschelt es. {kind} zittert am ganzen Körper vor Aufregung. Jetzt noch zwanzig Minuten durchhalten.', effekt: { naehe: 20 }, optionen: [
      { text: 'Die letzten Vorbereitungen', schauplatz: 'weihnachten', dann: 'glocke', sonst: 'glocke_spaet' } ] },
    glocke: { text: 'Das Glöckchen klingelt. Die Tür geht auf. {kind} steht im Lichterschein, sieht den Baum und sagt gar nichts. Der Mund steht offen. Für diesen Blick habt ihr das alles gemacht.', effekt: { ruhe: 16, paar: 10 }, optionen: [{ text: 'Geschenke!', dann: 'karton' }] },
    glocke_spaet: { text: 'Das Glöckchen klingelt, während du noch Tesafilm am Ellbogen hast. {kind} sieht den Baum. Sieht nur den Baum. Den Tesafilm wird es nie gegeben haben.', effekt: { ruhe: 8, paar: 8 }, optionen: [{ text: 'Geschenke!', dann: 'karton' }] },
    karton: { text: 'Die Holzküche. 240 Euro, drei Nächte Aufbau, ein Finger blau. {kind} packt sie aus, schiebt sie beiseite und klettert in den Karton. „Ein SCHIFF!“', optionen: [
      { text: 'Mit einsteigen', dann: 'schiff' },
      { text: 'Pädagogisch auf die Küche hinweisen', probe: ['verhandeln', 6], dann: 'kombuese', sonst: 'schiff' } ] },
    schiff: { text: 'Ihr passt zu dritt hinein, wenn {partner} die Beine draußen lässt. Es geht nach Grönland. Dort gibt es Nudeln.', effekt: { naehe: 40, ich: 14, ruhe: 10, paar: 8 }, optionen: [{ text: 'Land in Sicht: Leopold', dann: 'neid' }] },
    kombuese: { text: 'Das Schiff hat jetzt eine Kombüse. 240 Euro sind amortisiert. Du bist ein Genie und sagst es niemandem.', effekt: { ich: 20, naehe: 25 }, optionen: [{ text: 'Land in Sicht: Leopold', dann: 'neid' }] },
    neid: { text: 'Leopold hat ein Elektroauto bekommen. Mit Hupe. {kind} schaut auf das eigene Päckchen von Tante Renate: Socken. Die Unterlippe beginnt zu arbeiten. „Ich hab mir das gewünscht. ICH.“', effekt: { naehe: -20 }, optionen: [
      { text: 'In den Arm nehmen: „Das ist richtig blöd, oder?“', probe: ['beruhigen', 4], dann: 'gesehen', sonst: 'traenen' },
      { text: '„Können Socken fliegen? Wollen wir es testen?“', probe: ['improvisation', 4], dann: 'socken', sonst: 'traenen' },
      { text: 'Leopold charmant um eine Probefahrt bitten', probe: ['charme', 4], dann: 'probefahrt', sonst: 'traenen' } ] },
    gesehen: { text: '„Ja. Richtig blöd“, schluchzt {kind} in deinen Kragen. Dann ist es raus. Neid ist nur Traurigkeit mit Zeigefinger. Nach zwei Minuten: „Darf ich die Socken anziehen? Die haben ja Füchse!“', effekt: { naehe: 50, ruhe: 14, kxp: { geduld: 3 }, xp: { beruhigen: 2 } }, optionen: [{ text: 'Und dann …', dann: 'geschenk' }] },
    socken: { text: 'Sockenschlacht. Tante Renate wirft am weitesten. Leopold steigt aus dem Auto aus und fragt leise, ob er mitmachen darf.', effekt: { naehe: 40, freunde: 12, ich: 10 }, optionen: [{ text: 'Und dann …', dann: 'geschenk' }] },
    probefahrt: { text: 'Leopold überlegt. „Streng genommen hat es zwei Sitze.“ Zwei Kinder hupen durch euren Flur. Es ist unerträglich laut. Es ist Weihnachten.', effekt: { naehe: 35, freunde: 14, ruhe: -4, kxp: { mut: 2 } }, optionen: [{ text: 'Und dann …', dann: 'geschenk' }] },
    traenen: { text: 'Großes Weinen unterm Baum. Zu viel Zucker, zu viel Licht, zu viel Warten. Du trägst {kind} in den dunklen Flur, ihr sitzt zwischen den Jacken, und langsam wird das Herz am Hals wieder ruhig. „Hier ist auch schön“, flüstert es.', effekt: { naehe: 45, ruhe: 4, xp: { nerven: 2 } }, optionen: [{ text: 'Und dann …', dann: 'geschenk' }] },
    geschenk: { text: '„Ich hab auch was für euch.“ {kind} holt etwas unter dem Bett hervor. Zeitungspapier, eine ganze Rolle Klebeband. Darin: ein Stein. „Den hab ich den ganzen Sommer aufgehoben. Weil er so schön ist. Und ihr ja auch.“', effekt: { ruhe: 24, paar: 20, ich: 16, naehe: 40, merke: 'stein' }, optionen: [{ text: 'Kurz nichts sagen können', dann: 'ende' }] },
    ende: { text: 'Der Stein liegt ab heute auf dem Fensterbrett. Er kostet nichts und ist unbezahlbar. {partner} lehnt sich an dich. „Wir haben ein ziemlich gutes Kind gemacht.“ Von nebenan hupt es.', effekt: { film: 'weihnachten' }, ende: 'gut' } } },

  { id: 'heute_drei', titel: 'Ist jetzt Geburtstag?', ausloeser: 'zeit', szenen: {
    start: { text: '„Bin ich jetzt drei?“ {kind} steht im Schlafanzug vor dir und prüft die eigenen Hände. „Ich seh noch aus wie zwei.“ Drei Kerzen wollen angezündet werden, und du suchst seit gestern das Feuerzeug.', optionen: [
      { text: 'Küchenschubladen-Expedition', probe: ['logistik', 3], dann: 'kerzen', sonst: 'lampe' },
      { text: 'Kerzen improvisieren', probe: ['improvisation', 4], dann: 'lampe', sonst: 'lampe' } ] },
    kerzen: { text: 'Drei Flammen, drei Gesichter. {kind} holt Luft bis in die Zehen, pustet und trifft alles: Kerzen, Sahne, dich. „Ich hab mir was gewünscht! Dass ihr auch Geburtstag habt!“', effekt: { ruhe: 12, naehe: 35, paar: 8 }, ende: 'gut' },
    lampe: { text: 'Drei Taschenlampen im Marmorkuchen. {kind} pustet, {partner} knipst sie heimlich aus. „ICH HAB STROM GEPUSTET!“ Es wird das zentrale Ereignis des Lebensjahres bleiben.', effekt: { ruhe: 10, naehe: 40, paar: 14, xp: { improvisation: 2 } }, ende: 'gut' } } },

  { id: 'das_pferd', titel: 'Es sollte ein Pferd sein', ausloeser: 'zeit', szenen: {
    start: { text: 'Das große Paket. {kind} reißt es auf. Es ist das Laufrad, das rote, genau das, wochenlang geplant. Stille. Dann, sehr leise: „Ich hab mir ein echtes Pferd gewünscht.“', optionen: [
      { text: '„Es ist ein Pferd. Es ist nur sehr dünn.“', probe: ['ausreden', 4], dann: 'pferd', sonst: 'enttaeuscht' },
      { text: 'Einen Sattel aus dem Sofakissen bauen', probe: ['basteln', 4], dann: 'sattel', sonst: 'enttaeuscht' },
      { text: 'Die Enttäuschung aushalten und danebensitzen', dann: 'aushalten' } ] },
    pferd: { text: '{kind} umrundet es prüfend. Klopft auf den Sattel. „Es heißt Blitz.“ Pause. „Es ist schon müde.“ Blitz bekommt eine Möhre in die Speichen. Blitz schläft heute im Bett.', effekt: { naehe: 30, ich: 12, xp: { ausreden: 2 } }, ende: 'gut' },
    sattel: { text: 'Kissen, Gürtel, Wollmähne. Der Postbote salutiert. {kind} reitet dreimal um den Block und nie wieder in ein Leben ohne Pferd zurück.', effekt: { naehe: 30, luft: 40, zeit: 25, xp: { basteln: 2 } }, ende: 'gut' },
    aushalten: { text: 'Kein Ablenken, kein „Aber es ist doch so schön“. Ihr sitzt einfach da, zu dritt, und findet es gemeinsam schade. Nach fünf Minuten: „Darf ich es mal schieben?“ Nach zehn siehst du nur noch einen roten Blitz.', effekt: { naehe: 40, ruhe: 10, luft: 25, zeit: 15, kxp: { geduld: 3 } }, ende: 'gut' },
    enttaeuscht: { text: '„Das hat ja gar keine Augen.“ Tränen auf Geschenkpapier. Danach malt ihr zusammen zwei Augen auf den Lenker. Eins ist größer. Es sieht jetzt immer ein bisschen überrascht aus, genau wie {kind}, als es zum ersten Mal rollt.', effekt: { naehe: 20, ruhe: -4, zeit: 20, xp: { nerven: 2 } }, ende: 'gut' } } },

  { id: 'gast_will_auch', titel: 'Emil will auch', ausloeser: 'zeit', szenen: {
    start: { text: 'Emil ist zu Besuch und hat ein Problem: Alle Pakete heißen {kind}. Er hält das kleinste fest umklammert. „MEINS.“ {kind} hält das andere Ende. Das Papier knirscht.', optionen: [
      { text: 'Beide packen zusammen aus, jeder eine Seite', probe: ['verhandeln', 4], dann: 'zusammen', sonst: 'riss' },
      { text: 'Emil zum Geschenke-Assistenten ernennen', probe: ['improvisation', 4], dann: 'assistent', sonst: 'riss' },
      { text: '{kind} entscheiden lassen', probe: ['kind:geduld', 3], dann: 'grosszuegig', sonst: 'riss' } ] },
    zusammen: { text: 'Drei, zwei, ratsch! Es sind Straßenkreiden. „Zwei Hälften!“, ruft {kind}. Eine halbe Stunde später ist die Einfahrt ein Aquarium.', effekt: { zeit: 30, naehe: 25, luft: 30, freunde: 14, kxp: { geduld: 2 } }, ende: 'gut' },
    assistent: { text: 'Emil trägt jedes Paket feierlich herein, verbeugt sich und klatscht. Er ist besser als jeder Hotelpage. Er bekommt als Trinkgeld ein Stück Kuchen.', effekt: { naehe: 20, freunde: 16, ruhe: 8 }, ende: 'gut' },
    grosszuegig: { text: '{kind} schaut Emil an. Schaut das Paket an. Atmet schwer. „Du darfst es kurz behalten. Weil heute mein Geburtstag ist und nicht deiner.“ Du starrst dein dreijähriges Kind an. Wer hat das so gut hinbekommen? Ach.', effekt: { naehe: 25, ich: 20, ruhe: 12, kxp: { geduld: 3 } }, ende: 'gut' },
    riss: { text: 'Das Papier gibt nach, zwei Kinder sitzen auf dem Po, zwei Kinder heulen. Bei Kuchen vergleichen sie ihre blauen Flecken und lachen sich kaputt. Freundschaft, Phase eins.', effekt: { ruhe: -8, naehe: 10, freunde: 8, xp: { nerven: 2 } }, ende: 'egal' } } },

  { id: 'geburtstagsbett', titel: 'Der letzte Satz des Tages', ausloeser: 'zeit', szenen: {
    start: { text: 'Konfetti im Flur, Kuchen am Lichtschalter. {kind} liegt mit neuem Laufradhelm auf dem Teppich und weigert sich, dass der Tag vorbei ist. „Morgen auch Geburtstag?“', optionen: [
      { text: '„Morgen ist Danach-Tag. Da gibt es kalten Kuchen.“', dann: 'danach' },
      { text: 'Erzählen, wie es war, als {kind} geboren wurde', dann: 'geschichte' } ] },
    danach: { text: '{kind} nickt langsam. „Danach-Tag ist auch gut.“ Ihr beschließt, dass es im Jahr mindestens 364 Danach-Tage geben sollte.', effekt: { naehe: 30, ruhe: 12 }, ende: 'gut' },
    geschichte: { text: '„… und dann warst du da. Ganz klein und ganz laut.“ „Und dann?“ „Dann haben wir geweint.“ „Weil ich laut war?“ „Weil du da warst.“ {kind} denkt nach. „Noch mal die Geschichte.“', effekt: { naehe: 50, ruhe: 20, paar: 14 }, ende: 'gut' } } },
];
