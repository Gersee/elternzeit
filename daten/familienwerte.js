// Familienwerte: das Herzstück ab dem zweiten Kind. Harmonie, Unfug und Raumdeckung (Namen in daten/geschwister.js, bande) gehören nicht
// einer Person, sondern allen zusammen. Du förderst sie durch das, was du tust. Jeder Wert schaltet Rituale frei, und jedes Ritual hat einen Preis.
export const werte = {
  harmonie: { icon: 'herz', kurz: 'Harmonie', fuer: ['Am Spielteppich etwas machen, das nur zusammen geht', 'Streit schlichten, oder mutig: selbst klären lassen', 'Dem großen Kind eine Aufgabe geben', 'Ein weinendes Kind trösten, bevor es ansteckt'] },
  unfug: { icon: 'monster', kurz: 'Unfug', fuer: ['Sie allein spielen lassen und nicht nachsehen', 'Am Spielteppich selbst Quatsch anzetteln', 'Ausgeheckte Streiche überleben, am besten mitmachen'] },
  team: { icon: 'paar', kurz: 'Raumdeckung', fuer: ['{partner} ansprechen und die Kinder aufteilen', 'Doppelte Bettzeit schaffen', '{partner} zwischendurch eine echte Pause geben'] },
};
// ab = Level des Werts. wert = Stärke, preisWert = Stärke des Nachteils. Was sie tun, steht in js/familienwerte.js und wo es wirkt
export const rituale = [
  { id: 'kette', von: 'harmonie', ab: 3, name: 'Gutenachtkuss-Kette', text: 'Jeder küsst jeden, in fester Reihenfolge.', plus: 'Nachts und bei Wutanfällen bleiben dir 5 Minuten mehr, bis es ansteckt', preis: 'Jedes Zubettbringen dauert 3 Minuten länger', wert: 5, preisWert: 3 },
  { id: 'bett', von: 'harmonie', ab: 6, name: 'Ein Bett für alle', text: 'Sie schlafen Rücken an Rücken. Das zweite Bett ist jetzt ein Regal.', plus: 'Nachts wacht nur noch halb so oft jemand auf', preis: 'Kichergefahr beim gemeinsamen Zubettgehen plus 15 %', wert: 0.5, preisWert: 0.15 },
  { id: 'wir', von: 'harmonie', ab: 9, name: 'Wir gegen den Rest der Welt', text: 'Sie helfen sich. Gegen alles. Auch gegen dich.', plus: 'Große helfen den Kleinen viel öfter', preis: 'Und hecken gemeinsam mehr aus', wert: 0.2, preisWert: 0.1 },
  { id: 'lachen', von: 'unfug', ab: 3, name: 'Erst lachen, dann schimpfen', text: 'Eine Regel, die ihr euch nie gegeben habt.', plus: 'Ein gut überstandener Streich gibt doppelt so viel Herz', preis: 'Das spricht sich herum: öfter Blödsinn nebenher', wert: 8, preisWert: 0.06 },
  { id: 'bude', von: 'unfug', ab: 6, name: 'Die Bude', text: 'Zwei Decken, ein Karton, Dauerausstellung im Wohnzimmer.', plus: 'Sie spielen 8 Minuten länger allein', preis: 'Blödsinn nebenher macht dir Aufgaben jetzt doppelt so schwer', wert: 8, preisWert: 1 },
  { id: 'meister', von: 'unfug', ab: 9, name: 'Meisterstücke', text: 'Ihre Streiche haben jetzt Skizzen.', plus: 'Gut überstandene Streiche geben allen viel Nähe', preis: 'Und hinterlassen anderthalbmal so viel Unordnung', wert: 15, preisWert: 1.5 },
  { id: 'blick', von: 'team', ab: 3, name: 'Der Blick', text: 'Ihr braucht keine Sätze mehr. Nur Augenbrauen.', plus: '{partner} packt spürbar schneller an', preis: 'Ohne Sätze leidet die Partnerschaft beim Aufteilen etwas mehr', wert: 5, preisWert: 1 },
  { id: 'arm', von: 'team', ab: 5, name: 'Einer unter jedem Arm', text: '{partner} nimmt jetzt zwei Kinder gleichzeitig.', plus: '{partner} kann zwei Kinder auf einmal nehmen', preis: 'Das kostet doppelt so viel Kraft', wert: 2, preisWert: 2 },
  { id: 'rat', von: 'team', ab: 8, name: 'Lagebesprechung um zehn', text: 'Mit Keksen, unter einer Decke, im Flüsterton.', plus: '{partner} startet mit viel mehr Kraft in den Tag', preis: 'Ihr schlaft jede Nacht etwas weniger', wert: 15, preisWert: 4 },
];
// Das Familienmotto: ein Wert steht im Mittelpunkt. Einmal am Tag wechselbar, im Familienrat
export const motto = { doppelt: 2, titel: 'Familienrat', text: 'Alle am Tisch. Tagesordnung: Was ist uns gerade am wichtigsten? {klein} stimmt für Nudeln.', zusatz: 'Ein Motto für die Familie wählen. Einmal am Tag',
  leer: 'Noch kein Motto. Beim Familienrat am Spielteppich legt ihr eines fest.', danach: 'Das Motto hängt am Kühlschrank. Schief. Darunter klebt Marmelade, das gilt als Unterschrift.',
  wahl: {
    harmonie: { name: '„Wir halten zusammen“', plus: 'Doppelte Punkte für Harmonie, weniger Streit', preis: 'Absprachen kosten Zeit: Sie spielen kürzer allein', streit: -0.1, dauer: 0.8 },
    unfug: { name: '„Lass sie mal machen“', plus: 'Doppelte Punkte für Unfug, sie spielen öfter und länger allein', preis: 'Es geht viel mehr schief, und zwar gemeinsam', chance: 0.08, dauer: 1.25, komplott: 0.1 },
    team: { name: '„Du links, ich rechts“', plus: 'Doppelte Punkte für Raumdeckung, die Kraft von {partner} reicht länger', preis: 'Die Kinder vermissen dich dabei stärker', kraft: 0.78, naehe: 2 },
  } };
// Alle drei Werte zusammen: das Familienband. Je stärker, desto leichter trägt sich der Alltag. Das muss man sich erarbeiten
export const band = { proRang: 0.04, raenge: [
  [3, 'Wohngemeinschaft', 'Ihr wohnt zusammen. Mehr kann man noch nicht sagen.'], [7, 'Eingespielte Truppe', 'Jeder kennt seinen Platz. Der Platz klebt.'], [12, 'Das Rudel', 'Ihr bewegt euch als Gruppe. Andere machen Platz.'],
  [18, 'Die Festung', 'Was draußen ist, bleibt draußen. Was drinnen ist, ist sehr laut.'], [25, 'Familiendynastie', 'Man wird Lieder über euch singen. Ihr singt sie selbst, im Auto, falsch.'] ] };
// Der Auftritt nach der Geburt des zweiten Kindes
export const einstieg = { titel: 'Ihr seid jetzt eine Bande', gross: 'Neu: Familienwerte', satz: 'Ab zwei Kindern zählt nicht nur, wie es jedem geht, sondern wie ihr zusammenhaltet.', klein: 'Harmonie, Unfug und Raumdeckung gehören euch allen. Sie machen den Alltag leichter, und jeder Wert hat seinen Preis. Das Familienschild unter den Kindern zeigt sie dir jederzeit.', knopf: 'Zum ersten Familienrat' };
