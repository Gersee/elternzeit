// Hinweis vor dem Start: Wo liegt der Spielstand, und wie bleibt er sicher?
// Welcher Eintrag passt, entscheidet js/geraet.js. Schritte erscheinen als nummerierte Liste.
// eigenerSpeicher: Die installierte App sieht den Spielstand aus dem Browser nicht und fängt leer an.
// "Menüpunkte heißen je nach Version anders" steht in der Fußzeile, deshalb hier nur der übliche Name.
export const texte = {
  titel: 'Damit eure Familie bleibt',
  speicher: 'Das Spiel speichert von allein, und zwar nur hier auf diesem Gerät. Kein Konto, keine Cloud.',
  app: 'Am besten legst du es wie eine App ab. Das dauert kürzer als Zähneputzen:',
  knopfText: 'Am besten legst du es wie eine App ab. Ein Tipp genügt:',
  ohneApp: 'So findest du immer zurück:',
  fuss: 'Menüpunkte können je nach Version etwas anders heißen. Diese Anleitung findest du später unter „Einstellungen“.',
  eigener: 'Die App hat einen eigenen Spielstand. Lege sie deshalb vor dem Spielen an.',
  eigenerAlt: 'Achtung: Die App fängt mit einer neuen Familie an. {kind} bleibt hier im Browser und zieht nicht mit um.',
  fertig: 'Geschafft! Elternzeit liegt jetzt bei deinen Apps. Starte ab jetzt am besten von dort.',
  istApp: 'Du spielst schon in der App. Alles richtig gemacht. Dein Spielstand bleibt, solange du die App nicht entfernst.',
};
const SAFARI = 'Safari kann den Spielstand löschen, wenn du etwa sieben Tage nicht hier warst. In der App passiert das nicht.';
const BROWSER = 'Der Spielstand verschwindet, wenn du Browserdaten löschst oder im privaten Fenster spielst.';
const IOS = ['Wähle „Zum Home-Bildschirm“. Eventuell nach unten scrollen.', '„Als Web-App öffnen“ eingeschaltet lassen, dann „Hinzufügen“.', 'Öffne Elternzeit über das neue Symbol.'];
const SYMBOL = 'Öffne Elternzeit über das neue Symbol.';
export const anleitungen = {
  'ios-safari': { name: 'iPhone oder iPad mit Safari', eigenerSpeicher: true, schritte: ['Tippe auf „Teilen“, das Quadrat mit Pfeil, eventuell hinter den drei Punkten.', ...IOS], warnung: SAFARI },
  'ios-andere': { name: 'iPhone oder iPad', eigenerSpeicher: true, schritte: ['Tippe auf „Teilen“, das Quadrat mit dem Pfeil nach oben. Es sitzt neben der Adresse oder im Menü.', ...IOS], warnung: BROWSER },
  'android-chrome': { name: 'Android mit Chrome', schritte: ['Tippe oben rechts auf die drei Punkte.', 'Wähle „Zum Startbildschirm hinzufügen“ oder „App installieren“ und bestätige.', SYMBOL], warnung: BROWSER },
  'android-samsung': { name: 'Android mit Samsung Internet', schritte: ['Tippe unten rechts auf die drei Striche.', 'Wähle „Seite hinzufügen zu“ und dann „Startbildschirm“.', SYMBOL], warnung: BROWSER },
  'android-firefox': { name: 'Android mit Firefox', schritte: ['Tippe auf die drei Punkte neben der Adresse.', 'Wähle „Installieren“ oder „Zum Startbildschirm hinzufügen“ und bestätige.', SYMBOL], warnung: BROWSER },
  'android-andere': { name: 'Android', schritte: ['Öffne das Menü deines Browsers, meist drei Punkte oder drei Striche.', 'Wähle „Zum Startbildschirm hinzufügen“ oder „Installieren“.', SYMBOL], warnung: BROWSER },
  'mobil-andere': { name: 'Handy oder Tablet', schritte: ['Öffne das Menü deines Browsers oder „Teilen“.', 'Wähle „Zum Startbildschirm“, „Zum Home-Bildschirm“ oder „Installieren“.', SYMBOL], warnung: BROWSER },
  eingebettet: { name: 'In einer anderen App geöffnet', ohneApp: true, schritte: ['Öffne das Menü dieser Ansicht, meist drei Punkte oder ein Kompass.', 'Wähle „Im Browser öffnen“.', 'Spiele dort weiter. Dann zeige ich dir, wie es mit der App geht.'], warnung: 'Gerade steckt das Spiel im Fenster einer anderen App. Dort geht der Spielstand leicht verloren.' },
  'desktop-chrome': { name: 'Computer mit Chrome', schritte: ['Klicke rechts in der Adresszeile auf das Installieren-Symbol, den Bildschirm mit Pfeil.', 'Nicht zu sehen? Drei Punkte oben rechts, dann „Streamen, speichern und teilen“ und „Installieren“.', 'Starte Elternzeit wie jedes andere Programm.'], warnung: BROWSER },
  'desktop-edge': { name: 'Computer mit Edge', schritte: ['Klicke oben rechts auf die drei Punkte.', 'Wähle „Apps“ und dann „Diese Website als App installieren“.', 'Starte Elternzeit wie jedes andere Programm.'], warnung: BROWSER },
  'desktop-safari': { name: 'Mac mit Safari', eigenerSpeicher: true, schritte: ['Klicke oben in der Menüleiste auf „Ablage“.', 'Wähle „Zum Dock hinzufügen“ und bestätige. Das gibt es ab macOS Sonoma.', 'Starte Elternzeit aus dem Dock.'], warnung: SAFARI },
  'desktop-firefox': { name: 'Computer mit Firefox', ohneApp: true, schritte: ['Setze ein Lesezeichen: Strg + D, am Mac Cmd + D.', 'Spiele immer im selben Browser weiter.'], warnung: BROWSER },
  'desktop-andere': { name: 'Computer', ohneApp: true, schritte: ['Bietet dein Browser im Menü „Installieren“ an, nimm das. Sonst reicht ein Lesezeichen: Strg + D, am Mac Cmd + D.', 'Spiele immer im selben Browser weiter.'], warnung: BROWSER },
};
