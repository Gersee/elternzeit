// Eingabe: Joystick (Finger irgendwo auf die Welt), Tippen zum Hinlaufen, Tastatur.
export const eingabe = { x: 0, y: 0, tippen: null, aktion: null };
const tasten = new Set();
const RICHTUNG = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
let stick = null;
function ausTasten() {
  if (stick) return;
  let x = 0, y = 0;
  for (const t of tasten) if (RICHTUNG[t]) { x += RICHTUNG[t][0]; y += RICHTUNG[t][1]; }
  const l = Math.hypot(x, y) || 1; eingabe.x = x / l; eingabe.y = y / l;
}
export function eingabeStart(flaeche, stickEl) {
  const knopf = stickEl.firstElementChild;
  addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (RICHTUNG[e.code]) { tasten.add(e.code); ausTasten(); e.preventDefault(); }
    if ((e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter') && !e.repeat && !(e.target instanceof HTMLButtonElement && e.code !== 'KeyE')) { eingabe.aktion?.(); e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { tasten.delete(e.code); ausTasten(); });
  addEventListener('blur', () => { tasten.clear(); loslassen(); });
  const loslassen = () => { stick = null; stickEl.hidden = true; eingabe.x = eingabe.y = 0; };
  flaeche.addEventListener('pointerdown', (e) => {
    if (stick) return;
    stick = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), weit: false };
    try { flaeche.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ }
  });
  flaeche.addEventListener('pointermove', (e) => {
    if (!stick || e.pointerId !== stick.id) return;
    let dx = e.clientX - stick.x, dy = e.clientY - stick.y; const l = Math.hypot(dx, dy);
    if (l > 10 && !stick.weit) { stick.weit = true; stickEl.hidden = false; stickEl.style.left = stick.x + 'px'; stickEl.style.top = stick.y + 'px'; }
    if (!stick.weit) return;
    const m = Math.min(l, 46) / (l || 1); knopf.style.transform = `translate(${dx * m}px, ${dy * m}px)`;
    const k = l < 8 ? 0 : Math.min(1, l / 34); eingabe.x = dx / (l || 1) * k; eingabe.y = dy / (l || 1) * k;
  });
  const ende = (e) => { if (!stick || e.pointerId !== stick.id) return; if (!stick.weit && performance.now() - stick.t < 400 && e.type === 'pointerup') { const r = flaeche.getBoundingClientRect(); eingabe.tippen = { x: e.clientX - r.left, y: e.clientY - r.top }; } loslassen(); };
  flaeche.addEventListener('pointerup', ende); flaeche.addEventListener('pointercancel', ende);
  flaeche.addEventListener('contextmenu', (e) => e.preventDefault());
}
export function eingabeStopp() { tasten.clear(); eingabe.x = eingabe.y = 0; }
