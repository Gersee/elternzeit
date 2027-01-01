// Eltern können alles: Quests rund um die Elternkräfte (skills.js, kraft: true)
export default [
  { id: 'dreckskueche', titel: 'Das Menü des Hauses', ausloeser: 'zeit', vorrat: true, ab: 7, bis: 11, um: '15:00', szenen: {
    start: { text: '{kind} hat gekocht. Für dich. Ganz allein. In der Schüssel: Banane, Ketchup, kaltes Nudelwasser und etwas, das mal ein Radiergummi war. „Iss. Alles.“ Zwei große Augen schauen dich an. Mit so viel Stolz.', optionen: [
      { text: 'Essen. Alles.', probe: ['magen', 5], dann: 'nachschlag', sonst: 'tapfer' },
      { text: '„So schön, das muss ins Museum!“', probe: ['ausreden', 5], dann: 'museum', sonst: 'tapfer' },
      { text: 'Blitzschnell unter den Tisch löffeln', probe: ['reflexe', 5], dann: 'pflanze', sonst: 'ertappt' } ] },
    nachschlag: { text: 'Leer. Ausgeleckt. Du sagst „Oh, ein Hauch Radiergummi“ und meinst es als Lob. {kind} platzt fast vor Glück. Und holt Nachschlag. Du bist jetzt Stammgast.', effekt: { naehe: 70, ich: 6, xp: { magen: 3 }, merke: 'stammgast' }, ende: 'gut' },
    museum: { text: 'Die Schüssel steht jetzt auf dem Kühlschrank, mit Schild: „Nicht essen. Kunst.“ Nach vier Tagen bewegt sie sich. Moderne Kunst.', effekt: { naehe: 45, ruhe: 8 }, ende: 'gut' },
    pflanze: { text: 'Die Zimmerpflanze hat alles bekommen. {kind} jubelt über den leeren Teller. Die Pflanze ist seitdem 40 Zentimeter gewachsen. Niemand spricht darüber.', effekt: { naehe: 45, ruhe: 10, ich: 6 }, ende: 'gut' },
    tapfer: { text: 'Du kaust. Du kaust lange. Eine Träne läuft. „Weinst du, weil es so gut ist?“ Ja, mein Schatz. Genau deshalb.', effekt: { naehe: 55, ruhe: -6, xp: { magen: 2 } }, ende: 'egal' },
    ertappt: { text: '„Da ist was runtergefallen.“ {kind} hebt es auf, pustet und hält es dir hin. Liebevoll. Es gibt kein Entkommen vor so viel Fürsorge.', effekt: { naehe: 40, ruhe: -7, xp: { magen: 2 } }, ende: 'egal' } } },

  { id: 'eine_hand', titel: 'Alles mit links', ausloeser: 'zeit', vorrat: true, ab: 2, bis: 6, um: '13:00', szenen: {
    start: { text: '{kind} schläft. Auf deinem rechten Arm. Seit Tagen zum ersten Mal richtig. Da klingelt das Telefon, der Topf kocht über, und der Paketbote möchte eine Unterschrift. Du hast genau eine Hand. Und zwei Füße.', optionen: [
      { text: 'Alles gleichzeitig. Mit links.', spiel: { art: 'zeitpunkt', schritte: ['Herd: großer Zeh', 'Telefon: Kinn', 'Unterschrift: links'], schwer: 1 }, skill: 'einhand', dann: 'krake', sonst: 'zwei' },
      { text: 'Den Paketboten um Hilfe bitten', probe: ['charme', 4], dann: 'bote', sonst: 'zwei' },
      { text: 'Sich tot stellen, bis alles aufhört', probe: ['nerven', 4], dann: 'tot', sonst: 'zwei' } ] },
    krake: { text: 'Herd aus, Oma am Ohr, Paket quittiert. {kind} schnarcht. Der Paketbote verbeugt sich. Er wird heute Abend von dir erzählen und niemand wird ihm glauben.', effekt: { muede: 50, ich: 16, ruhe: 8, xp: { einhand: 2 } }, ende: 'gut' },
    bote: { text: 'Er rührt die Nudeln um, sagt deiner Mutter, du rufst zurück, und deckt euch beide zu. Fünf Sterne. Sechs.', effekt: { muede: 50, freunde: 14, ruhe: 12 }, ende: 'gut' },
    tot: { text: 'Alles hört auf. Das Telefon. Der Bote. Auch die Nudeln, auf ihre Art. {kind} schläft eine Stunde. Ihr esst Kohle mit Soße. Es war es wert.', effekt: { muede: 60, ruhe: 10, essen: -1, zeit: 60 }, ende: 'egal' },
    zwei: { text: 'Kling, zisch, rums. {kind} ist wach. Der Paketbote auch, falls er es vorher nicht war. Das Paket ist ein Buch: „Endlich durchschlafen“.', effekt: { muede: 10, ruhe: -9, zeit: 15, xp: { einhand: 1 } }, ende: 'schlecht' } } },

  { id: 'zu_still', titel: 'Es ist still', ausloeser: 'zeit', vorrat: true, ab: 6, bis: 11, um: '10:30', szenen: {
    start: { text: 'Du hörst nichts. Gar nichts. Andere Menschen würden sagen: schön. Dir stellen sich die Nackenhaare auf. Irgendwo in dieser Wohnung ist ein Kind SEHR beschäftigt.', optionen: [
      { text: 'Augen zu. Lauschen.', probe: ['radar', 4], dann: 'gehoert', sonst: 'zu_spaet' },
      { text: 'Losrennen', dann: 'zu_spaet' },
      { text: 'Die Stille genießen. Die Rechnung kommt später', probe: ['sekundenschlaf', 5], dann: 'schlaf', sonst: 'zu_spaet' } ] },
    gehoert: { text: 'Da. Ein leises Quietschen. Filzstift auf Raufaser, Farbe Grün, Wohnzimmer, linke Ecke. Du stehst dort, bevor der zweite Strich fertig ist. {kind} starrt dich an. „Wie MACHST du das?“', effekt: { ruhe: 12, ich: 12, naehe: 20, xp: { radar: 2 } }, ende: 'gut' },
    schlaf: { text: 'Zehn Minuten, im Stehen, am Türrahmen. Als du aufwachst, ist die Wand im Flur bunt und du bist ausgeruht. Ein fairer Tausch.', effekt: { schlaf: 16, ruhe: 4, zeit: 10, xp: { sekundenschlaf: 2 } }, ende: 'gut' },
    zu_spaet: { text: 'Die Wand. Der Hund der Nachbarn. Wieso ist der hier? Beide grün. {kind} strahlt: „Das ist ein WALD.“', optionen: [
      { text: 'Schrubben', spiel: { art: 'flecken' }, skill: 'flecken', dann: 'sauber', sonst: 'rahmen' },
      { text: 'Einen Bilderrahmen drumherum hängen', dann: 'rahmen' } ] },
    sauber: { text: 'Alles ab. Auch der Hund ist wieder beige. Er wirkt enttäuscht.', effekt: { ruhe: 6, naehe: 20, zeit: 20 }, ende: 'gut' },
    rahmen: { text: 'Gerahmt. Titel: „Wald, sehr schnell“. Der Besuch hält es für teuer. Ihr werdet es nie überstreichen.', effekt: { naehe: 45, ruhe: -3, ich: 4 }, ende: 'egal' } } },

  { id: 'auffuehrung', titel: 'Dritter Akt', ausloeser: 'zeit', vorrat: true, ab: 9, bis: 12, um: '16:00', szenen: {
    start: { text: '{kind} führt ein Theaterstück auf. Es heißt „Der Hase“. Es dauert schon gefühlte zwei Stunden. Der Hase ist noch nicht aufgetreten. Deine Augen werden schwer. „GUCKST DU?“', optionen: [
      { text: 'Mit offenen Augen schlafen', probe: ['sekundenschlaf', 5], dann: 'offen', sonst: 'geschnarcht' },
      { text: 'Aufspringen und mitspielen', probe: ['improvisation', 4], dann: 'baum', sonst: 'rauswurf' },
      { text: 'Durchhalten. Aus Liebe.', probe: ['nerven', 5], dann: 'treu', sonst: 'geschnarcht' } ] },
    offen: { text: 'Du nickst an den richtigen Stellen. Du lachst einmal. Du hast 25 Minuten geschlafen. {kind} findet, du bist das beste Publikum der Welt.', effekt: { schlaf: 18, naehe: 40, zeit: 25, xp: { sekundenschlaf: 2 } }, ende: 'gut' },
    baum: { text: 'Du bist jetzt ein Baum. Eine tragende Rolle: Du trägst den Hasen. Er kommt ENDLICH. Standing Ovations von drei Kuscheltieren.', effekt: { naehe: 60, ich: 10, zeit: 30 }, ende: 'gut' },
    treu: { text: 'Und dann, ganz am Ende, sagt der Hase nur einen Satz: „Ich hab dich lieb.“ Und schaut dich an. Vorhang. Du brauchst kurz ein Taschentuch.', effekt: { naehe: 80, ruhe: 12, ich: 10, zeit: 40 }, ende: 'gut' },
    geschnarcht: { text: 'Ein Schnarchen. War das der Hase? Nein. {kind} deckt dich mit dem Vorhang zu und spielt leise weiter. Nur für dich.', effekt: { schlaf: 12, naehe: 30, zeit: 30, xp: { sekundenschlaf: 1 } }, ende: 'egal' },
    rauswurf: { text: '„Du bist NICHT in dem Stück.“ Du sitzt wieder. Erste Reihe. Der Hase hat deinetwegen noch einen Akt bekommen.', effekt: { ruhe: -7, naehe: 20, zeit: 30 }, ende: 'schlecht' } } },

  { id: 'kettenreaktion', titel: 'Der Ellbogen', ausloeser: 'aktion:kochen', vorrat: true, ab: 5, bis: 12, um: '11:00', szenen: {
    start: { text: 'Die Zeit bleibt stehen. {kind}s Ellbogen hat das Glas berührt. Das Glas kippt gegen die Soße. Die Soße schaut Richtung Teppich. Der Teppich ist von Tante Renate.', optionen: [
      { text: 'HECHTSPRUNG', spiel: { art: 'zeitpunkt', schritte: ['Glas', 'Soße', 'Kind'], schwer: 1 }, skill: 'reflexe', dann: 'gefangen', sonst: 'platsch' },
      { text: 'Glas, Soße und Kind, alles mit einer Hand', probe: ['einhand', 6], dann: 'gefangen', sonst: 'platsch' },
      { text: 'Loslassen. Innerlich.', probe: ['haltung', 4], dann: 'zen', sonst: 'platsch' } ] },
    gefangen: { text: 'Glas: links. Soße: rechts. {kind}: zwischen den Knien. Ein einzelner Tropfen fällt. Du fängst ihn mit der Zunge. {kind} klatscht. „NOCH MAL!“', effekt: { ich: 20, naehe: 30, ruhe: 8, xp: { reflexe: 2 } }, ende: 'gut' },
    zen: { text: 'Es fällt. Es spritzt. Du atmest. „Kann passieren“, sagst du und meinst es. {kind} holt von allein einen Lappen. Moment. VON ALLEIN?', effekt: { ruhe: 14, naehe: 30, kxp: { selbst: 3 } }, ende: 'gut' },
    platsch: { text: 'Alles. Überall. Der Teppich sieht jetzt aus wie ein Sonnenuntergang. Renate wird sagen: „Der war früher schöner.“ Er war es nicht.', effekt: { ruhe: -8, zeit: 20, essen: -1, xp: { reflexe: 1, flecken: 1 } }, ende: 'schlecht' } } },
];
