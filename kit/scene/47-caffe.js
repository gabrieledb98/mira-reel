// 47 · Il preventivo si raffredda (linea A, P2, passaggio Alert). Rifatto con scene disegnate:
// ogni scena è disegnata per la sua frase, i personaggi si muovono davvero. Voce e tempi invariati.
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}

// ───────── ambienti ─────────
function bar(lt, o = {}) {
  // bancone del bar: parete con piastrelle e finestra (o.sky = 0 giorno .. 1 notte), macchina espresso, bancone in legno
  const n = o.sky || 0, sky = `rgb(${R2(lerp(140, 18, n))},${R2(lerp(196, 34, n))},${R2(lerp(240, 74, n))})`;
  let s = lay(.2, `<rect x="-400" y="-200" width="1900" height="2400" fill="${o.cold ? '#c9d3dc' : '#efe1cc'}"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${-400 + i * 120}" y="-200" width="4" height="2400" fill="#000" opacity=".04"/>`).join('')}
    <rect x="560" y="300" width="460" height="560" rx="20" fill="#8a5a36"/><rect x="584" y="324" width="412" height="512" rx="10" fill="${sky}"/>
    ${o.sunT !== undefined ? `<circle cx="${R2(600 + 380 * ((o.sunT % 1)))}" cy="${R2(700 - Math.sin((o.sunT % 1) * Math.PI) * 300)}" r="50" fill="${n > .5 ? '#f2f4ff' : '#ffd45a'}"/>` : ''}
    <path d="M584 700 L640 610 L700 660 L770 560 L850 650 L920 590 L996 660 L996 836 L584 836Z" fill="${n > .5 ? '#0e1a33' : '#6f8fb3'}" opacity=".8"/>
    <rect x="788" y="324" width="10" height="512" fill="#8a5a36"/><rect x="584" y="574" width="412" height="10" fill="#8a5a36"/>
    ${o.snow ? Array.from({ length: 40 }, (_, i) => { const yy = (hash(i) * 520 + lt * 140 * (0.6 + hash(i + 9))) % 520; return `<circle cx="${R2(590 + hash(i + 3) * 400)}" cy="${R2(330 + yy)}" r="${R2(3 + hash(i) * 5)}" fill="#fff" opacity="${R2(o.snow)}"/>`; }).join('') : ''}
    <rect x="-400" y="210" width="900" height="26" rx="8" fill="#8a5a36"/>
    ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${-200 + i * 130} 150)"><rect x="-26" y="-80" width="52" height="140" rx="16" fill="${['#3d7a4a', '#a23b2d', '#d8a13b', '#2f5d98', '#7a3d6e'][i]}"/><rect x="-14" y="-110" width="28" height="40" rx="6" fill="#222"/></g>`).join('')}`);
  return s;
}
function counter(y = 1240) {
  return `<rect x="-600" y="${y}" width="2400" height="60" rx="10" fill="url(#woodT)"/><rect x="-600" y="${y + 56}" width="2400" height="900" fill="url(#wood)"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${-600 + i * 200}" y="${y + 90}" width="6" height="900" fill="#000" opacity=".12"/>`).join('')}`;
}
function espresso(x, y, s, lt, pour) {
  // macchina espresso cromata; pour 0..1 = getto di caffè
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += `<rect x="-260" y="-560" width="520" height="560" rx="40" fill="url(#chrome)" filter="url(#ds)"/><rect x="-230" y="-530" width="460" height="120" rx="20" fill="#2a2f38"/>`;
  g += `<circle cx="-120" cy="-470" r="40" fill="#f5f7fa"/><path d="M-120 -470 L${R2(-120 + Math.cos(lt * 3) * 28)} ${R2(-470 - Math.sin(lt * 3) * 28)}" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/>`;
  g += `<circle cx="20" cy="-470" r="18" fill="${pour > 0 && pour < 1 ? '#3ddc97' : '#555'}"/><circle cx="80" cy="-470" r="18" fill="#FF5E1A"/>`;
  g += `<rect x="-200" y="-330" width="400" height="60" rx="16" fill="#3a404c"/><rect x="-60" y="-280" width="120" height="70" rx="14" fill="#2a2f38"/><rect x="40" y="-262" width="190" height="34" rx="17" fill="#1b1f26"/>`;
  if (pour > 0 && pour < 1) g += `<path d="M-14 -212 C-16 -120 -10 -60 -12 ${R2(-212 + 210 * Math.min(1, pour * 4))}" stroke="#6b3a17" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M14 -212 C16 -120 10 -60 12 ${R2(-212 + 210 * Math.min(1, pour * 4))}" stroke="#7d4520" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  g += `<rect x="-240" y="-30" width="480" height="40" rx="10" fill="#2a2f38"/>`;
  return g + `</g>`;
}
function office(lt, o = {}) {
  // ufficio del cliente: vetrata con città, pianta, scrivania
  const n = o.sera ? 1 : 0;
  return lay(.25, `<rect x="-400" y="-200" width="1900" height="2400" fill="${o.wall || '#dfe7ef'}"/>
    <rect x="-100" y="280" width="1300" height="760" rx="10" fill="${n ? '#1b2a4d' : '#bfe0fb'}"/>
    ${Array.from({ length: 9 }, (_, i) => { const h = 200 + hash(i + 2) * 380; return `<rect x="${-80 + i * 150}" y="${1040 - h}" width="120" height="${R2(h)}" fill="${n ? '#24365e' : '#9cbfdc'}"/>${Array.from({ length: Math.floor(h / 60) }, (_, j) => `<rect x="${-62 + i * 150}" y="${R2(1060 - h + j * 60)}" width="84" height="22" rx="4" fill="${n ? '#ffd45a' : '#e7f3ff'}" opacity="${n ? (hash(i * 9 + j) > .5 ? .8 : .1) : .7}"/>`).join('')}`; }).join('')}
    ${[0, 1, 2, 3].map(i => `<rect x="${-100 + i * 330}" y="280" width="14" height="760" fill="#5d6b7d"/>`).join('')}
    <rect x="-400" y="1040" width="1900" height="1200" fill="${o.floor || '#c7cfd8'}"/>`) +
    lay(.6, `<g transform="translate(${o.plantX ?? 960} 1160)"><rect x="-60" y="0" width="120" height="140" rx="20" fill="#d06a3c"/>${[-50, -20, 10, 40].map((a, i) => `<path d="M0 0 C${a} -120 ${a * 2} -220 ${a * 1.5 + Math.sin(lt * 1.5 + i) * 6} -300" stroke="#2f8a4f" stroke-width="34" fill="none" stroke-linecap="round"/>`).join('')}</g>`);
}
function desk(x, y, w = 760, plate) {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="0" width="${w}" height="44" rx="12" fill="url(#woodT)"/><rect x="${-w / 2 + 20}" y="44" width="${w - 40}" height="360" fill="url(#wood)"/>
    <rect x="${-w / 2 + 20}" y="44" width="${w - 40}" height="16" fill="#000" opacity=".18"/>${plate ? `<g transform="translate(${-w / 2 + 140} 150)"><rect x="-110" y="-34" width="220" height="68" rx="10" fill="#1b2a44"/><text x="0" y="12" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="30" fill="#f2b33d">${esc(plate)}</text></g>` : ''}</g>`;
}
function chair(x, y, f = 1, col = '#2a3444') {
  return `<g transform="translate(${x} ${y}) scale(${f} 1)"><rect x="-120" y="-420" width="40" height="330" rx="18" fill="${col}"/><rect x="-130" y="-120" width="240" height="44" rx="18" fill="${col}"/><rect x="-14" y="-80" width="28" height="80" fill="#4a5568"/><rect x="-90" y="-6" width="180" height="16" rx="8" fill="#4a5568"/></g>`;
}
function laptop(x, y, s, screen) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-170 0 L170 0 L200 24 L-200 24Z" fill="#b8c2cf"/><rect x="-160" y="-230" width="320" height="226" rx="14" fill="#1b2330"/><rect x="-146" y="-216" width="292" height="198" rx="6" fill="#eef2f7"/>${screen || ''}</g>`;
}
function city(lt, o = {}) {
  // cielo e tetti per il volo dell'aereo di carta
  return lay(.15, `<rect x="-600" y="-400" width="2400" height="2800" fill="url(#skyG)"/><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5da8ee"/><stop offset="1" stop-color="#cfe8ff"/></linearGradient></defs>
    ${[[100, 500, 1], [700, 420, .8], [1300, 560, 1.2], [1900, 460, .9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" opacity=".95"><ellipse cx="0" cy="0" rx="150" ry="60" fill="#fff"/><ellipse cx="80" cy="-30" rx="100" ry="70" fill="#fff"/><ellipse cx="-80" cy="-10" rx="90" ry="50" fill="#fff"/></g>`).join('')}`) +
    lay(.45, Array.from({ length: 16 }, (_, i) => { const h = 300 + hash(i + 5) * 500, x = -600 + i * 190; return `<rect x="${x}" y="${1500 - h}" width="170" height="${R2(h + 600)}" fill="${['#7d93b0', '#6a82a3', '#8ea3bf'][i % 3]}"/><rect x="${x}" y="${1500 - h}" width="170" height="20" fill="#000" opacity=".12"/>${Array.from({ length: 6 }, (_, j) => `<rect x="${x + 24 + (j % 2) * 70}" y="${R2(1540 - h + Math.floor(j / 2) * 90)}" width="50" height="50" rx="6" fill="#dbe9f7" opacity=".8"/>`).join('')}`; }).join(''));
}
function road(lt, speed, o = {}) {
  // strada che scorre (per macchina e camminata): speed px/s
  const off = (lt * speed) % 400;
  return lay(.3, `<rect x="-600" y="-400" width="2400" height="1800" fill="${o.sky || '#9fd0f5'}"/>${Array.from({ length: 12 }, (_, i) => { const h = 320 + hash(i + 11) * 420, x = ((-600 + i * 260 - lt * speed * .3) % 3120 + 3120) % 3120 - 900; return `<rect x="${R2(x)}" y="${R2(1260 - h)}" width="230" height="${R2(h)}" fill="${['#d9b48f', '#c99a7a', '#e3c9a8', '#b98a6a'][i % 4]}"/>${Array.from({ length: 6 }, (_, j) => `<rect x="${R2(x + 30 + (j % 2) * 100)}" y="${R2(1300 - h + Math.floor(j / 2) * 100)}" width="70" height="70" rx="6" fill="#fff4e0" opacity=".85"/>`).join('')}`; }).join('')}`) +
    lay(1, `<rect x="-600" y="1260" width="2400" height="900" fill="#596273"/><rect x="-600" y="1260" width="2400" height="30" fill="#c8ced8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${R2(-600 + i * 400 - off)}" y="1460" width="200" height="18" rx="9" fill="#f2f2f2"/>`).join('')}`);
}
function carSide(x, y, s, lt, o = {}) {
  // auto arancione Mira vista di lato con il commerciale alla guida; ruote che girano
  const wa = (lt * (o.spin ?? 600)) % 360;
  const wh = cx => `<g transform="translate(${cx} 430) rotate(${R2(wa)})"><circle r="80" fill="#1b2530"/><circle r="40" fill="#9aa6b6"/>${[0, 60, 120].map(a => `<rect x="-5" y="-40" width="10" height="80" fill="#1b2530" transform="rotate(${a})"/>`).join('')}</g>`;
  const bob = Math.sin(lt * 14) * 3;
  return `<g transform="translate(${x} ${R2(y + bob)}) scale(${s})"><ellipse cx="500" cy="520" rx="440" ry="22" fill="#000" opacity=".35"/>
    <path d="M80 420 L110 300 C130 250 170 220 230 215 L330 120 C360 95 400 85 450 85 L640 85 C690 85 730 105 760 140 L840 230 C900 240 930 280 930 340 L930 420 Z" fill="url(#car)"/>
    <path d="M360 140 C380 120 405 112 440 112 L560 112 L560 225 L280 225 Z" fill="url(#glass)"/><path d="M590 112 L640 112 C675 112 700 125 722 150 L790 225 L590 225 Z" fill="url(#glass)"/>
    <g transform="translate(470 206) scale(.36)">${headOnly('com', o.face || {})}</g>
    <path d="M120 330 H900" stroke="#c5410c" stroke-width="6"/><rect x="880" y="300" width="50" height="26" rx="8" fill="#ffe08a"/><rect x="82" y="320" width="30" height="24" rx="6" fill="#ff3b3b"/>
    ${wh(250)}${wh(760)}${o.bubble || ''}</g>`;
}
function headOnly(who, p) { return head(LOOK[who], 0, 0, { ...POSE0, ...p }); }
function navyBg(lt) {
  return lay(.2, `<rect x="-600" y="-400" width="2400" height="2800" fill="url(#navyG)"/><rect x="-600" y="-400" width="2400" height="2800" fill="url(#grid)"/>
    <circle cx="${R2(300 + Math.sin(lt * .6) * 80)}" cy="600" r="360" fill="#FF5E1A" opacity=".18" filter="url(#soft)"/><circle cx="${R2(800 - Math.sin(lt * .5) * 80)}" cy="1300" r="420" fill="#00B67A" opacity=".14" filter="url(#soft)"/>`);
}
function calendarWall(x, y, s, day, flipK) {
  // calendario da muro: day = numero, flipK 0..1 = pagina che vola via
  let g = `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-130" y="-150" width="260" height="300" rx="16" fill="#fff" filter="url(#ds)"/><rect x="-130" y="-150" width="260" height="70" rx="16" fill="#E5484D"/><text x="0" y="-100" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="34" fill="#fff">DICEMBRE</text>
    <text x="0" y="90" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="150" fill="#0B1B33">${Math.floor(day)}</text>`;
  if (flipK > 0 && flipK < 1) g += `<g transform="translate(${R2(flipK * 260)} ${R2(-flipK * 200 + flipK * flipK * 500)}) rotate(${R2(flipK * 160)})" opacity="${R2(1 - flipK)}"><rect x="-130" y="-80" width="260" height="230" rx="10" fill="#f4f6f9"/><text x="0" y="90" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="150" fill="#0B1B33">${Math.floor(day) - 1}</text></g>`;
  return g + `</g>`;
}
function tumbleweed(x, y, s, a) {
  return `<g transform="translate(${R2(x)} ${R2(y)}) rotate(${R2(a)}) scale(${s})">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="0" rx="${70 - i * 3}" ry="${40 + i * 3}" fill="none" stroke="#a6824f" stroke-width="7" transform="rotate(${i * 36})"/>`).join('')}</g>`;
}
function folderPile(x, y, s, n, lt) {
  // cartelle colorate che volano sopra le mani (giocoliere)
  const cols = ['#f2b33d', '#3d7ec9', '#E5484D', '#00B67A', '#9b6ad6', '#ff8a4f', '#2bb3c0', '#d4547d', '#7a8a9e', '#c9a227'];
  let g = '';
  for (let i = 0; i < n; i++) { const ph = (lt * 1.1 + i / n) % 1, ang = ph * Math.PI; const xx = x + Math.cos(ang) * 230 * s, yy = y - Math.sin(ang) * 380 * s;
    g += `<g transform="translate(${R2(xx)} ${R2(yy)}) rotate(${R2(ph * 360)}) scale(${s})"><rect x="-56" y="-40" width="112" height="80" rx="10" fill="${cols[i]}"/><rect x="-56" y="-40" width="50" height="16" rx="6" fill="#000" opacity=".18"/></g>`; }
  return g;
}

// ───────── scene ─────────
window.REEL = {
  dur: 57.4,
  caps: [
    ...seg('Un *preventivo* / è come un caffè:', 0.0, 2.1),
    ...seg('appena fatto / è *perfetto*.', 2.2, 4.05),
    ...seg('Dopo *dieci giorni* / non lo beve più nessuno.', 4.24, 6.96),
    ...seg('Il cliente ti chiede / l\'*offerta*.', 7.28, 9.16),
    ...seg('È caldo, ha fretta, / vuole *decidere*.', 9.36, 11.92),
    ...seg('Il preventivo *parte*.', 12.16, 13.28),
    ...seg('E poi, *silenzio*.', 13.76, 15.36),
    ...seg('Il commerciale ha altri / *dieci clienti* da seguire.', 15.92, 18.88),
    ...seg('Tu pensi che / l\'abbia già *richiamato*.', 19.12, 21.0),
    ...seg('Lui pensa di / farlo *domani*.', 21.2, 22.96),
    ...seg('Intanto il caffè / si *raffredda*.', 23.2, 25.04),
    ...seg('E quando qualcuno *richiama*, | il cliente risponde:', 25.52, 28.08),
    ...seg('«Ah, abbiamo / già *scelto*.»', 28.56, 30.37),
    ...seg('Non è mancata / la *voglia*.', 30.56, 32.04),
    ...seg('È mancato *qualcuno* / che dicesse:', 32.24, 34.0),
    ...seg('questo si sta / *raffreddando*.', 34.4, 35.92),
    ...seg('Il *sistema* lo fa.', 36.48, 37.52),
    ...seg('Quando un preventivo / resta *fermo*, | *avvisa* il commerciale / o te.', 38.0, 41.52),
    ...seg('Prima che sia *freddo*, / non dopo.', 42.0, 44.08),
    ...seg('E chi richiama / sa già cosa *dire*, | perché nella *scheda* c\'è tutto / quello che si erano detti.', 44.48, 49.36),
    ...seg('Apri l\'elenco / dei *preventivi* | inviati il *mese scorso*.', 49.84, 52.64),
    ...seg('Quanti hanno avuto / una *risposta*, | e quanti / solo *silenzio*?', 53.12, 56.88),
  ],
  scenes: [
    // 1 · la macchina espresso versa il caffè, accanto scivola un preventivo fumante
    { from: 0, to: 4.15, title: 'Il preventivo<br><b>si raffredda</b>', titleAt: 0,
      cam: [[0, 0, 80, 1.35, -2], [1.6, 0, 40, 1.2, 0], [2.3, 120, 40, 1.0, 1, 'expo'], [4.15, 140, 30, 1.06, 0]],
      draw: (lt) => {
        const slide = u(lt, 1.9, 2.7, 'back');
        return bar(lt) + lay(.9, counter()) +
          lay(1, espresso(380, 1250, 1.1, lt, clamp(lt / 1.6)) + mug(380, 1220, .62, clamp(lt / 1.2), lt)) +
          lay(1.05, sheet(lerp(1400, 820, slide), 1010, .78, lerp(30, -6, slide), { heat: slide, t: lt }) +
            (lt > 2.7 ? bubble(820, 700, 'Appena fatto: **perfetto**', { fs: 40, sc: pop(lt, 2.7), tail: 'none' }) : '')) +
          lay(1.6, `<circle cx="-40" cy="1700" r="160" fill="#7c4a2a" opacity=".5" filter="url(#soft)"/>`);
      } },
    // 2 · dieci giorni: il calendario sfoglia, fuori giorno e notte, il caffè si fredda e un cliente del bar lo rifiuta
    { from: 4.15, to: 7.2, title: 'Dopo dieci giorni<br><b>è freddo</b>',
      cam: [[0, -60, 0, 1.0, 0], [3.05, 60, -10, 1.1, 0, 'lin']],
      draw: (lt) => {
        const dayF = 1 + clamp(lt / 2.0) * 9, k = dayF % 1, heat = 1 - u(lt, .2, 2.0), age = u(lt, .3, 2.2);
        const px = kf(lt, [[0, 1300], [1.3, 760], [2.1, 760], [3.05, 1300]]);
        const w = walk(lt, 1.1), stop = lt > 1.3 && lt < 2.1;
        return bar(lt, { sky: (Math.sin(dayF * Math.PI * 2) * .5 + .5), sunT: dayF }) +
          lay(.5, calendarWall(200, 560, 1.05, dayF, dayF < 9.9 ? k : 0)) + lay(.9, counter()) +
          lay(1, person('cl2', px, 1290, .74, lt < 2.1 ? -1 : 1, stop ? { sa: [40, -10], se: [70, 20], lean: 6, brow: -1, mouth: 'flat', head: -4, look: [-1, .6] } : { ...w, lean: -4 }) +
            mug(560, 1210, .6, heat, lt) + sheet(280, 1050, .55, -10, { age })) +
          (stop ? lay(1, bubble(700, 640, 'Freddo. **No grazie**', { fs: 40, sc: pop(lt, 1.4), tail: 'r' })) : '');
      } },
    // 3 · nell'ufficio del cliente: lei è calda, ha fretta, vuole decidere. Il commerciale prende appunti
    { from: 7.2, to: 12.05, title: 'Il cliente<br><b class="g">vuole decidere</b>',
      cam: [[0, 160, 40, 1.12, 0], [2.0, -120, 20, 1.04, 0], [2.6, -60, -20, 1.2, 0, 'expo'], [4.85, -40, -30, 1.26, 0]],
      draw: (lt) => {
        const tl = talk(lt, lt < 1.9 || (lt > 2.2 && lt < 4.7) ? 1 : 0), tap = lt > 2.3 && lt < 3.6;
        const heat = u(lt, 2.2, 4.4);
        return office(lt, { plantX: 100 }) +
          lay(1, chair(760, 1300, -1, '#3b2f55') +
            person('cli', 760, 1300, .78, -1, tap ? { sit: 1, sa: [70, 20], se: [110, 10], head: -6, open: tl, brow: -1, look: [1, .3], lean: -6 } : { sit: 1, sa: [50 + Math.sin(lt * 4) * 20, 10], se: [60, 10], open: tl, lean: -10 + Math.sin(lt * 3) * 3, blink: blinkAt(lt) }) +
            chair(300, 1300, 1) +
            person('com', 300, 1300, .76, 1, { sit: 1, sa: [60, 10], se: [70 + Math.sin(lt * 9) * 8, 10], head: Math.sin(lt * 3) * 4 + 6, look: [1, .5], mouth: 'smile', blink: blinkAt(lt, 1) }, { R: 'pen' }) +
            desk(540, 1140, 980, 'Bianchi Srl') +
            `<g transform="translate(470 1130)"><rect x="-70" y="-14" width="160" height="14" rx="4" fill="#fff"/><rect x="-60" y="-26" width="140" height="14" rx="4" fill="#e8edf3"/></g>` +
            thermo(940, 900, .55, .3 + heat * .7)) +
          lay(1, bubble(620, 560, lt < 2.1 ? 'Mi mandi l\'**offerta**?' : 'Vorrei **decidere** subito', { fs: 42, sc: pop(lt, lt < 2.1 ? .2 : 2.15), tail: 'r' }));
      } },
    // 4 · il preventivo parte: dal portatile si piega in aereo di carta e vola sopra la città, atterra nella casella. Poi silenzio
    { from: 12.05, to: 15.65, title: 'Il preventivo parte<br><b>poi silenzio</b>',
      cam: [[0, 0, 0, 1.0, 0], [1.6, 0, 0, 1.0, 0], [3.6, 0, 0, 1.06, 0]],
      draw: (lt) => {
        if (lt < 1.6) {
          const k = u(lt, .5, 1.6, 'in'), click = lt > .35 && lt < .5;
          const px = lerp(540, 1500, k), py = lerp(900, 300, k) - Math.sin(k * Math.PI) * 200;
          CAM = [lerp(0, 300, k), lerp(0, -200, k), lerp(1.2, 1.0, k), 0];
          return city(lt) + lay(1, laptop(540, 1180, 1.6, `<text x="0" y="-150" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="22" fill="#0B1B33">Preventivo Bianchi Srl</text><rect x="-70" y="-90" width="140" height="56" rx="28" fill="${click ? '#c5410c' : '#FF5E1A'}"/><text x="0" y="-52" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="28" fill="#fff">INVIA</text>`) +
            (lt < .5 ? sheet(540, 820, .45, 0) : `<g transform="translate(${R2(px)} ${R2(py)}) rotate(${R2(-20 + k * 10)}) scale(1.4)"><path d="M-90 0 L90 -40 L-30 50Z" fill="#fff"/><path d="M-30 50 L-10 10 L90 -40Z" fill="#d6dde7"/><path d="M-90 0 L-10 10 L-30 50Z" fill="#eef2f7"/></g>`));
        }
        // la casella del cliente: arriva l'aereo, poi silenzio con orologio che corre e il cespuglio che rotola
        const l2 = lt - 1.6, land = u(l2, 0, .5, 'out');
        return office(lt, { wall: '#e7e2da', floor: '#cfc7bb', plantX: 120 }) +
          lay(1, desk(540, 1140, 980, 'Bianchi Srl') + `<g transform="translate(620 1100)"><path d="M-130 0 L130 0 L110 40 L-110 40Z" fill="#7d8796"/><text x="0" y="-14" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#5d6878">IN ARRIVO</text></g>` +
            `<g transform="translate(${R2(lerp(-200, 620, land))} ${R2(lerp(500, 1080, land))}) rotate(${R2(lerp(-10, 0, land))})"><path d="M-90 0 L90 -40 L-30 50Z" fill="#fff"/><path d="M-30 50 L-10 10 L90 -40Z" fill="#d6dde7"/></g>` +
            `<g transform="translate(860 620)"><circle r="110" fill="#fff" filter="url(#ds)"/><circle r="96" fill="none" stroke="#0B1B33" stroke-width="8"/><path d="M0 0 L${R2(Math.sin(l2 * 6) * 70)} ${R2(-Math.cos(l2 * 6) * 70)}" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/><path d="M0 0 L${R2(Math.sin(l2 * .6) * 46)} ${R2(-Math.cos(l2 * .6) * 46)}" stroke="#0B1B33" stroke-width="12" stroke-linecap="round"/></g>` +
            (l2 > .5 ? tumbleweed(lerp(-150, 1250, u(l2, .5, 2.0, 'lin')), 1320 - Math.abs(Math.sin(l2 * 7)) * 50, .9, l2 * 400) : '') +
            (l2 > .7 ? `<text x="300" y="900" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="70" fill="#9aa6b6" opacity="${R2(u(l2, .7, 1))}">. . .</text>` : ''));
      } },
    // 5 · il commerciale corre per strada facendo il giocoliere con dieci cartelle-clienti, il telefono vibra
    { from: 15.65, to: 19.05, title: 'Ha altri<br><b>dieci clienti</b>',
      cam: [[0, 0, -40, 1.0, 0], [3.4, 0, 0, 1.12, 0]],
      draw: (lt) => {
        const w = walk(lt, 1.5, 1.2), n = Math.min(10, 2 + Math.floor(lt * 3.2));
        return road(lt, 520) +
          lay(1, person('com', 540, 1330 + w.bob, .8, 1, { ...w, sa: [150 + Math.sin(lt * 7) * 20, 150 - Math.sin(lt * 7) * 20], se: [10, 10], head: -8, look: [0, -1], mouth: 'o', brow: 1, lean: 8 }) +
            folderPile(540, 600, .55, n, lt) +
            `<g transform="translate(${R2(640 + Math.sin(lt * 50) * 6)} 1040)"><rect x="-20" y="-36" width="40" height="72" rx="8" fill="#1b2330"/><path d="M34 -30 q14 30 0 60 M50 -42 q22 42 0 84" stroke="#FF5E1A" stroke-width="6" fill="none" stroke-linecap="round" opacity="${R2(.5 + .5 * Math.sin(lt * 20))}"/></g>`) +
          lay(1, `<g transform="translate(860 760)"><circle r="${R2(90 * pop(lt, .6))}" fill="#FF5E1A" filter="url(#ds)"/><text y="30" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${R2(84 * pop(lt, .6))}" fill="#fff">${n}</text></g>`);
      } },
    // 6 · a sinistra il titolare tranquillo ("l'avrà già richiamato"), a destra il commerciale in macchina ("domani")
    { from: 19.05, to: 23.1, title: 'Tu pensi<br><b>l\'avrà richiamato</b>',
      cam: [[0, 0, 0, 1.0, 0], [4, 0, -10, 1.06, 0]],
      draw: (lt) => {
        const split = u(lt, 1.6, 2.4, 'io'), top = lt < 2.2;
        // metà alta: ufficio del titolare; metà bassa: strada con l'auto
        const tit = `<g clip-path="url(#cT)">${office(lt, { wall: '#e9eef5', plantX: 940 })}${lay(1, chair(420, 1180, 1) + person('tit', 420, 1180, .72, 1, { sit: 1, lean: -14, sa: [150, 30], se: [120, 30], head: -6, mouth: 'smile', blink: blinkAt(lt), look: [1, -.4] }, { L: 'cup' }) + desk(560, 1020, 700) + laptop(640, 1020, .8))}${lay(1, bubble(560, 520, 'L\'avrà **già richiamato**', { fs: 38, think: true, tail: 'l', sc: pop(lt, .3) }))}</g>`;
        const cy = lerp(1920, 1000, split);
        const com = split > 0 ? `<g clip-path="url(#cB)">${road(lt, 900)}${lay(1, carSide(60, 980, 1.0, lt, { face: { look: [1, -.3], mouth: 'smile', blink: blinkAt(lt, .7) } }) + bubble(640, 640, 'Lo chiamo **domani**', { fs: 40, think: true, tail: 'l', sc: pop(lt, 2.3) }) + `<g transform="translate(900 470)">${calendarWall(0, 0, .55, lt > 3.2 ? 20 : 19, u(lt, 3.0, 3.6))}</g>`)}</g>` : '';
        return `<defs><clipPath id="cT"><rect x="0" y="0" width="1080" height="${R2(lerp(1920, 1000, split))}"/></clipPath><clipPath id="cB"><polygon points="0,${R2(cy + 60)} 1080,${R2(cy - 60)} 1080,1920 0,1920"/></clipPath></defs>` + tit + `<g transform="translate(0 ${R2((1 - split) * 900)})">${com}</g>` + (split > 0 ? `<line x1="0" y1="${R2(cy + 60)}" x2="1080" y2="${R2(cy - 60)}" stroke="#fff" stroke-width="12"/>` : '');
      } },
    // 7 · intanto il caffè si raffredda: termometro che crolla, brina, fuori nevica
    { from: 23.1, to: 25.45, title: 'Intanto<br><b>si raffredda</b>',
      cam: [[0, 0, 40, 1.0, 0], [2.35, 0, 0, 1.3, 2]],
      draw: (lt) => {
        const c = u(lt, .1, 2.0, 'lin');
        return bar(lt, { sky: .3, cold: c > .5, snow: c }) + lay(.9, counter()) +
          lay(1, mug(520, 1200, .9, 1 - c, lt, clamp(c * 1.4 - .3)) + thermo(880, 1180, .8, 1 - c)) +
          lay(1.4, Array.from({ length: 18 }, (_, i) => { const yy = ((lt * 220 * (0.5 + hash(i))) + hash(i + 4) * 1900) % 1900; return `<circle cx="${R2(hash(i + 7) * 1080)}" cy="${R2(yy)}" r="${R2(6 + hash(i) * 10)}" fill="#fff" opacity="${R2(c * .8)}"/>`; }).join(''));
      } },
    // 8 · a sinistra il commerciale richiama speranzoso, a destra la cliente firma con un altro e risponde "abbiamo già scelto"
    { from: 25.45, to: 30.45, title: 'Quando richiami<br><b>è tardi</b>',
      cam: [[0, 0, 0, 1.0, 0], [5, 0, 0, 1.04, 0]],
      draw: (lt) => {
        const sad = u(lt, 3.3, 3.9), w = walk(lt, .8, 1 - sad), shake = u(lt, .3, 1.2);
        const left = `<g clip-path="url(#c8l)">${lay(.3, `<rect x="-200" y="-200" width="1000" height="1600" fill="${sad > .5 ? '#8f9db0' : '#9fd0f5'}"/><rect x="-200" y="1280" width="1000" height="900" fill="#c7b59b"/>${Array.from({ length: 4 }, (_, i) => `<rect x="${-120 + i * 170}" y="${700 - hash(i) * 200}" width="150" height="${600 + hash(i) * 200}" fill="${['#d9b48f', '#c99a7a', '#e3c9a8', '#b98a6a'][i]}"/>`).join('')}`)}${lay(1, person('com', lerp(180, 300, clamp(lt / 3.3)), 1330, .6, 1, { ...(sad > 0 ? { ha: [0, 0], ke: [0, 0] } : w), sa: [lerp(150, 40, sad), 10], se: [lerp(150, 20, sad), 14], lean: lerp(0, 10, sad), head: lerp(-4, 14, sad), mouth: sad > .5 ? 'sad' : 'smile', brow: lerp(.5, -1, sad), open: lt < 1.6 ? talk(lt) : 0, look: [1, lerp(0, 1, sad)] }, { R: 'phone' }))}${sad > .3 ? lay(1, `<g transform="translate(300 600)" opacity="${R2(sad)}"><ellipse cx="0" cy="0" rx="120" ry="60" fill="#7d8796"/><ellipse cx="70" cy="-30" rx="80" ry="56" fill="#8a94a3"/><ellipse cx="-70" cy="-10" rx="70" ry="46" fill="#8a94a3"/>${[0, 1, 2, 3].map(i => `<path d="M${-60 + i * 40} ${R2(70 + ((lt * 300 + i * 40) % 140))} l-6 22" stroke="#6aa6ff" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`) : ''}</g>`;
        const right = `<g clip-path="url(#c8r)"><g transform="translate(540 0)">${office(lt, { plantX: 520 })}${lay(1, person('cli', 150, 1330, .56, 1, { sa: [lerp(10, 80, shake), 150], se: [lerp(10, 20, shake) + Math.sin(lt * 14) * 6 * (shake < 1 ? 1 : 0), 120], mouth: 'smile', open: lt > 3.1 ? talk(lt) : 0, look: [1, 0], blink: blinkAt(lt) }, { L: 'phone' }) + person('cl2', 400, 1330, .56, -1, { sa: [lerp(10, 80, shake), 10], se: [lerp(10, 20, shake), 10], mouth: 'smile', look: [1, 0] }, { R: 'folder' }) + `<g transform="translate(270 1120) rotate(-4)"><rect x="-110" y="-70" width="220" height="140" rx="10" fill="#fff" filter="url(#ds)"/><text x="0" y="-20" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="26" fill="#0B1B33">CONTRATTO</text><path d="M-60 30 c20 -30 40 30 60 0 s40 -30 60 0" stroke="#2463a3" stroke-width="6" fill="none" opacity="${R2(u(lt, 1.2, 2))}"/></g>`)}</g>${lt > 3.0 ? bubble(800, 620, '«Abbiamo **già scelto**»', { fs: 36, sc: pop(lt, 3.1), tail: 'l' }) : ''}</g>`;
        return `<defs><clipPath id="c8l"><polygon points="0,0 580,0 500,1920 0,1920"/></clipPath><clipPath id="c8r"><polygon points="580,0 1080,0 1080,1920 500,1920"/></clipPath></defs>${left}${right}<line x1="580" y1="0" x2="500" y2="1920" stroke="#fff" stroke-width="14"/>`;
      } },
    // 9 · la bacheca dei preventivi in ufficio: uno si sta congelando, il titolare ci passa davanti al telefono e non lo vede
    { from: 30.45, to: 36.3, title: 'Mancava<br><b>un avviso</b>',
      cam: [[0, -260, 0, 1.0, 0], [3.0, 120, 0, 1.0, 0, 'lin'], [3.6, 120, -40, 1.3, 0, 'expo'], [5.85, 140, -60, 1.36, 0]],
      draw: (lt) => {
        const w = walk(lt, .9), x = lerp(-100, 1100, clamp(lt / 4.6)), fz = u(lt, 1.0, 3.6);
        let board = `<rect x="-280" y="420" width="1640" height="640" rx="20" fill="#c7a77a"/><rect x="-260" y="440" width="1600" height="600" rx="12" fill="#d8bd93"/>`;
        for (let i = 0; i < 10; i++) { const bx = -180 + (i % 5) * 320, by = 600 + Math.floor(i / 5) * 290, cold = i === 6;
          board += sheet(bx, by, .5, (hash(i) - .5) * 10, { age: cold ? fz * .4 : 0 }) + `<circle cx="${bx}" cy="${by - 104}" r="14" fill="#E5484D"/>`;
          if (cold) board += `<g opacity="${R2(fz)}"><rect x="${bx - 80}" y="${by - 110}" width="160" height="210" rx="10" fill="#bfe6ff" opacity=".55"/>${thermo(bx + 110, by + 60, .32, 1 - fz)}</g>`; }
        return office(lt, { wall: '#e9eef5', floor: '#c9d1da', plantX: -300 }) + lay(.8, board) +
          lay(1, person('tit', x, 1330 + w.bob, .78, 1, { ...w, sa: [150, w.sa[1]], se: [130, 26], head: -6, look: [1, -.2], open: talk(lt), mouth: 'smile' }, { R: 'phone' })) +
          (lt > 3.6 ? lay(.8, `<g transform="translate(780 890)"><circle r="${R2(170 + Math.sin(lt * 8) * 10)}" fill="none" stroke="#FF5E1A" stroke-width="12" stroke-dasharray="30 20" opacity="${R2(u(lt, 3.6, 4))}"/></g>`) + lay(1, bubble(560, 640, 'Nessuno **se ne accorge**', { fs: 40, sc: pop(lt, 3.8), tail: 'none' })) : '');
      } },
    // 10 · il sistema avvisa: card dell'avviso, il telefono del commerciale in macchina e quello del titolare vibrano
    { from: 36.3, to: 44.3, title: 'Il sistema<br><b class="g">ti avvisa</b>',
      cam: [[0, 0, 0, 1.15, 0], [2, 0, 0, 1.0, 0], [8, 0, -20, 1.06, 0]],
      draw: (lt) => {
        const ring = Math.sin(lt * 30) * 10 * (lt > .5 && lt < 1.6 ? 1 : 0), k1 = pop(lt, .3, .5), k2 = pop(lt, 1.8, .5), k3 = pop(lt, 3.4, .5);
        const card = (y, s, ic, col, t1, t2, rot) => navyCard(540, y, 920, 200, rot, `<rect x="-430" y="-70" width="140" height="140" rx="34" fill="${col}"/><g transform="translate(-360 0) scale(3.2)" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">${ic}</g><text x="-260" y="-12" font-family="Poppins" font-weight="800" font-size="44" fill="#0B1B33">${esc(t1)}</text><text x="-260" y="44" font-family="DM Sans" font-weight="500" font-size="34" fill="#6b7a90">${esc(t2)}</text>`).replace('<g transform', `<g style="opacity:${s > 0 ? 1 : 0}" transform`);
        const bell = '<path d="M-6 4V-1a6 6 0 0 1 12 0v5l2 2H-8z" transform="translate(0 -2)"/><path d="M-2 9h4"/>';
        let o = navyBg(lt) + lay(1, `<g transform="translate(0 ${R2((1 - k1) * 300)}) rotate(${R2(ring * .3)} 540 560)" opacity="${R2(clamp(k1))}">${card(560, k1, bell, '#FF5E1A', 'Preventivo fermo', 'Bianchi Srl · 7 giorni senza risposta', -2)}</g>`);
        // due telefoni che vibrano: commerciale in macchina (sx) e titolare (dx)
        const ph = (x, who, kk, txt) => `<g transform="translate(${x} ${R2(1060 + (1 - clamp(kk)) * 500)}) rotate(${R2(Math.sin(lt * 40) * 3 * (kk > 0 ? 1 : 0))})" opacity="${R2(clamp(kk))}">${phoneBig(0, 0, .9, `<rect x="-130" y="-200" width="260" height="140" rx="24" fill="#fff" filter="url(#ds)"/><rect x="-112" y="-182" width="50" height="50" rx="12" fill="#FF5E1A"/><text x="-50" y="-150" font-family="Poppins" font-weight="800" font-size="24" fill="#0B1B33">Avviso</text><text x="-112" y="-100" font-family="DM Sans" font-weight="700" font-size="24" fill="#3a4658">${esc(txt)}</text><g transform="translate(0 120) scale(.7)">${headOnly(who, { mouth: 'o', brow: 1, look: [0, -.5] })}</g>`)}</g>`;
        o += lay(1.05, ph(290, 'com', k2, 'Richiama Bianchi') + ph(790, 'tit', k3, 'Bianchi è fermo'));
        // prima che sia freddo: il termometro si ferma sull'arancione
        if (lt > 5.6) o += lay(1, `<g transform="translate(540 780)" opacity="${R2(u(lt, 5.6, 6))}"><rect x="-300" y="-60" width="600" height="120" rx="60" fill="#00B67A" filter="url(#ds)"/><text x="0" y="18" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="50" fill="#fff">✓ IN TEMPO</text></g>`);
        return o;
      } },
    // 11 · il commerciale richiama sicuro con la scheda cliente accanto, la cliente sorride: il caffè torna caldo
    { from: 44.3, to: 49.65, title: 'Nella scheda<br><b class="g">c\'è tutto</b>',
      cam: [[0, 140, 0, 1.05, 0], [5.35, 40, -20, 1.14, 0]],
      draw: (lt) => {
        const rows = [['Bisogno', 'Nuovo impianto'], ['Dubbio', 'Tempi di consegna'], ['Budget', '18.000 €'], ['Ultima visita', '18 dicembre']];
        let card = `<rect x="-300" y="-250" width="600" height="${110 + rows.length * 92}" rx="36" fill="#fff"/><circle cx="-220" cy="-190" r="40" fill="#002E5C"/><text x="-220" y="-178" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#fff">BS</text><text x="-160" y="-176" font-family="Poppins" font-weight="800" font-size="42" fill="#0B1B33">Bianchi Srl</text>`;
        rows.forEach(([k, v], i) => { const a = clamp((lt - .6 - i * .5) / .3); card += `<g opacity="${R2(a)}" transform="translate(${R2((1 - a) * 40)} 0)"><line x1="-270" x2="270" y1="${-130 + i * 92}" y2="${-130 + i * 92}" stroke="#eef1f5" stroke-width="3"/><text x="-260" y="${-78 + i * 92}" font-family="DM Sans" font-weight="500" font-size="32" fill="#6b7a90">${k}</text><text x="260" y="${-78 + i * 92}" text-anchor="end" font-family="DM Sans" font-weight="700" font-size="34" fill="#0B1B33">${v}</text></g>`; });
        return office(lt, { wall: '#e3ecf6', plantX: 1000 }) +
          lay(1, person('com', 300, 1340, .8, 1, { sa: [150, 12], se: [140, 16], open: talk(lt), mouth: 'smile', look: [1, -.3], head: Math.sin(lt * 2) * 3, blink: blinkAt(lt), lean: breathe(lt) }, { R: 'phone' })) +
          lay(1.05, `<g transform="translate(700 880) rotate(${R2(-3 + Math.sin(lt) * 1.5)})" filter="url(#ds)">${card}</g>`) +
          lay(1, lt > 3 ? `<g transform="translate(800 1250)" opacity="${R2(u(lt, 3, 3.4))}"><circle r="130" fill="#fff" filter="url(#ds)"/><g transform="translate(0 20) scale(.85)">${headOnly('cli', { mouth: 'big', look: [-1, 0], blink: blinkAt(lt, .4) })}</g></g>${mug(560, 1280, .45, 1, lt)}` : '');
      } },
    // 12 · chiusura: il titolare apre la cartella dei preventivi del mese scorso, i fogli si dispongono: pochi caldi, tanti in silenzio
    { from: 49.65, to: 57.4, title: 'Quanti preventivi<br><b>solo silenzio?</b>',
      cam: [[0, 0, 60, 1.25, 0], [1.2, 0, 40, 1.0, 0, 'expo'], [7.75, 0, 20, .94, 0]],
      draw: (lt) => {
        const open = u(lt, .3, 1.0, 'back');
        let sheets = '';
        for (let i = 0; i < 12; i++) { const k = clamp((lt - 1.0 - i * .12) / .5), e = E.back(k), tx = -425 + (i % 6) * 170, ty = 560 + Math.floor(i / 6) * 210;
          const hot = [1, 6, 9].includes(i);
          sheets += `<g opacity="${R2(clamp(k * 3))}" transform="translate(${R2(lerp(0, tx, e))} ${R2(lerp(1060, ty, e))})">${sheet(0, 0, .3, (hash(i) - .5) * 12, { heat: hot && lt > 3.3 ? 1 : 0, t: lt, age: hot ? 0 : .25 })}${lt > 3.4 ? `<g transform="translate(60 -60) scale(${R2(pop(lt, 3.4 + i * .06, .3))})"><circle r="34" fill="${hot ? '#00B67A' : '#9aa6b6'}"/><text y="12" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="36" fill="#fff">${hot ? '✓' : '?'}</text></g>` : ''}</g>`; }
        return office(lt, { wall: '#e9eef5', plantX: 1000 }) +
          lay(1, chair(540, 1450, 1) + person('tit', 540, 1450, .74, 1, { sit: 1, sa: [lt > 4 ? 165 : 90, 90], se: [lt > 4 ? 95 : 40, 40], head: lt > 4 ? -10 : 4, brow: lt > 4 ? -1 : 0, mouth: lt > 4 ? 'flat' : 'smile', look: [0, -1], blink: blinkAt(lt) }) + desk(540, 1290, 900) +
            `<g transform="translate(540 1260)"><rect x="-150" y="-16" width="300" height="30" rx="8" fill="#d99a26"/><g transform="rotate(${R2(-open * 70)} -150 -16)"><rect x="-150" y="-22" width="300" height="20" rx="8" fill="#f2b33d"/></g><text x="0" y="60" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="#fff">PREVENTIVI NOVEMBRE</text></g>`) +
          lay(1.02, `<g transform="translate(540 0)">${sheets}</g>`);
      } },
  ],
};
