// Skills, die nicht dir gehören, die du aber trainieren kannst.
// Kind: durch das, was du ihm anbietest. Partner: im Gespräch ("Zeigen", "Loben") und durch Quests.
export const kind = {
  essen: { name: 'Probieren', ab: 3, text: 'Von „Bäh“ zu „Darf ich noch?“. Mahlzeiten machen länger satt.' },
  geduld: { name: 'Geduld', ab: 5, text: 'Drei Minuten warten zu können ist ein Skill. Verlockungen wirken langsamer.' },
  selbst: { name: 'Selber machen', ab: 5, text: 'Dauert erst dreimal so lang und später halb so lang.' },
  mut: { name: 'Mut', ab: 5, text: 'Loslassen, rutschen, winken. Trösten hält länger an.' },
  albern: { name: 'Albernheit', ab: 5, text: 'Unterhosen sind Hüte. Langeweile kommt langsamer, Lachen füllt dein Herz. Nur das Wohnzimmer leidet.' },
};
export const partner = {
  wickeln: { name: 'Wickeln', text: 'Findet inzwischen auch die Windeln.' },
  kochen: { name: 'Kochen', text: 'Kennt die Regel: Das Grüne darf das Weiße nicht berühren.' },
  einschlafen: { name: 'Ins Bett bringen', text: 'Schläft dabei nicht mehr jedes Mal selbst ein.' },
  sehen: { name: 'Sieht, was zu tun ist', text: 'Der legendäre Skill. Erledigt Dinge ungefragt.' },
  aufmerksam: { name: 'Denkt an dich', text: 'Merkt sich, was dir guttut, und macht es manchmal einfach. Wächst mit jedem Paarmoment und führt zu neuen.' },
};

// Ab Kapitel 5 fragst du beim Kochen, was auf den Tisch kommt.
// satt: wie viel Hunger gestillt wird, kxp: Training für das Kind, probe wie bei Quests
export const speisekarte = [
  { name: 'Nudeln ohne alles', text: 'Klappt immer. Lehrt nichts.', satt: 70 },
  { name: 'Gemüse, sehr gut getarnt', text: 'Zucchini im Schokokuchen-Mantel.', probe: ['kochen', 4], satt: 95, sattSonst: 35, kxp: { essen: 1 },
    gut: 'Es hat Zucchini gegessen und weiß es nicht. Du wirst dieses Geheimnis zur Volljährigkeit lüften.', schlecht: '„Da ist was Grünes.“ Es war ein Molekül. Das Kind hat es gefunden.' },
  { name: 'Was Neues, offen auf dem Tisch', text: 'Ohne Druck, ohne Tricks. Langfristig stark.', probe: ['kind:essen', 3], satt: 90, sattSonst: 30, kxp: { essen: 3 },
    gut: '„Mmh. Schmeckt wie Baum.“ Es war Brokkoli. Es nimmt noch einen Baum.', schlecht: 'Einmal dran geleckt, zurückgelegt. Das zählt als Kontakt Nummer 4 von 15.' },
];

export const partnerTexte = {
  zeigen: ['Du zeigst {partner} deine Technik und sagst nicht ein einziges Mal „nein, so“. Das war der schwierige Teil.', '{partner} macht es anders als du. Es funktioniert trotzdem. Interessant.'],
  loben: ['„Das hast du toll gemacht.“ {partner} wächst drei Zentimeter.', 'Ihr klatscht euch ab. Auf euch zwei hat wirklich niemand gewettet.'],
  ungefragt: { windel: '{partner} hat gewickelt. Ungefragt! Du machst innerlich ein Foto.', hunger: '{partner} hat {kind} gefüttert. Einfach so.', naehe: '{partner} tröstet {kind}. Du darfst weiteratmen.', muede: '{partner} wiegt {kind}.', luft: '{partner} war kurz mit {kind} am offenen Fenster.' },
  zurueck: ['{partner} bringt {kind} zurück. Der Pulli ist auf links. Sonst alles prima.', '„War ganz lieb!“, sagt {partner} und fällt aufs Sofa.'],
};

// ---- Raumdeckung: Ab zwei Kindern sprecht ihr ab, wer welches nimmt. {partner} kümmert sich dann wirklich, hat aber nur begrenzt Kraft.
// kraft: 0 bis 100. Zahlen pro Stunde, wenn nichts anderes dabeisteht
export const raumdeckung = {
  kostet: 27, proLevel: 1.7, paar: 2, naehe: 4,       // kostet pro Kind Kraft, Partnerschaft und: Das Kind vermisst dich ein wenig
  erholt: 3.5, nachts: 62, loben: 8, geste: 12, pause: 30, pauseDauer: 45, // so viel Kraft kommt zurück. nachts = jede Nacht, dazu ein Fünftel der Partnerschaft
  takt: [25, 1.2],               // alle so viele Minuten eine Handreichung, pro Level etwas öfter
  fuellt: [56, 3.5],             // so voll wird ein Bedürfnis, dazu pro Level von {partner}
  abKraft: 15,                   // darunter geht nichts mehr
  bett: [0.28, 0.06], bettKraft: 10, // Chance je Handreichung, das Kind abends ins Bett zu bekommen, dazu pro Level "Ins Bett bringen"
  notruf: { chance: [0.3, 0.08], kraft: -15, paar: -6, sperre: 2 }, // tagsüber um Hilfe rufen, höchstens alle zwei Tage
};
export const raumdeckungTexte = {
  titel: 'Wer nimmt wen?', frage: '{partner} sieht dich an. Du siehst {partner} an. Es sind mehr Kinder als sonst und genauso viele Hände.',
  nimmt: ['Abgeklatscht. {partner} übernimmt %n. Du zählst nach: Es bleibt weniger übrig. Wie schön.', '„Ich %n, du den Rest.“ Der ganze Haushalt in sechs Wörtern.', 'Manndeckung. {partner} läuft %n schon hinterher.'],
  tausch: 'Tausch! Beide Kinder finden, das andere Elternteil sei sowieso besser gewesen.', frei: 'Alle wieder zu dir. {partner} setzt sich hin und steht nicht mehr auf.',
  muede: ['{partner} hebt die Hand wie beim Auswechseln. „Ich kann nicht mehr.“ Du bist dran.', 'Akku leer. {partner} schläft im Sitzen, mit offenen Augen. %n gehört wieder dir.'],
  geht: '{partner} muss zur Arbeit und sieht dabei fast glücklich aus. %n gehört wieder dir.',
  bett: ['{partner} kommt auf Zehenspitzen aus dem Kinderzimmer. %n schläft. Ihr macht eine Becker-Faust. Lautlos.', '%n schläft. {partner} fast auch. Zwei Türen, zwei Kinder, ein System.'],
  pause: 'Du schickst {partner} aufs Sofa. „Alle zu mir.“ Große Worte. Nach 45 Minuten steht {partner} auf und ist wieder ein Mensch.',
  notrufJa: '„Ich komme.“ Zwei Wörter. Du hast nie etwas Romantischeres gehört.', notrufNein: ['„Ich bin im Meeting. Halt durch!“ Mit Herzchen. Du hältst durch. Ohne Herzchen.', 'Mailbox. Du sprichst darauf. Eigentlich schreit nur jemand, dann legst du auf.'],
};
