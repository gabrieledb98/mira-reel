// Copertina del Reel: un fotogramma del video, pulito (senza sottotitoli, barra e titolo se richiesto),
// con il soggetto nella zona che resta visibile nella griglia del profilo (3:4, y 240–1680).
// Uso: node cover.js scripts/NN-slug.js <secondo> [out=cover.jpg] [spostamentoY=0] [zoom=1] [titolo=si|no]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [script, t, out = 'cover.jpg', dy = 0, z = 1, titolo = 'si'] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + __dirname + '/engine.html?s=' + encodeURIComponent(script));
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(([t, dy, z, titolo]) => {
    render(t);
    const hide = ['cap', 'prog', 'scrim']; if (titolo === 'no') hide.push('title', 'scrimT');
    for (const id of hide) { const n = document.getElementById(id); if (n) n.style.visibility = 'hidden'; }
    const cam = document.getElementById('cam');
    cam.style.transform = (cam.style.transform || '') + ` translateY(${dy}px) scale(${z})`;
  }, [Number(t), Number(dy), Number(z), titolo]);
  await p.screenshot({ path: path.resolve(out), type: 'jpeg', quality: 92 });
  await b.close();
})();
