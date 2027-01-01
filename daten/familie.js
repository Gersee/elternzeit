// Skills, die nicht dir gehören, die du aber trainieren kannst.
// Kind: durch das, was du ihm anbietest. Partner: im Gespräch ("Zeigen", "Loben") und durch Quests.
export const kind = {
  essen: { name: 'Probieren', ab: 3, text: 'Von „Bäh“ zu „Darf ich noch?“. Mahlzeiten machen länger satt.' },
  geduld: { name: 'Geduld', ab: 5, text: 'Drei Minuten warten zu können ist ein Skill. Verlockungen wirken langsamer.' },
  selbst: { name: 'Selber machen', ab: 5, text: 'Dauert erst dreimal so lang und später halb so lang.' },
  mut: { name: 'Mut', ab: 5, text: 'Loslassen, rutschen, winken. Trösten hält länger an.' },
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
