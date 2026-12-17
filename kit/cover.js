// Copertina del Reel: un fotogramma del video, pulito (senza sottotitoli e barra),
// con il soggetto nella zona che resta visibile nella griglia del profilo (3:4, y 240–1680).
// Uso nuovo (motore stile C):  node cover.js scripts/NN-slug.js <secondo> [out=cover.jpg] [spostamentoY=0] [zoom=1] [titolo=si|no]
// Uso vecchio (compatibile):    node cover.js <secondo> [spostamentoY=0] [zoom=1] [out=cover.jpg]
//   carica engine.html + scenes.js della stessa cartella: lo usano le attività automatiche del cruscotto.
//   Se scenes.js manca, o non definisce window.REEL, si ferma con errore: mai la cover dell'anteprima al posto del video.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const a = process.argv.slice(2);
  const old = !isNaN(Number(a[0]));
  const [script, t, out, dy, z, titolo] = old
    ? [null, a[0], a[3] || 'cover.jpg', a[1] || 0, a[2] || 1, 'si']
    : [a[0], a[1], a[2] || 'cover.jpg', a[3] || 0, a[4] || 1, a[5] || 'si'];
  if (old && !fs.existsSync(path.join(__dirname, 'scenes.js'))) {
    console.error('errore: uso vecchio senza kit/scenes.js. Passa il copione: node cover.js scripts/NN-slug.js <secondo> out.jpg');
    process.exit(1);
  }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + __dirname + '/engine.html?s=' + encodeURIComponent(old ? 'scenes.js' : script));
  await p.evaluate(() => document.fonts.ready);
  if (!(await p.evaluate(() => !!window.REEL))) {
    console.error('errore: il copione non definisce window.REEL (' + (old ? 'scenes.js' : script) + ')');
    await b.close(); process.exit(1);
  }
  await p.evaluate(([t, dy, z, titolo]) => {
    render(t);
    const hide = ['cap', 'prog', 'scrim']; if (titolo === 'no') hide.push('title', 'scrimT');
    for (const id of hide) { const n = document.getElementById(id); if (n) n.style.visibility = 'hidden'; }
    const cam = document.getElementById('cam');
    cam.style.transform = (cam.style.transform || '') + ` translateY(${dy}px) scale(${z})`;
  }, [Number(t), Number(dy), Number(z), titolo]);
  const o = old && !out.startsWith('/') ? __dirname + '/' + out : path.resolve(out);
  await p.screenshot({ path: o, type: 'jpeg', quality: 92 });
  await b.close();
})();
