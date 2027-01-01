// Kapitel 10 bis 13: Tesafilm, Geburtstag und Einschulung
export default [
  { id: 'geburtstagskuchen', titel: 'Der Kuchen, den alle dürfen', ausloeser: 'zeit', szenen: {
    start: { text: 'Heute feiert {kind}. Neun Gäste. Ohne Nüsse, ohne Ei, ohne Gluten, ohne Milch, ohne Rot. Und bitte in Form eines Tyrannosaurus.', optionen: [
      { text: 'An den Herd!', dann: 'herd' } ] },
    herd: { gehe: 'herd', hinweis: 'Den unmöglichen Kuchen backen', dann: 'backen' },
    backen: { text: 'Übrig bleiben: Wasser, Reiswaffeln, Hoffnung.', optionen: [
      { text: 'Backen nach Gedächtnis', spiel: { art: 'merken', symbole: ['topf', 'banane', 'stern', 'moehre'], schwer: 1 }, skill: 'kochen', dann: 'rex', sonst: 'fladen' },
      { text: 'Einen gekauften Kuchen so verformen, dass er selbst gemacht aussieht', probe: ['ausreden', 5], dann: 'gekauft', sonst: 'preisschild' } ] },
    rex: { text: 'Er steht! Er hat Zähne aus Reiswaffeln! {kind} flüstert: „Der ist zu schön zum Essen.“ Perfekt. Er schmeckt nämlich nach Sofa.', effekt: { ich: 20, naehe: 30, zeit: 40, xp: { kochen: 3 } }, ende: 'gut' },
    fladen: { text: '„Ist das ein Dino?“ „Nach dem Meteoriten.“ {kind} ist begeistert von so viel Realismus.', effekt: { naehe: 20, zeit: 40, xp: { kochen: 2 } }, ende: 'egal' },
    gekauft: { text: 'Mit dem Daumen hineingedrückte Unvollkommenheit. Drei Eltern bitten später um das Rezept.', effekt: { geld: -15, ruhe: 14, xp: { ausreden: 2 } }, ende: 'gut' },
    preisschild: { text: 'Das Preisschild klebt noch dran. 7,99. Leopolds Mutter hat es gesehen. Sie sagt nichts. Sie atmet nur anders.', effekt: { geld: -15, ruhe: -8 }, ende: 'schlecht' } } },

  { id: 'kindergeburtstag', titel: 'Neun Kinder, ein Wohnzimmer', ausloeser: 'zeit', szenen: {
    start: { text: 'Sie sind da. Neun Kinder, eine Stunde vor der Zeit. Die Eltern sind im Rückwärtsgang verschwunden. Ein Kind sitzt schon auf dem Kühlschrank.', effekt: { naehe: 40 }, optionen: [
      { text: 'Topfschlagen mit Regelwerk und Schiedsgericht', spiel: { art: 'takt' }, skill: 'nerven', dann: 'topf', sonst: 'chaos' },
      { text: 'Stopptanz, bei dem gewinnt, wer am längsten schläft', probe: ['verhandeln', 6], dann: 'schlafspiel', sonst: 'chaos' },
      { text: 'Schnitzeljagd im Park. Alle bleiben zusammen. Haha.', schauplatz: 'schnitzeljagd', dann: 'gefunden', sonst: 'chaos' } ] },
    topf: { text: 'Struktur. Rhythmus. Zucker. Niemand weint gleichzeitig. Für einen Moment bist du der beste Zirkus der Stadt.', effekt: { ich: 14, zeit: 60, xp: { nerven: 3 } }, optionen: [{ text: 'Und jetzt die Mitgebseltüten', dann: 'tueten' }] },
    schlafspiel: { text: 'Eine Dreiviertelstunde absolute Stille. Neun Kinder reglos auf dem Teppich. {partner} kommt herein und sieht dich an wie am ersten Tag.', effekt: { ruhe: 22, paar: 18, zeit: 45 }, optionen: [{ text: 'Mitgebseltüten verteilen', dann: 'tueten' }] },
    gefunden: { text: 'Sieben Kinder los, sieben zurück. Nur ist eines davon Mats, und den hatte niemand eingeladen. Mats bekommt auch Schokotaler.', effekt: { luft: 50, ruhe: 6, ich: 10, xp: { logistik: 3 } }, optionen: [{ text: 'Mitgebseltüten verteilen', dann: 'tueten' }] },
    chaos: { text: 'Das Sofa ist ein Schiff. Das Schiff sinkt. Jemand hat den Gartenschlauch gefunden. Drinnen.', effekt: { ruhe: -16, zeit: 20, xp: { nerven: 3 } }, optionen: [{ text: 'Mitgebseltüten verteilen. Schnell.', dann: 'tueten' }] },
    tueten: { text: 'Dann sind alle abgeholt. Ihr sitzt auf dem Boden zwischen Konfetti. {kind}: „Das war der beste Tag von meinem ganzen Leben.“ Dir ist was ins Auge geflogen.', effekt: { ruhe: 12, naehe: 40, paar: 8 }, ende: 'gut' } } },

  { id: 'tesafilm', titel: 'Die Tesafilm-Phase', ausloeser: 'zeit', szenen: {
    start: { text: 'Es ist still. Zu still. Dann hörst du es: krrrrtsch. {kind} hat den Tesafilm entdeckt. Zwölf Rollen, Familienpackung. Du hast sie gekauft. Im Angebot.', effekt: { film: 'tesafilm' }, optionen: [
      { text: 'Ins Wohnzimmer. Ganz langsam.', dann: 'tatort' } ] },
    tatort: { text: 'Der Fernseher klebt. Das Regal klebt. {partner} ist auf dem Sofa eingeschlafen und klebt ebenfalls. „Ich hab alles repariert!“, sagt {kind}. Es war nichts kaputt.', optionen: [
      { text: 'Alles abziehen. Streifen für Streifen.', spiel: { art: 'tesafilm' }, skill: 'basteln', dann: 'frei', sonst: 'reste' },
      { text: '„Tausche Tesafilm gegen Kreppband. Das ist für Profis.“', probe: ['verhandeln', 6], dann: 'krepp', sonst: 'mehr' },
      { text: 'Ein Schild aufstellen: „Installation, Mischtechnik, unverkäuflich“', probe: ['ausreden', 6], dann: 'kunst', sonst: 'mehr' } ] },
    mehr: { text: '{kind} hört aufmerksam zu, nickt und klebt dir dabei einen Streifen quer über die Stirn. „Damit der Gedanke nicht rausfällt.“', effekt: { ruhe: -5, naehe: 8 }, optionen: [
      { text: 'Gut. Dann eben abziehen.', spiel: { art: 'tesafilm', schwer: 1 }, skill: 'basteln', dann: 'frei', sonst: 'reste' } ] },
    frei: { text: 'Alles ab, und die Tapete ist noch dran! {partner} wacht auf und fragt, ob was war. Am Kühlschrank lässt du einen Streifen kleben. Er hält ein Bild: du, mit Umhang aus Tesafilm.', effekt: { ruhe: 12, ich: 8, naehe: 30, paar: 6, zeit: 25, xp: { nerven: 2 } }, ende: 'gut' },
    reste: { text: 'Die Hälfte ist ab. Die andere Hälfte gehört jetzt zur Statik. {partner} hat eine Augenbraue weniger und trägt es mit Fassung. {kind}: „Ich kann dich wieder reparieren.“', effekt: { ruhe: -8, naehe: 20, zeit: 40, xp: { nerven: 2 } }, ende: 'egal' },
    krepp: { text: 'Kreppband. Löst sich rückstandsfrei, klingt wichtig, kostet 3,49. {kind} markiert damit eine Baustelle im Flur. Du zahlst Maut in Küssen.', effekt: { geld: -4, ruhe: 14, naehe: 30, zeit: 15 }, ende: 'gut' },
    kunst: { text: 'Oma ist ergriffen. Leopolds Mutter fragt nach der Galerie. Ihr wohnt jetzt in einer Ausstellung, und {kind} sitzt daneben und signiert. Mit Tesafilm.', effekt: { ruhe: 10, ich: 12, naehe: 20 }, ende: 'gut' } } },

  { id: 'schimpfwort', titel: 'Das Wort', ausloeser: 'zeit', vorrat: true, ab: 8, bis: 12, um: '17:30', szenen: {
    start: { text: 'Am Telefon: Oma. {kind} nimmt ab und sagt klar und deutlich das Wort, das du heute Morgen beim Legostein gesagt hast. Mit Betonung.', optionen: [
      { text: '„Es sagte: Scheibe! Wegen des Fensters!“', probe: ['ausreden', 5], dann: 'scheibe', sonst: 'oma' },
      { text: 'Der Reihe nach alle beschuldigen: Kita, Radio, Leopold', probe: ['charme', 5], dann: 'leopold', sonst: 'oma' },
      { text: 'Dazu stehen', dann: 'stehen' } ] },
    scheibe: { text: '„Ach so, die Scheibe“, sagt Oma. Pause. „Die war bei euch ja schon immer ein Thema.“ Sie weiß es. Sie ist gnädig.', effekt: { ruhe: 10 }, ende: 'gut' },
    leopold: { text: 'Oma: „Dieser Leopold. Ich habe es gleich gewusst.“ Du fühlst dich schlecht. Kurz.', effekt: { ruhe: 10, xp: { charme: 1 } }, ende: 'gut' },
    oma: { text: '„Das hat {w:deine Mutter|dein Vater} auch immer gesagt, wenn der Rasenmäher nicht ansprang“, erklärt Oma dem Kind. {kind} lernt drei neue Wörter.', effekt: { ruhe: -6, naehe: 15 }, ende: 'egal' },
    stehen: { text: 'Ihr einigt euch auf ein Ersatzwort: „Schnabeltasse!“ Es ist überraschend befriedigend. Schnabeltasse noch mal!', effekt: { ruhe: 14, naehe: 20, ich: 6 }, ende: 'gut' } } },

  { id: 'schultuete', titel: 'Die Schultüte', ausloeser: 'zeit', szenen: {
    start: { text: 'Einschulung. Heute. Die Schultüte sollte seit Wochen fertig sein. Im Schrank: ein Rohling, Größe 85, und ein Zettel in deiner Schrift: „NICHT vergessen!!“', optionen: [
      { text: 'Heißkleber vorheizen', spiel: { art: 'zeitpunkt', schritte: ['Falten', 'Kleben', 'Finger retten', 'Glitzer'], schwer: 1 }, skill: 'basteln', dann: 'pracht', sonst: 'schief' },
      { text: '{partner} wecken. Vier Hände, ein Kleber.', dann: 'zuzweit' } ] },
    pracht: { text: 'Rakete, Glitzer, Lichterkette. Die Flugsicherung ruft an und bittet um eine Kennung.', effekt: { ich: 18, zeit: 30, xp: { basteln: 3 }, merke: 'tuete_pracht' }, ende: 'gut' },
    schief: { text: 'Sie neigt sich wie ein berühmter Turm. „Die ist genau richtig“, sagt {kind}. „Die hast du gemacht.“ Du musst kurz in die Küche.', effekt: { naehe: 30, ruhe: 8, zeit: 30, xp: { basteln: 2 }, merke: 'tuete_schief' }, ende: 'gut' },
    zuzweit: { text: 'Kniend, flüsternd, voller Glitzer. Ihr seid ein gutes Team. Ihr hattet es fast vergessen.', effekt: { paar: 30, zeit: 30, merke: 'tuete_zuzweit' }, ende: 'gut' } } },

  { id: 'einschulung', titel: 'Der große Tag', ausloeser: 'zeit', szenen: {
    start: { text: 'Der Ranzen ist größer als das Kind. {kind} steht an der Tür und sagt den Satz, auf den du sechs Jahre gewartet hast: „Beeil dich mal, {w:Mama|Papa}.“', optionen: [{ text: 'Zur Schule', dann: 'weg' }] },
    weg: { gehe: 'schule', hinweis: 'Zur Grundschule', dann: 'aula' },
    aula: { text: 'Die zweite Klasse singt. 60 Handys filmen, keiner sieht hin. Dann wird {kind} aufgerufen, geht nach vorn und dreht sich um. Sucht dich.', optionen: [
      { text: 'Winken wie auf einem Kreuzfahrtschiff', dann: 'winken' },
      { text: 'Gefasst nicken', probe: ['nerven', 7], dann: 'nicken', sonst: 'winken' } ] },
    winken: { text: 'Du winkst mit beiden Armen und weinst mit beiden Augen. {partner} auch. Leopolds Mutter reicht euch ein Feuchttuch. Der Kreis schließt sich.', effekt: { ruhe: 25, paar: 20, ich: 10 }, ende: 'gut' },
    nicken: { text: 'Ein Nicken. Ein Nicken zurück. Zwei Profis, die zusammen sechs Jahre überstanden haben. Geweint wird später, hinter der Turnhalle.', effekt: { ruhe: 25, paar: 15, ich: 20 }, ende: 'gut' } } },

  { id: 'erster_abend', titel: 'Hausaufgabe', ausloeser: 'zeit', szenen: {
    start: { text: '{kind} hat Hausaufgaben: „Male deine Familie.“ Da seid ihr. {partner}, Herr Möhrle und du. Du bist die größte Figur und hast sehr viele Arme.', optionen: [
      { text: '„Warum habe ich acht Arme?“', dann: 'arme' } ] },
    arme: { text: '„Na, für alles“, sagt {kind}, als wäre das doch klar. Das Bild hängt ab heute am Kühlschrank. Für immer.', effekt: { ruhe: 30, ich: 30, naehe: 50 }, ende: 'gut' } } },
];
