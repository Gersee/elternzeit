// Was jedes Spiel anders macht.

// Elterntypen für den Start. skills: Startlevel (überschreibt den Zufall), verlust: Faktor auf eigene Bedürfnisse,
// quests / schau: Gewicht, mit dem Quests und Schauplätze ausgelost werden (1 = normal, 0 = nie, 3 = dreimal so oft)
export const typen = {
  ruhepol: { name: 'Der ruhige Typ', text: 'Puls 58, auch bei Brechdurchfall. Papierkram macht Angst.', skills: { nerven: 4, haltung: 4, deeskalation: 3, beruhigen: 3, entspanntheit: 3, buerokratie: 1, einbruch: 1 }, verlust: { ruhe: 0.75, paar: 1.15 } },
  paedagoge: { name: 'Pädagogisch wertvoll', text: 'Hat alle Bücher gelesen. Das Kind leider keins davon.', skills: { verhandeln: 4, erzaehlen: 4, basteln: 3, einschlafen: 2, ausreden: 1 }, verlust: { ich: 1.2 }, schau: { puppentheater: 2 } },
  planer: { name: 'Generalstab', text: 'Packlisten für die Packliste. Spontanität ab Donnerstag, 15 Uhr.', skills: { logistik: 4, buerokratie: 4, spuernase: 3, improvisation: 1 }, verlust: { ruhe: 1.15 }, quests: { elternchat: 2, hast_du_mal: 2 } },
  chaos: { name: 'Wird schon', text: 'Kein Plan, aber Klebeband. Bisher hat es immer gereicht.', skills: { improvisation: 4, glueck: 4, reparieren: 4, logistik: 1 }, verlust: { ruhe: 0.9 }, quests: { mottotag: 2, bobbycar: 2 } },
  charmeur: { name: 'Alle mögen dich', text: 'Bei Behörden, Nachbarn und im Café. Nur das Kind ist immun.', skills: { charme: 4, ausreden: 4, ablenken: 4, kochen: 1, wickeln: 1 }, verlust: { freunde: 1.3, ruhe: 0.95 }, quests: { andere_eltern: 2 } },
  vergangenheit: { name: 'Bewegte Vergangenheit', text: 'Du kannst Schlösser öffnen und redest nicht darüber. Lebenslauf: „Diverses“.', skills: { einbruch: 5, flecken: 4, nerven: 3, charme: 1, buerokratie: 1 }, verlust: { schlaf: 0.85 }, quests: { spielzeugdieb: 3 } },
};
// Zusätzlich frei verteilbar beim Start: so viele Punkte auf die sichtbaren Skills
export const startpunkte = 3;

// Eigenschaften des Kindes. Zwei davon werden pro Spiel ausgelost. Die zweite entdeckst du erst später.
// bedarf: Faktor auf seine Bedürfnisse | kind: Startlevel seiner Skills | lust: Faktor auf Geduld bei Verlockungen (klein = anstrengend)
// zappelig: macht Zähneputzen, Füttern, Anziehen schwerer (+) oder leichter (-) | nicht: schließt andere Eigenschaft aus
export const eigenschaften = {
  autoschlaefer: { name: 'Autoschläfer', text: 'Schläft nur bei 80 km/h und Baggerlied. Eine Runde mit dem Auto wirkt Wunder.', bedarf: { muede: 1.25 }, schau: { autofahrt: 3 }, quests: { oma_fahrt: 3 } },
  nudelpurist: { name: 'Nudelpurist', text: 'Nahrung ist hell, glatt und berührt nichts anderes.', bedarf: { hunger: 1.15 }, kind: { essen: 1 }, zappelig: 1, quests: { maekelig: 4, breistart: 2 }, nicht: 'allesesser' },
  allesesser: { name: 'Allesesser', text: 'Oliven, Fisch, Kreide. Vor allem Kreide.', bedarf: { hunger: 1.3 }, kind: { essen: 5 }, zappelig: -1, quests: { maekelig: 0 }, nicht: 'nudelpurist' },
  klette: { name: 'Klette', text: 'Du gehst nie wieder allein aufs Klo. Dafür läuft es selten weg.', bedarf: { naehe: 1.4 }, kind: { mut: 1 }, lust: 1.35, quests: { eingewoehnung: 1, abend_kerze: 3 }, nicht: 'draufgaenger' },
  draufgaenger: { name: 'Draufgänger', text: 'Hält Stufen für eine Empfehlung.', bedarf: { luft: 1.35, naehe: 0.8 }, kind: { mut: 5, geduld: 1 }, lust: 0.75, schau: { spielplatz: 2 }, quests: { platzwunde: 3 }, nicht: 'klette' },
  nachteule: { name: 'Nachteule', text: 'Wird um 20 Uhr richtig wach und hat dann Fragen.', bedarf: { muede: 0.75 }, quests: { abend_kerze: 3, abend_folge: 3, abend_grundsatz: 3 }, abendWach: 0.35, nicht: 'fruehstarter' },
  fruehstarter: { name: 'Frühstarter', text: 'Der Tag beginnt um 5:10 Uhr. Jeder Tag. Auch Sonntag.', beginn: -50, bedarf: { muede: 1.2 }, nicht: 'nachteule' },
  sirene: { name: 'Supermarktsirene', text: 'Überall ein Engel. Außer zwischen Regalen.', schau: { supermarkt: 4 }, lust: 0.9 },
  gruppenkind: { name: 'Gruppenkind', text: 'Je mehr Kinder, desto entspannter. Im Gegensatz zu dir.', kind: { mut: 3, albern: 4 }, lust: 1.2, quests: { krabbelgruppe: 4, andere_eltern: 3 }, bedarf: { luft: 1.2 } },
  philosoph: { name: 'Philosoph', text: 'Stellt mit zwei die Sinnfrage. Und mit drei die Gegenfrage.', kind: { geduld: 4 }, quests: { warum: 4, mond: 3, abend_grundsatz: 3, schnecke: 2 } },
  tornado: { name: 'Tornado', text: 'Räume haben ein Vorher und ein Nachher.', lust: 0.7, zappelig: 1, kind: { geduld: 1, selbst: 3, albern: 4 }, quests: { fernbedienung: 3, liegestreik: 2 }, bedarf: { luft: 1.2 } },
  wasserratte: { name: 'Wasserratte', text: 'Pfütze, Klo, Aquarium: Hauptsache nass.', schau: { strand: 3 }, quests: { pfuetze: 4 }, zappelig: -1, bedarf: { windel: 1.1 } },
  gemuetlich: { name: 'Gemütlich', text: 'Für die Strecke zum Auto braucht ihr 45 Minuten. Jeder Stock wird gewürdigt.', kind: { geduld: 4, selbst: 1 }, lust: 1.3, bedarf: { luft: 0.8, hunger: 0.9 }, quests: { steine: 4, bagger: 2 }, tempo: 0.8, nicht: 'tornado' },
};
export const kindernamen = ['Emma', 'Mila', 'Ida', 'Frieda', 'Juna', 'Lina', 'Noah', 'Matteo', 'Finn', 'Theo', 'Oskar', 'Jonte', 'Kim', 'Luca', 'Mika'];
