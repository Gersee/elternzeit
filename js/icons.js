// Kleine Pixelbilder, 8x8. Buchstabe = Farbe, Punkt = leer. Eine dunkle Kontur kommt automatisch dazu.
export const FARBEN = { k: '#22313a', w: '#ffffff', r: '#e5484d', o: '#f58b3c', y: '#ffc93c', g: '#6bb04a', G: '#3b7a3a', b: '#4f9fd8', B: '#2c5f8f', n: '#a86b3c', N: '#6b4226', p: '#ff9db0', s: '#f6cba4', l: '#dfe6e8', m: '#93a4ab', c: '#9fe0e6', v: '#9277c9' };
const B = {
  unterhose: 'wwwwwwww/wrwwwwrw/wwwwwwww/wwrwwrww/.wwwwww./..wwww../...ww.../........', ballon: '..rrr.../.rwrrr../.rrrrr../.rrrrr../..rrr.../...m..../....m.../...m....',
  hund: 'N.....N./NnnnnnN./nknnnkn./nnnnnnn./nnwkwnn./.nwwwn../.nnpnn../........', lampe: '...m..../...m..../..yyy.../.yyyyy../yyyyyyy./..www.../...w..../........',
  kaese: '......../.....yy./...yyyyy/.yyyyoyy/yyyyyyyy/yyoyyyoy/yyyyyyyy/........', opa: '..lll.../.lsssl../.sksks../.ssnss../.lllll../..lll.../.BBBBB../BBBBBBB.',
  fahrrad: '......../.rr..kk./..r...k./..rrrr../.kkrrkk./k..kk..k/k..kk..k/.kk..kk.', muschel: '......../..p.p.../.pwpwpp./.pwpwpwp/.pwpwpwp/..wpwpw./...ppp../........',
  eimer: '..mmmm../.m....m./rrrrrrrr/yyyyyyyy/.yyyyyy./.yyyyyy./..yyyy../........',
  flasche: '..oo..../..oo..../.wwww.../.wllw.../.wwww.../.wwww.../.wwww.../.wwww...', windel: '......../wwwwwwww/bwwwwwwb/wwwwwwww/.wwwwww./..wwww../...ww.../........',
  mond: '..yyy.../.yy...../yy....../yy....../yy....../yyy...y./.yyyyy../..yyy...', herz: '......../.rr..rr./rprrrrrr/rrrrrrrr/.rrrrrr./..rrrr../...rr.../........',
  baum: '..ggg.../.ggggg../gggggGg./ggGgggg./.ggggg../...n..../...n..../...n....', bett: '......../n......./n......./nwwbbbbb/nwwbbbbb/nnnnnnnn/n......n/........',
  ruhe: '..c..c../...c..c./..c..c../......../wwwwww../wwwwwwww/wwwwww.w/.wwww...', stern: '...y..../...yy.../yyyyyyyy/.yyyyyy./..yyyy../.yyyyyy./.yy..yy./........',
  paar: 'rr.rr.../rrrrr.../.rrrpp.p/..rppppp/....ppp./.....p../......../........', geld: '..yyyy../.yyooyy./yyoyyyyy/yoooyyyy/yyoyyyyy/yoooyyyy/.yyooyy./..yyyy..',
  tuch: '...ww.../..www.../bbbwwbbb/bccwwccb/bcccccccb/bcbbbbcb/bccccccb/bbbbbbbb', moehre: '.....g.g/....ggg./...oog../..oooo../..ooo.../.ooo..../.oo...../o.......',
  topf: '...m..../..mmmm../......../mmmmmmmm/.llllll./.llllll./.llllll./..mmmm..', nudel: '.y.y.y../y.y.y.y./.yyyyy../bbbbbbbb/.bbbbbb./.bbbbbb./..bbbb../........',
  banane: '......n./......y./.....yy./....yyy./y..yyyy./yyyyyy../.yyyy.../........', kaffee: '..l..l../...l..l./......../rrrrrr../rrrrrrrr/rrrrrr.r/rrrrrrr./.rrrr...',
  schuh: '.rr...../.rr...../.rr...../.rrr..../.rrrrrr./.rrrrrrr/wwwwwwww/........', hose: 'bbbbbbb./bbbbbbb./bbbbbbb./bbb.bbb./bbb.bbb./bbb.bbb./bbb.bbb./........',
  bild: 'nnnnnnnn/nccccccn/ncyccccn/ncccgccn/nggggggn/nggggggn/nnnnnnnn/........', schere: 'l.....l./.l...l../..l.l.../...l..../..r.r.../.r...r../.r...r../........',
  schloss: '..mmm.../.m...m../.m...m../yyyyyyy./yyykyyy./yyykyyy./yyyyyyy./........', buch: '......../rrrr.bbb/rwwr.bwb/rwwwwwwb/rwwwwwwb/rrrrbbbb/......../........',
  ausruf: '...rr.../...rr.../...rr.../...rr.../...rr.../......../...rr.../...rr...', frage: '..yyy.../.yy.yy../....yy../...yy.../...yy.../......../...yy.../........',
  bonbon: 'p......p/pp.rr.pp/pprrrrpp/.rwrrrr./.rrrrwr./pprrrrpp/pp.rr.pp/p......p', tomaten: '...rr.../..rrrr../..rrrr../.rrGrrG./rrrrrrrr/rrrrrrrr/rrrrrrrr/rrrrrrrr',
  automat: 'BBBBBBB./BccccBB./BccccBB./BBBBBBB./BkkkByB./BkkkBBB./BBBBBBB./BBBBBBB.', keks: '..nnnn../.nnnnnn./nnNnnnnn/nnnnnNnn/nnnnnnnn/nNnnnnnn/.nnnNnn./..nnnn..',
  schaufel: '..rrr.../...r..../...r..../...r..../..rrr.../..rrr.../..rrr.../...r....', pfuetze: '......../......../..bb..../.bccbbb./bbbbbbbb/bbbcccbb/.bbbbbb./........',
  tor: 'n......n/nnnnnnnn/n.n..n.n/n.n..n.n/nnnnnnnn/n.n..n.n/n.n..n.n/n......n', rutsche: 'm.mr..../mmmrr.../m.m.rr../mmm..rr./m.m...rr/mmm....r/m.m....r/m.m.....',
  schaukel: 'nnnnnnnn/n.m..m.n/n.m..m.n/n.m..m.n/n.m..m.n/n.rrrr.n/n......n/n......n', burg: '.r......:/.rr...../.y....../y.y.y.y./yyyyyyy./yyykyyy./yyykyyy./yyyyyyyy'.replace(':', ''),
  reden: '......../wwwwwwww/wwwwwwww/wkwkwkww/wwwwwwww/.ww...../.w....../........', muetze: '...ww.../..bbbb../.bbbbbb./.bbbbbb./.bbbbbb./wwwwwwww/wwwwwwww/........',
  kloetze: '...rr.../...rr.../......../.bb.yy../.bb.yy../......../gg.rr.bb/gg.rr.bb', alarm: 'rrrrrrrr/rwwwwwwr/rwwrrwwr/rwrrrrwr/rwrrrrwr/rwwrrwwr/rwwwwwwr/rrrrrrrr',
  vorhang: 'yyyyyyyy/rrr..rrr/rrr..rrr/rr....rr/rr....rr/rrr..rrr/rrr..rrr/rrr..rrr', kasper: '...ry.../..rrr.../.rrrrr../.sksks../.sssrs../..sss.../.gygyg../.ggggg..',
  popcorn: '.ww.ww../wwywwyw./.wwwwww./rwrwrwr./rwrwrwr./rwrwrwr./rwrwrwr./........', karte: '......../yyy.yyy./ynyyyny./yynyynr./yyynnyy./yyyyyyy./yyy.yyy./........',
  truhe: '......../.nnnnnn./nnnnnnnn/yyyyyyyy/nnnyynnn/nnnyynnn/nnnnnnnn/........', ente: '..yyy.../..yyky../..yyyoo./....y.../y.yyyyy./yyyyyyy./.yyyyy../........',
  eis: '..ppp.../.ppppp../.pwppp../.wwwww../..nnn.../..nnn.../...n..../...n....', ameise: '......../.k....k./..k..k../rrkrrrk./rkrrrkrr/..k.k.k./.k..k..k/........',
  stock: '......n./.....nn./....nn../n..nn.../.nnn..../.nn...../nn....../n.......', jonas: '..nnnn../.nnnnnn./.nssssn./.sksks../.sssss../.nnnnn../..nnn.../.ggggg..',
  kim: '..kkkk../.kkkkkk./.kssssk./.kksksk./.kssssk./.kksskk./..ss..../.ooooo..', schoko: '......../NNNNNNN./NnNnNnN./NNNNNNN./rrrrrrr./rrrrrrr./rrrrrrr./........',
  kaktus: '...gg.../g..gg..g/g..gg..g/gggggggg/...gg.../.oooooo./..oooo../..oooo..', vase: '..vvv.../...v..../..vvv.../.vvwvv../.vwvvv../.vvvvv../..vvv.../..vvv...',
  platte: '..kkkk../.kkkkkk./kkkmmkkk/kkmrrmkk/kkmrrmkk/kkkmmkkk/.kkkkkk./..kkkk..', robo: '......../..mmmm../.mkkkkm./mkkkgkkm/mkkkkkkm/.mkkkkm./..mmmm../........',
  loewe: '.nnnnnn./nnyyyynn/nykyykyn/nyyyyyyn/nyyNNyyn/nnyyyynn/.nnnnnn./..nnnn..', pinguin: '..kkk.../.kkkkk../.kwkwk../.kwoook./kkwwwkk./kkwwwkk./.kwwwk../..o.o...',
  elefant: '......../.mmmmmm./mmmmmmmm/mkmmmmmm/mmmmmmmm/m.mmmmmm/m.mm..mm/m.mm..mm', bank: '......../nnnnnnnn/......../nnnnnnnn/......../nnnnnnnn/.n....n./.n....n.',
  taube: '..mm..../.kmm..../ommm..../..mmmm../..mmmmmm/...mmmm./...r.r../...r.r..', bagger: '....yy../...y..y./yyy....y/ycy....y/yyyyy.kk/yyyyy.k./kkkkkk../.kkkk...',
  pommes: '.y.y.y../.yyyyyy./.yyyyyy./rrrrrrr./rrrrrrr./.rrwrr../.rrrrr../..rrr...', gurke: '..GGGG../.GggggG./GgwggwgG/GgggwggG/GgwggggG/GggwgwgG/.GggggG./..GGGG..',
  creme: '..www.../..www.../.ooooo../.oyyyo../.oyyyo../.oyyyo../.ooooo../.ooooo..', hut: '......../..yyyy../.yyyyyy./.rrrrrr./.yyyyyy./yyyyyyyy/yyyyyyyy/........',
  welle: '...ccc../..cbbbc./.cb..cb./cb....../bbb...bb/bbbbbbbb/BbbBBbbB/BBBBBBBB', qualle: '..ppp.../.pwppp../ppppppp./ppppppp./.p.p.p../p..p..p./.p.p.p../p..p....',
  glocke: '...r..../..yyy.../.ywyyy../.yyyyy../.yyyyy../yyyyyyy./nnnnnnn./........', auto: '......../..rrrr../.rccrcr./rrrrrrrr/rrrrrrrr/.kk..kk./.kk..kk./........',
  hase: '.ww..ww./.wp..pw./.ww..ww./.wwwwww./.wkwwkw./.wwppww./..wwww../.wwwwww.', loeffel: '.....ll./....llll/....llll/....lll./...ll.../..ll..../.ll...../ll......', jacke: '..rrrr../.rryyrr./rrryyrrr/rrryyrrr/r.ryyr.r/r.ryyr.r/..ryyr../..rrrr..',
  dose: '.wwwwww./wwwwwwww/wwllllww/wllkklkw/wlkllklw/wwllllww/wwwwwwww/.wwwwww.', schnuller: '...cc.../..c..c../...cc.../.bbbbbb./bbbbbbbb/.bbbbbb./...pp.../...pp...',
  zahn: '.ww..ww./wwwwwwww/wwwwwwww/wwwwwwww/.wwwwww./.ww..ww./.ww..ww./.w....w.', wasser: '......../b.....b./bccccc b/bcccccb./bcccccb./bcccccb./bcccccb./.bbbbb..'.replace(' ', 'b').replace('bccccc bb', 'bcccccb.'),
  monster: '.v....v./.vvvvvv./vvvvvvvv/vwwvvwwv/vwkvvwkv/vvvvvvvv/vkwkwkwv/vvv..vvv', kita: '...rr.../..rrrr../.rrrrrr./rrrrrrrr/.yyyyyy./.ybyyby./.yynnyy./.yynnyy.',
  zahnrad: '...mm.../.m.mm.m./..mmmm../mmm..mmm/mmm..mmm/..mmmm../.m.mm.m./...mm...',
  haus: '...rr.../..rrrr../.rrrrrr./rrrrrrrr/.wwwwww./.wbwwbw./.wwnnww./.wwnnww.', pause: '......../bbb..bbb/bbb..bbb/bbb..bbb/bbb..bbb/bbb..bbb/bbb..bbb/........', laptop: '......../.kkkkkk./.kcccck./.kcwcck./.kcccck./.kkkkkk./mmmmmmmm/........', kamera: '......../kkkkk.../krkkk.kk/kkkkkkkk/kkkkkkkk/kkkkk.kk/......../........', schule: '...rr.../...yy.../..rrrr../.rrrrrr./rrrrrrrr/wbwwwwbw/wwwnnwww/wbwnnwbw', puzzle: '..bb..../..bb..../bbbbbb../bbbbbbbb/bbbbbbbb/bbbbbb../bb..bb../bb..bb..', krone: '......../y..y..y./yy.y.yy./yyyyyyy./yryyyry./yyyyyyy./......../........', besen: '......n./.....n../....n.../...n..../.yyy..../yyyy..../yyy...../yy......', lupe: '.mmm..../mcccm.../mcwcm.../mcccm.../.mmmn.../....nn../.....nn./........', tesa: '..rrrr../.rrrrrr./rrr..rrl/rr....rl/rr....rl/rrr..rrl/.rrrrrrl/..rrrrr.', skill: '...y..../..yyy.../.yyyyy../...y..../..bbb.../.bbbbb../...b..../...b....',
  eiszapfen: 'wwwwwwww/wccwwccw/.cc..cc./.cw..cw./.cc..c../..c..c../..c...../........', handschuh: '..rrr.../.rrrrr../.rrrrr.r/.rrrrrrr/.rrrrrr./.rrrrr../.wwwww../.wwwww..', telefon: '.rrrrrr./rrrrrrrr/rr.kk.rr/...rr.../..rwwr../.rrwwrr./.rrrrrr./........', flocke: '...c..../.c.c.c../..ccc.../ccccccc./..ccc.../.c.c.c../...c..../........', schneemann: '..kkk.../..www.../..wkwo../..www.../.wwwww../.wwkww../.wwwww../..www...', schlitten: '......../.....r../....r.../nnnnnnn./.n...n.m/mmmmmmmm/......../........', handy: '.kkkkk../.kbbbk../.kbwbk../.kwwwk../.kbwbk../.kbbbk../.kkkkk../.kkwkk..', seepferd: '..yyy.../.yykyyy./.yyyy.../..yyyo../...yyo../..yyy.../.y..y.../..yy....', ball: '..rrww../.rrrwww./rrrrwwww/bbbwyyyy/bbbbyyyy/wwwwrrrr/.wwwrrr./..wwrr..',
};
const cache = new Map(), masken = new Map();
// Ist das Bild an dieser Stelle (0-9, mit Kontur) undurchsichtig?
export function iconDeckt(name, i, j) {
  if (i < 0 || j < 0 || i > 9 || j > 9) return false;
  if (!masken.has(name)) { const z = (B[name] || B.frage).split('/').map((r) => r.slice(0, 8)), an = (a, b) => !!FARBEN[z[b]?.[a]]; masken.set(name, Array.from({ length: 100 }, (_, n) => { const a = n % 10 - 1, b = Math.floor(n / 10) - 1; return an(a, b) || an(a - 1, b) || an(a + 1, b) || an(a, b - 1) || an(a, b + 1); })); }
  return masken.get(name)[j * 10 + i];
}
export function iconCanvas(name) {
  if (cache.has(name)) return cache.get(name);
  const c = document.createElement('canvas'); c.width = c.height = 10;
  const x = c.getContext('2d'), z = (B[name] || B.frage).split('/').map((r) => r.slice(0, 8).padEnd(8, '.'));
  const an = (i, j) => z[j]?.[i] && FARBEN[z[j][i]];
  for (let j = -1; j < 9; j++) for (let i = -1; i < 9; i++) {
    const f = an(i, j) || (an(i - 1, j) || an(i + 1, j) || an(i, j - 1) || an(i, j + 1) ? '#22313a' : null);
    if (f) { x.fillStyle = f; x.fillRect(i + 1, j + 1, 1, 1); }
  }
  cache.set(name, c); return c;
}
export const iconNamen = Object.keys(B);
export function iconEl(name, groesse = 24) {
  const q = iconCanvas(name), c = document.createElement('canvas');
  c.width = c.height = 10; c.getContext('2d').drawImage(q, 0, 0);
  c.className = 'icon'; c.style.width = c.style.height = groesse + 'px'; c.setAttribute('aria-hidden', 'true');
  return c;
}
