// Esporta un copione in MP4 1080×1920 a 30 fps.
// Uso: [ENGINE=scena.html] node render.js scripts/NN-slug.js ../video/NN-slug.mp4 [voce.wav|mp3] [suoni.wav|mp3]
// La voce sta in primo piano; i suoni (swish, musica) vanno a -20 dB sotto la voce.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const [script, outArg, voce, suoni] = process.argv.slice(2);
  if (!script || !outArg) { console.error('uso: node render.js scripts/NN-slug.js out.mp4 [voce] [suoni]'); process.exit(1); }
  const out = path.resolve(outArg), fps = 30;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + __dirname + '/' + (process.env.ENGINE || 'engine.html') + '?s=' + encodeURIComponent(script));
  await p.evaluate(() => document.fonts.ready);
  const dur = await p.evaluate(() => window.DUR);
  const args = ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + fps, '-i', '-'];
  if (voce) args.push('-i', path.resolve(voce));
  if (suoni) args.push('-i', path.resolve(suoni));
  if (voce && suoni) args.push('-filter_complex', '[2:a]volume=-20dB[s];[1:a][s]amix=inputs=2:duration=first:normalize=0,apad[a]', '-map', '0:v', '-map', '[a]');
  else if (voce || suoni) args.push('-filter_complex', '[1:a]apad[a]', '-map', '0:v', '-map', '[a]');
  if (voce || suoni) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  // apad + -shortest: la durata la decide il copione (DUR), l'audio si allunga col silenzio.
  // Se ffmpeg esce prima del tempo, il ciclo si ferma invece di aspettare un drain che non arriva.
  let chiuso = false; ff.on('close', () => { chiuso = true; }); ff.stdin.on('error', () => {});
  const n = Math.round(dur * fps);
  for (let i = 0; i < n && !chiuso; i++) {
    await p.evaluate(t => render(t), i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => { ff.stdin.once('drain', r); ff.once('close', r); });
    if (i % 90 === 0) process.stdout.write(`\r${Math.round(i / n * 100)}%`);
  }
  ff.stdin.end(); if (!chiuso) await new Promise(r => ff.on('close', r)); await b.close();
  if (ff.exitCode) { console.error('\rffmpeg uscito con codice ' + ff.exitCode); process.exit(1); }
  console.log('\rfatto: ' + out);
})();
