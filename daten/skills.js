// Fähigkeiten. sichtbar: true = von Anfang an bekannt.
// Alle anderen werden erst im Spiel entdeckt, mit einem geheimen Startlevel zwischen start[0] und start[1].
export default {
  wickeln: { name: 'Wickeln', sichtbar: true, start: [1, 1], text: 'Weniger Handgriffe, größere Trefferzone. Ab Level 7 im Halbschlaf.' },
  kochen: { name: 'Kochen', sichtbar: true, start: [1, 1], text: 'Nudeln ohne alles sind auch ein Rezept.' },
  beruhigen: { name: 'Beruhigen', sichtbar: true, start: [1, 1], text: 'Wiegen, summen, atmen. Vor allem selbst atmen.' },
  einschlafen: { name: 'Rausschleichen', start: [1, 2], text: 'Die Kunst, einen Raum zu verlassen, ohne dass eine Diele davon erfährt.' },
  improvisation: { name: 'Improvisation', start: [1, 3], text: 'Aus drei Dingen in der Jackentasche eine Lösung bauen.' },
  verhandeln: { name: 'Verhandeln', start: [1, 2], text: 'Mit Gegnern, die nichts zu verlieren haben und keine Schuhe tragen.' },
  ausreden: { name: 'Kreative Wahrheit', start: [1, 3], text: 'Der Eiswagen klingelt nur, wenn das Eis alle ist.' },
  charme: { name: 'Charme', start: [1, 3], text: 'Hilft bei Behörden, Nachbarn und in Untersuchungshaft.' },
  buerokratie: { name: 'Machtbürokratie', start: [1, 2], text: 'Du liest Fußnoten. Die Fußnoten haben Angst.' },
  medizin: { name: 'Hausapotheke', start: [1, 2], text: 'Fieber messen am bewegten Objekt.' },
  basteln: { name: 'Basteln', start: [1, 3], text: 'Heißkleber ist eine Lebenseinstellung.' },
  logistik: { name: 'Logistik', start: [1, 2], text: 'Jedes Level macht dich ein wenig schneller zu Fuß.' },
  nerven: { name: 'Nerven aus Stahl', start: [1, 2], text: 'Geschrei kostet pro Level weniger Ruhe.' },
  glueck: { name: 'Glück', start: [1, 4], text: 'Einfach nichts tun und hoffen. Unterschätzt.' },
  einbruch: { name: 'Einbruch', start: [1, 2], text: 'Stand so nicht im Geburtsvorbereitungskurs.' },
};
