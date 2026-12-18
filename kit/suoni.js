// Swish morbidi ai cambi scena, letti dal copione: node suoni.js scripts/NN-slug.js out.wav
// Rumore filtrato con dissolvenza, 0,35 s per cambio; render.js lo mette comunque a -20 dB sotto la voce.
const { execFileSync } = require('child_process');
const fs = require('fs'), vm = require('vm');
const [script, out] = process.argv.slice(2);
const ctx = { window: {}, words: () => [] }; vm.runInNewContext(fs.readFileSync(script, 'utf8'), ctx);
const R = ctx.window.REEL, dur = R.dur || R.scenes[R.scenes.length - 1].to;
const cuts = R.scenes.slice(1).filter(s => s.cut !== 'hard').map(s => s.from);
const parts = cuts.map((t, i) => `[0:a]atrim=${i * .4}:${i * .4 + .35},asetpts=PTS-STARTPTS,lowpass=f=${900 + (i % 3) * 300},afade=t=in:d=0.12,afade=t=out:st=0.15:d=0.2,adelay=${Math.round((t - .17) * 1000)}:all=1[s${i}]`);
const mix = cuts.map((_, i) => `[s${i}]`).join('') + `amix=inputs=${cuts.length}:normalize=0,apad,atrim=0:${dur}[a]`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `anoisesrc=d=${cuts.length * .4 + 1}:c=pink:a=0.5`, '-filter_complex', parts.join(';') + ';' + mix, '-map', '[a]', '-ac', '2', '-ar', '44100', out]);
console.log('suoni:', cuts.length, 'cambi ->', out);
