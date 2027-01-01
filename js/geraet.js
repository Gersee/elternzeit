// Gerät und Browser erkennen, nur für die passende Anleitung. Nichts davon wird gespeichert oder verschickt.
// Liefert einen Schlüssel aus daten/installieren.js. Im Zweifel den allgemeinen.
export function erkenne({ ua = '', finger = 0 } = {}) {
  const hat = (r) => r.test(ua);
  // iPads geben sich als Mac aus, haben aber einen Touchbildschirm
  const ios = hat(/iPhone|iPad|iPod/) || (hat(/Macintosh/) && finger > 1), android = hat(/Android/);
  if ((ios || android) && hat(/FBAN|FBAV|Instagram|Line\/|Snapchat|musical_ly|BytedanceWebview|LinkedInApp|Pinterest|; wv\)/)) return 'eingebettet';
  if (ios) {
    if (hat(/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|Ddg\/|Brave|GSA\//)) return 'ios-andere';
    return hat(/Safari\//) ? 'ios-safari' : 'eingebettet';
  }
  if (android) {
    if (hat(/SamsungBrowser/)) return 'android-samsung';
    if (hat(/Firefox\//)) return 'android-firefox';
    return hat(/Chrome\//) && !hat(/EdgA|OPR\/|DuckDuckGo|Ddg\/|YaBrowser|UCBrowser|Vivaldi|MiuiBrowser|HuaweiBrowser/) ? 'android-chrome' : 'android-andere';
  }
  if (hat(/Mobi|Tablet/)) return 'mobil-andere';
  if (hat(/Edg\//)) return 'desktop-edge';
  if (hat(/Firefox\//)) return 'desktop-firefox';
  if (hat(/OPR\/|Vivaldi|YaBrowser|DuckDuckGo|Ddg\//)) return 'desktop-andere';
  if (hat(/Chrome\//)) return 'desktop-chrome';
  return hat(/Macintosh/) && hat(/Version\/.*Safari\//) ? 'desktop-safari' : 'desktop-andere';
}
export const dieses = () => erkenne({ ua: navigator.userAgent, finger: navigator.maxTouchPoints || 0 });
export const alsApp = () => navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui'].some((m) => matchMedia(`(display-mode: ${m})`).matches);
