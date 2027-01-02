// Quatsch: Ein Kind macht Blödsinn, du versuchst, ernst zu bleiben (Minispiel „Nicht lachen!“, js/chaosspiele.js). Lachst du, bleibt Unordnung liegen.
// Je höher „Albernheit“, desto früher kommt der nächste Quatsch: pause = Faktor auf abstand. herz = so viel füllt gemeinsames Lachen
export const regeln = {
  abStufe: 5, bis: 13, abstand: [210, 380], proTag: [1, 6], // proTag: einmal, ab diesem Level in Albernheit zweimal
  pause: (l) => 1.06 - l * 0.055, herz: (l) => 6 + l,
  unordnung: 20, minuten: 10, schwerAb: 5,                  // schwerAb: ab diesem Level in Albernheit ist Ernstbleiben schwerer
  ernst: { ruhe: 5, naehe: 6 }, lachen: { ruhe: 6, naehe: 14, luft: 14 },
};
// auftritt: was das Kind macht. rufe: was es während des Minispiels sagt. hut: Icon auf seinem Kopf
export const auftritte = [
  { hut: 'unterhose', text: '{kind} steht in der Tür. Auf dem Kopf: deine Unterhose. Die Augen gucken durch die Beinlöcher. „Ich bin Herr Unterhose! Hier wird jetzt REGIERT!“', rufe: ['„Ich bin Herr Unterhose!“', '„Verbeugt euch!“', '„Hier riecht es nach Gesetz!“', '„Herr Unterhose sagt: Eis!“'] },
  { hut: 'topf', text: '{kind} hat einen Topf auf dem Kopf und klopft mit dem Löffel dagegen. „Der Regen hat gesagt, ich bin König.“ Draußen scheint die Sonne.', rufe: ['„Klong!“', '„Der König hört nix!“', '„Klong klong!“', '„Ich bin eine Suppe!“'] },
  { hut: 'banane', text: '{kind} telefoniert mit einer Banane. „Ja. Ja. Nein. {w:Mama|Papa} ist hier. Ich frag mal.“ Pause. „Die Banane will wissen, ob du pupst.“', rufe: ['„Die Banane wartet!“', '„Sie legt gleich auf!“', '„Nein, {w:sie|er} lacht nicht!“', '„Pups ins Telefon!“'] },
  { hut: 'windel', text: '{kind} trägt eine frische Windel als Krone und überreicht dir einen Kochlöffel. „Du bist jetzt Ritter. Dein Name ist Popo.“', rufe: ['„Steh auf, Ritter Popo!“', '„Ritter Popo darf nicht lachen!“', '„Tätäää!“', '„Der Drache ist auch ein Popo!“'] },
  { hut: 'gurke', text: 'Du wolltest gerade etwas Strenges sagen. {kind} hat zwei Gurkenscheiben auf den Augen und antwortet mit tiefer Stimme: „Ich sehe alles.“', rufe: ['„Ich sehe alles.“', '„Ich sehe … Käse.“', '„Die Gurke weiß es.“', '„Gurke, was sagt sie?“'] },
  { hut: 'schuh', text: '{kind} hat deinen Schuh am Ohr und deinen anderen auf dem Kopf. „Psst. Der linke schläft schon.“ Es ist ein sehr ernstes Gespräch.', rufe: ['„Psst!“', '„Der linke schnarcht!“', '„Er träumt von Füßen!“', '„Weck ihn NICHT!“'] },
];
export const frage = { titel: ['Quatschalarm', 'Herr Unterhose', 'Nicht jetzt. Oder doch?', 'Du wolltest gerade schimpfen'], ernst: 'Ernst bleiben', ernstZusatz: 'Gar nicht so leicht', lachen: 'Einfach mitlachen', lachenZusatz: 'Tut euch gut, dem Wohnzimmer nicht' };
export const gut = ['Kein Muskel hat gezuckt. Na ja, einer. {kind} ist beeindruckt und räumt die Requisiten selbst weg. Später, im Bad, lachst du drei Minuten lang in ein Handtuch.', '„Aha“, sagst du, mit dem Gesicht einer Steuerprüfung. {kind} nickt ebenso ernst. Ihr seid jetzt Kollegen.'];
export const schlecht = ['Erst zuckt ein Mundwinkel, dann bist du verloren. Ihr liegt auf dem Teppich und bekommt keine Luft. Danach sieht es hier aus, als hätte ein Zoo gekündigt.', 'Du prustest. {kind} prustet. Ein Kissen fliegt, dann alle. Es ist das Beste, was heute passiert ist, und jemand muss es aufräumen.'];
