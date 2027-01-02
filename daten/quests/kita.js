// Kapitel 9 und 10: Kindergartenalter
export default [
  { id: 'mottotag', titel: 'Heute ist Mottotag', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 10, um: '06:45', spaet: '09:00', szenen: {
    start: { text: 'Kurz vor der Kita. „Heute muss ich als Seepferdchen gehen. Alle gehen als Seepferdchen. Hab ich vergessen.“ Im Haus: ein Müllsack, Klebeband, eine Warnweste.', optionen: [
      { text: 'Basteln, als ginge es um dein Leben', spiel: { art: 'merken', symbole: ['schere', 'tuch', 'stern', 'hose'] }, skill: 'basteln', dann: 'pferd', sonst: 'sack' },
      { text: '„Du gehst als sehr seltenes Seepferdchen, das wie ein Kind aussieht“', probe: ['ausreden', 5], dann: 'selten', sonst: 'sack' } ] },
    pferd: { text: 'Es hat Flossen! Es leuchtet im Dunkeln! In der Kita stellt sich heraus: Der Mottotag ist nächste Woche. Alle anderen sind neidisch.', effekt: { naehe: 30, ich: 16, xp: { basteln: 3 } }, ende: 'gut' },
    selten: { text: '{kind} hält ein Referat über Mimikry. Die Erzieherin fragt vorsichtig nach dem Beruf der Eltern.', effekt: { ruhe: 12, xp: { ausreden: 2 } }, ende: 'gut' },
    sack: { text: 'Müllsack mit Warnweste. „Bin ich ein Seepferdchen?“ „Du bist ein Seepferdchen bei der Autobahnmeisterei.“ Erstaunlicherweise zieht das.', effekt: { ruhe: -4, naehe: 10, xp: { basteln: 2 } }, ende: 'egal' } } },

  { id: 'kuscheltier', titel: 'Kein Hase, keine Nacht', satz: '„Wo ist Herr Möhrle?“ In der Kita. Die ist zu.', icon: 'hase', ausloeser: 'zeit', unmoeglich: true, szenen: {
    start: { text: 'Zähne geputzt, Schlafanzug an. Dann Stille. „Wo ist Herr Möhrle?“ Du siehst ihn vor dir: in der Kita, auf der Garderobenbank. Die Kita ist zu. Bis morgen früh.', effekt: { naehe: -40, merke: 'ohne_moehrle' }, optionen: [
      { text: '„Herr Möhrle macht heute Übernachtungsparty“', probe: ['ausreden', 6], dann: 'party', sonst: 'nein' },
      { text: 'Einen Ersatzhasen aus Socken nähen', probe: ['basteln', 6], dann: 'socke', sonst: 'nein' },
      { text: 'Du nimmst die dunkle Jacke vom Haken', dann: 'weg' } ] },
    party: { text: '„Mit Kuchen?“ „Mit Kuchen.“ „Und wann muss er ins Bett?“ „Um acht.“ {kind} nickt streng. „Gut.“ Das war knapper als jede Mondlandung.', effekt: { naehe: 60, xp: { ausreden: 5 } }, ende: 'gut' },
    socke: { text: 'Er hat drei Ohren und den Blick eines Mannes, der viel gesehen hat. „Das ist der Onkel von Herrn Möhrle“, entscheidet {kind}. Gerettet.', effekt: { naehe: 60, zeit: 30, xp: { basteln: 4 } }, ende: 'gut' },
    nein: { text: '„NEIN. DER RICHTIGE.“ Drei Häuser weiter geht ein Licht an. {partner} sieht dich an. Du weißt, was zu tun ist.', effekt: { ruhe: -12 }, optionen: [{ text: 'Die dunkle Jacke', dann: 'weg' }] },
    weg: { gehe: 'kita', hinweis: 'Zur Kita. Unauffällig.', effekt: { kind: 'partner' }, dann: 'tor' },
    tor: { text: 'In der Kita brennt kein Licht mehr. Hinter der Scheibe, auf der Bank: ein einzelnes Schlappohr. Er hat dich gesehen.', optionen: [
      { text: 'Die Leiterin anrufen. Es ist ihr Feierabend.', probe: ['charme', 6], dann: 'leiterin', sonst: 'mailbox' },
      { text: 'Das Schloss an der Seitentür', spiel: { art: 'zeitpunkt', schritte: ['Haarnadel', 'Erster Stift', 'Zweiter Stift', 'Klick'], schwer: 3 }, skill: 'einbruch', absurd: true, dann: 'drin', sonst: 'alarm' },
      { text: 'Durch die Katzenklappe des Kita-Kaninchens', probe: ['einbruch', 4], absurd: true, dann: 'drin', sonst: 'steckt' } ] },
    leiterin: { text: 'Frau Yıldız kommt im Bademantel. „Der Hase? Sagen Sie das doch gleich.“ Sie salutiert. Es ist nicht ihr erstes Mal.', effekt: { ruhe: 14, xp: { charme: 3 } }, optionen: [{ text: 'Heim, mit Hase', dann: 'heim' }] },
    mailbox: { text: '„Sie rufen außerhalb der Bringzeit an.“ Das Schlappohr scheint zu zucken.', optionen: [
      { text: 'Na gut. Das Schloss.', spiel: { art: 'zeitpunkt', schritte: ['Haarnadel', 'Erster Stift', 'Zweiter Stift', 'Klick'], schwer: 3 }, skill: 'einbruch', absurd: true, dann: 'drin', sonst: 'alarm' } ] },
    drin: { text: 'Du bist drin. Es riecht nach Knete und Mittagessen. Zwischen dir und dem Hasen: der Flur mit 40 Paar Gummistiefeln und einem Bewegungsmelder.', effekt: { xp: { einbruch: 4 } }, optionen: [
      { text: 'Schleichen wie aus dem Kinderzimmer', spiel: { art: 'schleichen', schwer: 1 }, skill: 'einschlafen', dann: 'beute', sonst: 'alarm' } ] },
    beute: { text: 'Herr Möhrle liegt in deinem Arm. Du legst einen Zettel hin: „War kurz da. Die Seitentür klemmt. Bitte ölen.“', effekt: { ich: 20, merke: 'meisterdieb', film: 'beute' }, optionen: [{ text: 'Heim, mit Hase', dann: 'heim' }] },
    heim: { gehe: 'kinderbett', hinweis: 'Herrn Möhrle nach Hause bringen', dann: 'happy' },
    happy: { text: '{kind} drückt den Hasen ans Gesicht und schläft in vier Sekunden ein. Du stehst im Türrahmen, mit Haarnadel und Herzklopfen. Jederzeit wieder.', effekt: { naehe: 100, muede: 60, ruhe: 20, paar: 12, kind: 'schlaeft' }, ende: 'gut' },
    steckt: { text: 'Dein Kopf ist drin. Der Rest überlegt noch. Das Kaninchen beschnuppert dich. Blaulicht an der Wand: hübsch, eigentlich.', optionen: [{ text: 'Winken', dann: 'knast' }] },
    alarm: { text: 'Ein Gummistiefel fällt. Dann noch einer. Dann alle vierzig. Dann der Alarm, in Form von „Alle meine Entchen“.', effekt: { xp: { einbruch: 3 } }, optionen: [{ text: 'Hände hoch', dann: 'knast' }] },
    knast: { banner: 'ERWISCHT', text: 'Polizeiwache, Zelle 1. Wachtmeisterin Brandt liest vor: „Einbruch in eine Kindertagesstätte. Tatmotiv … Hase?“ Sie nimmt die Brille ab.', effekt: { teleport: 'zelle', zeit: 30, ruhe: -10, film: 'knast' }, optionen: [
      { text: '„Haben Sie Kinder?“', probe: ['charme', 5], dann: 'verstanden', sonst: 'nochmal' },
      { text: 'Auf Formular 12b, „Kuscheltiernotstand“, bestehen', probe: ['buerokratie', 5], dann: 'formular', sonst: 'nochmal' },
      { text: 'Das Baggerlied singen, bis sie aufgeben', probe: ['nerven', 4], dann: 'bagger', sonst: 'nochmal' } ] },
    nochmal: { text: 'Sie glaubt dir nicht. In der Nachbarzelle nickt jemand: „Ich wegen einer Schmusedecke. Ein Jahr auf Bewährung.“ Neuer Versuch.', effekt: { zeit: 25, ruhe: -5 }, optionen: [
      { text: 'Fotos vom Hasen zeigen. Alle 340.', probe: ['charme', 3], dann: 'verstanden', sonst: 'morgen' },
      { text: 'Aufgeben und warten', dann: 'morgen' } ] },
    verstanden: { text: '„Drei“, sagt sie leise. „Bei uns ist es ein Pinguin.“ Sie greift zum Funkgerät: „Zentrale, wir haben einen Hasen-Notfall.“ Mit Blaulicht zur Kita!', effekt: { xp: { charme: 4 } }, optionen: [{ text: 'Mit Hase nach Hause', dann: 'heim', effekt: { teleport: 'haustuer' } }] },
    formular: { text: 'Formular 12b existiert. Niemand hat je danach gefragt. Der Archivar weint vor Freude. Du bist frei, mit Stempel, und der Hase auch.', effekt: { xp: { buerokratie: 4 } }, optionen: [{ text: 'Mit Hase nach Hause', dann: 'heim', effekt: { teleport: 'haustuer' } }] },
    bagger: { text: 'Nach Strophe 31 schließen sie auf. Nach Strophe 33 holen sie selbst den Hasen. Du singst noch, als das Auto abfährt.', effekt: { xp: { nerven: 4 } }, optionen: [{ text: 'Mit Hase nach Hause', dann: 'heim', effekt: { teleport: 'haustuer' } }] },
    morgen: { text: 'Irgendwann lassen sie dich laufen, ohne Hase. Daheim schläft {kind} quer über {partner}, mit deinem Pullover im Arm. Es ging auch so. Unfassbar.', effekt: { teleport: 'haustuer', zeit: 45, ruhe: -10, naehe: 60, muede: 60, paar: -5, kind: 'schlaeft' }, ende: 'schlecht' } } },

  { id: 'warum', titel: 'Die Warum-Kette', ausloeser: 'zeit', vorrat: true, ab: 9, bis: 11, um: '06:30', szenen: {
    start: { text: '„Warum ist der Himmel blau?“ Du hast das nachgelesen. Du bist bereit. „Wegen der Lichtstreuung.“ „Warum?“', optionen: [
      { text: 'Dranbleiben. Wissenschaft!', probe: ['nerven', 4], dann: 'zwei', sonst: 'darum' },
      { text: '„Was glaubst DU denn?“', probe: ['verhandeln', 4], dann: 'umkehr', sonst: 'zwei' } ] },
    zwei: { text: 'Neun Warums später seid ihr beim Urknall. „Und warum gab es den?“ {kind} kaut Toast. Du starrst in die Leere, aus der alles kam.', optionen: [
      { text: 'Etwas erfinden. Mit einem Biber.', probe: ['ausreden', 5], dann: 'biber', sonst: 'darum' },
      { text: '„Das weiß niemand. Vielleicht findest du es heraus.“', dann: 'offen' } ] },
    umkehr: { text: '„Weil jemand das Meer hochgeklappt hat.“ Du denkst kurz nach. Das ist besser als alles, was du hattest.', effekt: { naehe: 25, ruhe: 12, ich: 6 }, ende: 'gut' },
    biber: { text: 'Der Urbiber baute aus Langeweile das All. {kind} ist zufrieden. In 14 Jahren wird es das in einer Physikprüfung hinschreiben.', effekt: { ruhe: 12, naehe: 20 }, ende: 'gut' },
    offen: { text: '{kind} strahlt. „Dann mach ich das nach dem Frühstück.“', effekt: { naehe: 35, ruhe: 8, ich: 10 }, ende: 'gut' },
    darum: { text: '„Darum.“ Du hast es gesagt. Mit der Stimme deiner Eltern. Irgendwo lacht jemand herzlich in ein Telefon.', effekt: { ruhe: -6, ich: -4 }, ende: 'egal' } } },

  { id: 'elternabend', titel: 'Wer macht den Elternbeirat?', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 10, um: '12:00', ohneKind: true, szenen: {
    start: { text: 'Elternabend, vorgezogen auf mitten am Tag, „weil es da allen passt“. Es passt niemandem. Anwesenheit ist freiwillig verpflichtend.', optionen: [{ text: 'Hingehen', dann: 'weg' }, { text: '„Ich hab einen Zahnarzttermin“', probe: ['ausreden', 5], dann: 'frei', sonst: 'gewaehlt' }] },
    frei: { text: 'Du putzt dir aus schlechtem Gewissen besonders gründlich die Zähne.', effekt: { ruhe: 14, ich: 8 }, ende: 'gut' },
    weg: { gehe: 'kita', hinweis: 'Elternabend in der Kita', dann: 'stuhl' },
    stuhl: { text: 'Du sitzt auf einem Stuhl von 26 Zentimetern Höhe. Dann die Frage: „Wer stellt sich zur Wahl?“ Zwanzig Erwachsene entdecken ihre Schuhe. Bloß nicht bewegen.', optionen: [
      { text: 'Einfrieren', spiel: { art: 'schleichen', schwer: 1, text: 'Zentimeterweise vom Stuhl zur Tür. Nur bewegen, wenn niemand schaut!' }, skill: 'einschlafen', dann: 'unsichtbar', sonst: 'gewaehlt' },
      { text: 'Leopolds Mutter vorschlagen, mit Laudatio', probe: ['charme', 5], dann: 'leopold', sonst: 'gewaehlt' } ] },
    unsichtbar: { text: 'Du hast vier Minuten nicht geblinzelt. Jemand hat seinen Mantel über dich gehängt. Entkommen!', effekt: { ruhe: 12, ich: 8, zeit: 40 }, ende: 'gut' },
    leopold: { text: 'Sie ist zu Tränen gerührt und hat schon eine Präsentation dabei. 54 Folien. Alle gewinnen, bis auf die, die bleiben müssen.', effekt: { ruhe: 12, zeit: 45, xp: { charme: 1 } }, ende: 'gut' },
    gewaehlt: { text: 'Einstimmig gewählt. Du bist jetzt zuständig für Laternenfest, Läuse und den Konflikt um den Dinkelkuchen. Dein Bürokratie-Talent wächst unter Schmerzen.', effekt: { ruhe: -14, zeit: 40, xp: { buerokratie: 5 } }, ende: 'schlecht' } } },

  { id: 'schnecke', titel: 'Gerlinde', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 11, um: '16:00', szenen: {
    start: { text: '{kind} öffnet die Faust. Darin: eine Schnecke. „Das ist Gerlinde. Sie wohnt jetzt in meinem Bett. Sie braucht ein eigenes Zimmer.“', optionen: [
      { text: 'Mietvertrag aufsetzen, mit Kündigungsfrist', probe: ['buerokratie', 5], dann: 'vertrag', sonst: 'bett' },
      { text: '„Gerlinde vermisst ihre Familie am Teich“', probe: ['ausreden', 4], dann: 'teich', sonst: 'bett' } ] },
    vertrag: { text: 'Untermiete Balkonkasten, Kaltmiete ein Salatblatt. Gerlinde unterschreibt mit Schleimspur. Notariell nicht zu beanstanden.', effekt: { ruhe: 12, naehe: 25 }, ende: 'gut' },
    teich: { gehe: 'teich', hinweis: 'Gerlinde zu ihrer Familie bringen', dann: 'abschied' },
    abschied: { text: 'Ihr winkt. Gerlinde braucht für den Abschied elf Minuten und zwanzig Zentimeter. Ihr bleibt bis zum Schluss. Schön war das.', effekt: { naehe: 40, luft: 30, ruhe: 15, zeit: 15 }, ende: 'gut' },
    bett: { text: 'Gerlinde schläft heute bei {partner} auf dem Kopfkissen. {partner} weiß das noch nicht.', effekt: { paar: -8, naehe: 25 }, ende: 'egal' } } },
];
