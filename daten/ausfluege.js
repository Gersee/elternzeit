// Ausflüge, die du selbst auslöst (am Familienauto vor dem Haus). Jeder braucht einen Skill auf einem Mindestlevel, vorher steht er nicht zur Wahl.
// sonder: nur an diesem besonderen Tag (daten/besonders.js) | sommer: true = nicht bei Schnee
// Gegen Langeweile unschlagbar. Gegen Stress nicht.
export default [
  { schauplatz: 'autofahrt', name: 'Eine Runde um den Block, bis es schläft', braucht: ['nerven', 1], ab: 2, kosten: 6, schlaf: true },
  { schauplatz: 'spielplatz', name: 'Großer Abenteuerspielplatz', braucht: ['nerven', 2], ab: 5, kosten: 0 },
  { schauplatz: 'puppentheater', name: 'Puppentheater', braucht: ['charme', 3], ab: 5, kosten: 12 },
  { schauplatz: 'zoo', name: 'Zoo, mit Autofahrt', braucht: ['logistik', 3], ab: 5, kosten: 32, anfahrt: 'autofahrt' },
  { schauplatz: 'strand', name: 'Baggersee („Strand“)', braucht: ['logistik', 5], ab: 6, kosten: 10, anfahrt: 'autofahrt', sommer: true },
  { schauplatz: 'freundeabend', name: 'Jonas und Kim überraschen', braucht: ['charme', 4], ab: 6, kosten: 8 },
  { schauplatz: 'schwimmbad', name: 'Schwimmbad', braucht: ['nerven', 1], ab: 10, kosten: 14, sonder: 'bad' },
];
