// Fragen für das Minispiel "formular". richtig = Nummer der richtigen Antwort, gezählt ab 0.
export default {
  elterngeld: [
    { frage: 'Kreuzen Sie an, was nicht unzutreffend ist: Sie haben ein Kind.', antworten: ['Ja', 'Nein', 'Zeitweise'], richtig: 0 },
    { frage: 'Feld 17: Tragen Sie die Feldnummer dieses Feldes ein.', antworten: ['7', '17', '71'], richtig: 1 },
    { frage: 'War das Kind vor der Geburt berufstätig?', antworten: ['Teilzeit', 'Ja', 'Nein'], richtig: 2 },
    { frage: 'Füllen Sie dieses Feld nicht aus.', antworten: ['Verstanden', '(leer lassen)', 'Unterschrift'], richtig: 1 },
    { frage: 'Anlage K ist nur beizufügen, wenn Anlage K fehlt. Anlage K fehlt nicht.', antworten: ['Nicht beifügen', 'Beifügen', 'Zweimal beifügen'], richtig: 0 },
    { frage: 'Geben Sie den Geburtsmonat des Kindes in Großbuchstaben an.', antworten: ['mai', 'Mai', 'MAI'], richtig: 2 },
    { frage: 'Haben Sie Frage 6 gelesen, bevor Sie Frage 7 beantwortet haben? Dies ist Frage 7.', antworten: ['Nein', 'Ja', 'Welche?'], richtig: 1 },
    { frage: 'Wie viele Monate hat ein Lebensmonat?', antworten: ['Einen', 'Zwölf', 'Kommt drauf an'], richtig: 0 },
    { frage: 'Bitte in dreifacher Ausfertigung: Wie viele Ausfertigungen?', antworten: ['1', '2', '3'], richtig: 2 },
  ],
};
