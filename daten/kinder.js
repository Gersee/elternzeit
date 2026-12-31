// Andere Kinder. Sie tauchen auf den Schauplätzen auf und haben ihren eigenen Kopf.
//   tempo    Laufgeschwindigkeit (1 = normal)
//   lust     Sekunden, bis die nächste Verlockung zieht (klein = anstrengend)
//   folgt    Sekunden, die das Kind nach dem Einfangen bei dir bleibt
//   klebt    true = läuft dir von selbst nach
//   skill    womit du dieses Kind am besten überzeugst
export default {
  leopold: { name: 'Leopold', art: 'Weiß alles besser', tempo: 0.9, lust: 14, folgt: 12, skill: 'charme', haar: '#e8c069', oben: '#2f5d8a', spruch: ['„Streng genommen ist das keine Rutsche.“', '„Meine Mutter macht das anders.“'] },
  mia: { name: 'Mia', art: 'Ausreißerin', tempo: 1.35, lust: 5, folgt: 7, skill: 'verhandeln', haar: '#7a3b1d', oben: '#e5484d', spruch: ['„Fang mich!“', '„Ich war gar nicht weg!“'] },
  emil: { name: 'Emil', art: 'Klette', tempo: 0.9, lust: 20, folgt: 30, klebt: true, skill: 'beruhigen', haar: '#3a2a20', oben: '#6aa84f', spruch: ['„Bist du meine neue {w:Mama|Papa}?“', '„Ich halt mich an deiner Hose fest.“'] },
  frida: { name: 'Frida', art: 'Zuckerschock', tempo: 1.5, lust: 6, folgt: 6, skill: 'nerven', haar: '#d9793f', oben: '#ffc93c', spruch: ['„ICHHATTEVIERSTÜCKKUCHEN!“', '„Schneller! Schneller!“'] },
  anton: { name: 'Anton', art: 'Vorsichtig', tempo: 0.7, lust: 12, folgt: 16, skill: 'beruhigen', haar: '#c9a36a', oben: '#8e7cc3', spruch: ['„Ist das gefährlich?“', '„Da war eine Ameise.“'] },
  lotte: { name: 'Lotte', art: 'Hat Bedingungen', tempo: 0.95, lust: 9, folgt: 9, skill: 'verhandeln', haar: '#2b2230', oben: '#ff8fa3', spruch: ['„Nur wenn ich Erste bin.“', '„Meine Schuhe sind beleidigt.“'] },
  mats: { name: 'Mats', art: 'Zu wem gehört der?', tempo: 1.05, lust: 8, folgt: 12, skill: 'glueck', haar: '#f0dfa0', oben: '#4fb3bf', spruch: ['„Hallo. Ich bin Mats.“', '„Gibt es hier Kuchen?“'] },
};
