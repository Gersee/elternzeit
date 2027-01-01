// Arbeiten gehen: Mit 3, 4 und 5 Jahren wird gefragt. Danach liegt an diesem Tag eine Schicht an, im Büro oder zu Hause.
// Fordert vor allem den Skill "multitasking".
export const regeln = {
  ab: 9, bis: 11,               // Kapitelstufen, in denen gearbeitet wird
  beginnAb: 7.5 * 60,           // frühester Schichtbeginn
  schlussStart: 11.5 * 60,      // danach lohnt es sich nicht mehr: Fehltag
  dauer: { buero: 240, heim: 210 },
  lohn: { buero: 85, heim: 65 },
  anruf: 0.35,                  // Chance, dass die Kita nach einer Stunde anruft
  ereignisse: 2,                // so viele Situationen pro Schicht
  gewinn: { buero: { ich: 16, freunde: 16, ruhe: -6 }, heim: { ich: 11, freunde: 5, ruhe: -6 } },
};
export const wirkung = { icon: 'laptop', gut: { ruhe: 3, ich: 5, geld: 8 }, schlecht: { ruhe: -7, ich: -3 } };

// Die Entscheidung am Morgen. ende: buero | heim | nein
export const frage = {
  neu: { titel: 'Wieder arbeiten?', szenen: {
    start: { text: 'Im Postfach liegt eine Nachricht von früher: dein Beruf. Er fragt, ob du noch lebst. Man hätte da eine Stelle. Teilzeit, also Vollzeit in vier Stunden.', optionen: [
      { text: 'Ja, und zwar von zu Hause', probe: ['verhandeln', 5], dann: 'heim', sonst: 'buero' },
      { text: 'Ja, ich nehme, was kommt', probe: ['glueck', 5], dann: 'heim_glueck', sonst: 'buero_pech' },
      { text: 'Noch nicht. Ich bin hier unabkömmlich', dann: 'nein' } ] },
    heim: { text: 'Homeoffice! Arbeit und Familie unter einem Dach. Was soll da schon passieren? Dein Schreibtisch lacht. Es klingt ein bisschen hohl.', effekt: { ich: 8 }, ende: 'heim' },
    heim_glueck: { text: 'Das Büro wird umgebaut, alle arbeiten von zu Hause. Du hast einen Schreibtisch, einen Zugang und keine Tür, die schließt.', effekt: { ich: 8 }, ende: 'heim' },
    buero: { text: '„Uns ist Präsenz sehr wichtig“, sagt der Chef, aus seinem Ferienhaus. Also Büro. Immerhin: Da steht ein {trank}, den du WARM trinken kannst.', effekt: { ich: 6 }, ende: 'buero' },
    buero_pech: { text: 'Büro, dritter Stock, Großraum. Es ist laut, alle reden durcheinander, einer isst deinen Joghurt. Du fühlst dich sofort zu Hause.', effekt: { ich: 6 }, ende: 'buero' },
    nein: { text: 'Du bleibst. Leiter Logistik, Küche, Seelsorge und Facility Management. Unbezahlt, aber man liebt dich hier wirklich.', effekt: { naehe: 20, ruhe: 6 }, ende: 'nein' } } },
  weiter: { titel: 'Und die Arbeit?', szenen: {
    start: { text: 'Mitarbeitergespräch. Man ist sehr zufrieden mit dir, besonders damit, dass du um 14 Uhr gehst und trotzdem fertig bist. Wie soll es weitergehen?', optionen: [
      { text: 'Ab jetzt bitte Homeoffice', probe: ['verhandeln', 5], dann: 'heim', sonst: 'buero' },
      { text: 'Ab jetzt bitte Büro. BITTE.', dann: 'buero_ja' },
      { text: 'Eine Pause. Familie geht vor', dann: 'nein' } ] },
    heim: { text: 'Genehmigt. Du richtest dein Büro ein: ein Laptop, eine Lampe, ein Schild „Bitte nicht stören“, das {kind} sofort bunt anmalt.', effekt: { ruhe: 6 }, ende: 'heim' },
    buero: { text: '„Gern, sobald alle anderen auch da sind.“ Diesen Satz verstehst du nicht, aber er bedeutet Büro.', ende: 'buero' },
    buero_ja: { text: 'Eine halbe Stunde Bahnfahrt, in der niemand etwas von dir will. Andere nennen es Pendeln. Du nennst es Wellness.', effekt: { ich: 10 }, ende: 'buero' },
    nein: { text: 'Du übergibst deine Projekte. Dein Nachfolger fragt, wie du das alles geschafft hast. Du hast einen Lachanfall.', effekt: { naehe: 20, ruhe: 8 }, ende: 'nein' } } },
};

// Kind noch da, keine Kita: Wer passt auf?
export const betreuung = {
  text: 'Die Arbeit ruft. {kind} auch. Beide haben deinen Namen, und einer von beiden heißt dich „{w:Mama|Papa}“.',
  partner: { text: '{partner} bleibt heute zu Hause', zusatz: 'Kostet Partnerschaft', satz: '„Kein Problem“, sagt {partner}. Es ist die Sorte „kein Problem“, die man sich merkt.' },
  oma: { text: 'Oma anrufen', probe: ['charme', 4], ja: 'Oma steht in acht Minuten vor der Tür. Mit Kuchen. Sie hat im Auto gewartet.', nein: 'Oma hat Wassergymnastik, Chor und einen „Termin“. Sie hat mehr Leben als du. Also kommt {kind} mit.' },
  mit: { text: '{kind} ist heute mein Praktikant', zusatz: 'Mutig' },
};

// Die Kita ruft an. Immer nach genau einer Stunde.
export const anruf = {
  titel: 'Kita ruft an', gruende: [
    '„{kind} hat 37,6. Ab 37,5 ist es bei uns eine Seuche.“',
    '„Nichts Schlimmes. {kind} hat nur eine Erbse in der Nase. Zwei.“',
    '„{kind} hat Punkte. Sie könnten auch Filzstift sein. Holen Sie es trotzdem ab.“',
    '„Wir haben ab sofort Notbetreuung. Die Not sind wir.“',
    '„{kind} vermisst dich. Und vier andere Kinder jetzt auch. Es steckt an.“',
  ],
  los: { text: 'Alles fallen lassen und los', satz: 'Du sagst „Notfall“, und alle mit Kindern nicken. Die ohne fragen, ob man das nicht schieben kann.' },
  partner: { text: '{partner} bitten', probe: ['logistik', 5], ja: '{partner} ist schon unterwegs. Ohne Diskussion, mit Taschentüchern. Du verliebst dich kurz neu, um 10:04 Uhr, im Kopierraum.', nein: '„Ich bin in einer Besprechung.“ – „ICH BIN AUCH IN EINER BESPRECHUNG.“ Du gehst.' },
  bluff: { text: '„Könnten Sie noch mal messen?“', probe: ['charme', 6], ja: '„Oh. 37,2. Es hatte nur die Mütze auf.“ Du sinkst langsam in deinen Stuhl zurück.', nein: '37,9. Hättest du mal nichts gesagt.' },
};
export const fehltag = 'Die Arbeit hat geschrieben: „Alles gut, lass dir Zeit!“ Drei Ausrufezeichen wären freundlicher gewesen als eins.';
export const fertig = {
  buero: ['Vier Stunden unter Erwachsenen. Jemand hat „Mahlzeit“ gesagt und du hast nichts püriert.', 'Du warst allein auf der Toilette. Zweimal. Das war der eigentliche Lohn.', 'Im Aufzug hast du sanft hin und her geschaukelt. Ohne Kind. Alle haben mitgemacht.'],
  heim: ['Laptop zu. Arbeitsweg: vier Schritte. Einer davon auf einen Baustein.', 'Du hast gearbeitet, gewaschen und in der Besprechung unter dem Tisch eine Barbie operiert. Alle leben.', 'Die Präsentation war super. Folie 7 war ein Regenbogen. Der kam am besten an.'],
};

// wo: 'heim' | 'buero'    kind: true = nur, wenn das Kind dabei ist, false = nur, wenn nicht
// wege: [Antwort, Skill, Schwierigkeit 1-10, klappt, klappt nicht], drei pro Situation, zwei werden ausgelost
export default [
  { id: 'umhang', wo: 'heim', kind: true, text: 'Videokonferenz mit dem Chef. Hinter dir fliegt etwas durchs Bild. Es ist {kind}, im Superheldenumhang und ansonsten eher sommerlich unterwegs. Der Chef hört auf zu sprechen.', wege: [
    ['Mit dem Stuhl elegant davorrollen', 'multitasking', 4, 'Eine Bewegung wie aus einem Tanzfilm. Im Protokoll steht nur: „kurze Bildstörung“.', 'Du rollst nach links. {kind} fliegt nach rechts. Alle haben alles gesehen, vor allem das Selbstbewusstsein.'],
    ['{kind} offiziell als Verstärkung vorstellen', 'haltung', 4, '„Unsere Abteilung für Notfälle.“ {kind} salutiert und fliegt weiter. Die Stimmung: ausgezeichnet.', '{kind} übernimmt die Gesprächsleitung. Es gibt jetzt mehr Kekse und weniger Budget.'],
    ['Kamera aus, „schlechte Leitung“', 'ausreden', 4, 'Das Bild ist weg. Der Ton auch. Dein Ruf bleibt.', 'Kamera aus, Ton an. „{w:Mama|Papa}, warum sagst du, das Internet ist kaputt?“'] ] },
  { id: 'fertig_ruf', wo: 'heim', kind: true, text: 'Du präsentierst die Quartalszahlen. Aus dem Bad ruft es, glockenhell und sehr langgezogen: „FEEEERTIIIIG!“ Elf Kacheln schauen dich an.', wege: [
    ['„Passt gut, ich bin es auch.“ Übergabe an die Kollegin', 'improvisation', 4, 'Nahtlos. Man lobt deinen Sinn für Dramaturgie.', 'Die Kollegin hat nicht zugehört. {kind} ruft noch mal. Mit Details.'],
    ['Kopfhörer auf, weiterreden, hinlaufen', 'multitasking', 5, 'Du hast bei Umsatz Nord gewischt und bei Umsatz Süd gespült. Niemand hat etwas gemerkt.', 'Die Spülung kam genau nach „und das sind unsere Ziele für das nächste Jahr“.'],
    ['Hoffen, dass es keiner gehört hat', 'glueck', 5, 'Drei andere Eltern husten gleichzeitig, sehr laut. Man hält zusammen.', 'Der Chef: „Wer ist fertig?“'] ] },
  { id: 'taste', wo: 'heim', kind: true, text: '{kind} wollte „auch mal arbeiten“. Eine E-Mail mit dem Text „jjjjjjjjööö4“ ist an die gesamte Firma gegangen. Erste Antworten treffen ein.', wege: [
    ['„Bitte beachten Sie den neuen Code“ hinterherschicken', 'ausreden', 5, 'jjjjjjjjööö4 ist jetzt ein Projekt. Mit Budget. Du leitest es.', 'Die IT hat dein Konto gesperrt. Aus Sorge.'],
    ['Ehrlich: „Gruß vom Nachwuchs“', 'charme', 3, '48 Herzen, 12 Kinderfotos und eine Einladung zum Mittagessen.', 'Jemand antwortet allen: „Bitte nicht allen antworten.“ Es antworten alle.'],
    ['{kind} eine kaputte Tastatur geben', 'ablenken', 4, '{kind} schreibt jetzt Rechnungen. Du hast eine bekommen. Über sieben Gummibärchen.', '„Die geht ja gar nicht.“ Natürlich. Dreijährige merken alles.'] ] },
  { id: 'paket', wo: 'heim', text: 'Du wirst gerade nach deiner Meinung gefragt. Da klingelt es. Der Paketbote. Die Waschmaschine piept. Das Nudelwasser kocht. „Wie siehst du das?“', wege: [
    ['Alles. Gleichzeitig. Jetzt.', 'multitasking', 5, 'Unterschrieben, ausgeschaltet, abgegossen und der Strategie zugestimmt. Irgendwo wird eine Statue von dir gegossen.', 'Du hast dem Paketboten die Strategie erklärt und die Nudeln unterschrieben.'],
    ['Um fünf Minuten Bedenkzeit bitten', 'haltung', 3, '„Endlich denkt hier mal jemand nach“, sagt der Vorstand.', 'Die fünf Minuten sind um. Die Nudeln auch.'],
    ['In Gedanken eine Reihenfolge bilden', 'logistik', 4, 'Herd, Tür, Meinung. Die Waschmaschine piept, aber sie piept immer.', 'Tür, Herd, Waschmaschine. Meinung? Ach so. Ja. Nein. Welche Frage?'] ] },
  { id: 'hintergrund', wo: 'heim', text: 'Du hast den falschen virtuellen Hintergrund erwischt. Seit 20 Minuten sitzt du für alle sichtbar in einem Bällebad.', wege: [
    ['„Ich wollte für mehr Leichtigkeit werben.“', 'improvisation', 4, 'Nächste Woche sitzen alle im Bällebad. Der Umsatz steigt.', '„Bei den Zahlen?“ Stille im Bällebad.'],
    ['Beim Suchen der Einstellung einfach weiterreden', 'multitasking', 4, 'Bällebad aus, Bücherregal an. Du wirkst plötzlich sehr belesen.', 'Jetzt bist du ein Seehund. Du redest weiter. Der Seehund auch.'],
    ['Nichts tun. Würde ausstrahlen.', 'haltung', 5, 'Selten wirkte jemand zwischen 400 bunten Bällen so kompetent.', 'Ein Kollege wirft dir virtuell einen Ball zu.'] ] },
  { id: 'hocker', wo: 'heim', kind: true, text: 'Im Nebenraum ist es still. Du hast noch sieben Minuten Besprechung. Stille plus {kind} ist eine Gleichung, deren Ergebnis du kennst.', wege: [
    ['Mit Laptop auf dem Arm nachsehen gehen', 'multitasking', 4, '{kind} malt. Auf PAPIER. Die Besprechung sieht es live und applaudiert.', '{kind} malt. Die Besprechung sieht es live. Es ist die Wand. Es war eine schöne Wand.'],
    ['An den Geräuschen erkennen, was es ist', 'spuernase', 5, 'Leises Krümeln: Kekse. Vertretbar. Du bleibst sitzen.', 'Leises Krümeln: der Kaktus.'],
    ['Die Ergebnisse später reparieren', 'nerven', 4, 'Sieben Minuten Frieden. Es war Creme. Es war es wert.', 'Sieben Minuten können sehr lang sein, sagt der Teppich.'] ] },

  { id: 'fleck', wo: 'buero', text: 'Du stehst vorn, alle schauen auf deine Schulter. Dort wohnt seit heute früh ein Abdruck. Kindermund, Himbeere, sehr scharf gezeichnet.', wege: [
    ['Im Gehen mit Mineralwasser wegtupfen', 'flecken', 4, 'Weg. Eine Kollegin flüstert: „Lehr mich das.“', 'Jetzt ist er größer. Er sieht aus wie Norwegen.'],
    ['Als Abzeichen tragen', 'haltung', 3, '„Den habe ich mir verdient.“ Zwei zeigen dir ihren. Ihr habt jetzt einen Club.', 'Die Kundin reicht dir wortlos ein Feuchttuch. Sie hat selbst drei.'],
    ['Schal drüber. Im Juli.', 'improvisation', 4, 'Französisch, findet man. Mutig, findet man.', 'Es sind 31 Grad. Der Schal ist eine Stoffwindel.'] ] },
  { id: 'kaffee', wo: 'buero', text: 'Ein {trank}. Heiß. Niemand zieht an dir. Du sitzt davor und weißt nicht mehr, wie das geht.', wege: [
    ['Ihn einfach trinken', 'nerven', 2, 'Er ist zu heiß. ZU HEISS! Du weinst ein bisschen, vor Glück.', 'Aus Gewohnheit wartest du 40 Minuten. Jetzt schmeckt er wie zu Hause.'],
    ['Nebenbei 90 E-Mails beantworten', 'multitasking', 4, '90 E-Mails, ein warmer {trank}. Du bist eine Legende der Abteilung.', 'Eine Mail endet mit „Hab dich lieb, Zähne putzen nicht vergessen“. Sie ging an den Betriebsrat.'],
    ['Ihn dem Kollegen mit Zwillingen schenken', 'charme', 2, 'Er sagt nichts. Er legt nur die Hand aufs Herz. Ihr versteht euch.', 'Er ist im Stehen eingeschlafen. Du stellst ihn leise daneben.'] ] },
  { id: 'kinderlos', wo: 'buero', text: 'Der junge Kollege gähnt. „Boah, ich bin SO müde, ich war bis zehn im Kino.“ Alle mit Kindern hören auf zu tippen.', wege: [
    ['Milde lächeln', 'entspanntheit', 4, 'Du lächelst wie eine Schildkröte, die schon alles gesehen hat. Er bringt dir Schokolade und weiß nicht, warum.', 'Dein Augenlid hat von allein angefangen zu zucken. Er fragt, ob du Sport machst.'],
    ['Interessiert fragen, was „Kino“ ist', 'haltung', 3, 'Er erklärt es. Lange. Hinter ihm beißen drei Leute in ihre Ordner.', 'Er schenkt dir einen Gutschein. Gültig bis Freitag. Das ist fast grausam.'],
    ['Von gestern Nacht erzählen', 'erzaehlen', 4, 'Nach dem Teil mit dem Eimer kündigt er seine Dating-App.', 'Er hört zu und sagt: „Mein Hund macht das auch.“'] ] },
  { id: 'tupperdose', wo: 'buero', text: 'Kundentermin. Du greifst in die Tasche nach dem Vertrag und legst auf den Tisch: einen Schnuller, eine halbe Brezel und eine kleine Socke.', wege: [
    ['„Und damit zu unserem ersten Argument“', 'improvisation', 5, 'Socke: Flexibilität. Brezel: Substanz. Schnuller: Ruhe. Der Kunde unterschreibt auf einer Serviette.', 'Der Kunde möchte jetzt den zweiten Schnuller sehen.'],
    ['Die Tasche mit einer Hand durchsuchen, mit der anderen reden', 'multitasking', 4, 'Da ist er, der Vertrag! Er klebt leicht. Er klebt sehr leicht.', 'Du ziehst und ziehst. Es kommt ein Springseil.'],
    ['Die Socke suchend in die Runde halten', 'charme', 4, '„Hat jemand die andere gesehen?“ Gelächter. Abschluss.', 'Der Kunde hat sie. Er hat sie an. Nein, Moment. Das ist seine.'] ] },
  { id: 'stau', wo: 'buero', text: '13:40 Uhr. „Nur noch ganz kurz“, sagt der Chef und öffnet eine Präsentation mit 64 Folien. Die Kita schließt. Nicht jetzt, aber gefühlt jetzt.', wege: [
    ['Folie für Folie nicken und dabei packen', 'multitasking', 5, 'Bei Folie 9 hast du die Jacke an. Bei Folie 12 bist du weg. Auf deinem Stuhl sitzt ein Kaktus. Er nickt.', 'Reißverschluss. Mitten in der Pause. Alle drehen sich um.'],
    ['Aufstehen: „Mein nächster Termin ist 1,02 Meter groß“', 'haltung', 4, 'Applaus. Zwei weitere stehen auf. Es ist eine Bewegung.', '„Kann der nicht warten?“ Haha. Nein.'],
    ['Die 64 Folien auf drei herunterhandeln', 'verhandeln', 5, 'Anfang, Mitte, Danke. Die beste Präsentation des Jahres.', 'Ihr seid bei 58. Das Verhandeln hat elf Minuten gedauert.'] ] },
  { id: 'kind_buero', wo: 'buero', kind: true, text: '{kind} sitzt im Chefsessel, dreht sich und hat eine Büroklammer befördert. Der Chef steht daneben. Es ist sein Sessel.', wege: [
    ['{kind} vom Locher begeistern', 'ablenken', 3, 'Konfetti! Zwei Stunden lang! Es ist der produktivste Locher des Landes.', 'Gelocht wurden: 40 Blatt, ein Vertrag, eine Krawatte.'],
    ['Eine Führung durchs Haus mit Aufgaben', 'logistik', 4, '{kind} verteilt die Post. Alle bekommen welche. Meistens die von anderen. Die Stimmung ist historisch gut.', '{kind} hat den Aufzug entdeckt. Ihr seht euch ab und zu, wenn die Tür aufgeht.'],
    ['Den Chef fragen, ob er auch mal drehen will', 'charme', 5, 'Er will. Er wollte schon immer. Er dreht sich und lacht wie ein Kind.', 'Ihm ist jetzt schlecht.'] ] },
];
