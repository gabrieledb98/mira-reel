// Libreria comune delle scene disegnate: ambienti e oggetti riusabili, caricata da scena.html prima del copione.
// Ogni scena li compone in modo diverso; quello che la voce nomina si disegna nel copione se qui non c'è.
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


// ───────── altri oggetti condivisi ─────────
function clockWall(x, y, s, hours, o = {}) {
  // orologio da muro: hours = ore decimali (9.5 = 9:30)
  const m = (hours % 1) * 360, h = (hours % 12) / 12 * 360;
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="120" fill="#fff" filter="url(#ds)"/><circle r="106" fill="none" stroke="${o.col || '#0B1B33'}" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<rect x="-4" y="-96" width="8" height="${i % 3 ? 12 : 22}" rx="3" fill="#0B1B33" transform="rotate(${i * 30})"/>`).join('')}<rect x="-7" y="-58" width="14" height="64" rx="7" fill="#0B1B33" transform="rotate(${R2(h)})"/><rect x="-5" y="-86" width="10" height="92" rx="5" fill="${o.col || '#E5484D'}" transform="rotate(${R2(m)})"/><circle r="12" fill="#0B1B33"/></g>`;
}
function voiceNote(x, y, s, lt, o = {}) {
  // vocale WhatsApp: fumetto verde con onda che si anima
  const bars = Array.from({ length: 22 }, (_, i) => { const h = 14 + Math.abs(Math.sin(i * 1.7 + lt * 9)) * 46 * (o.play === false ? .4 : 1); return `<rect x="${-120 + i * 15}" y="${R2(-h / 2)}" width="9" height="${R2(h)}" rx="4" fill="#2b7a5c"/>`; }).join('');
  return `<g transform="translate(${R2(x)} ${R2(y)}) scale(${R2(s)})" filter="url(#ds)"><path d="M-260 -70 H230 a30 30 0 0 1 30 30 V40 a30 30 0 0 1 -30 30 H-230 a30 30 0 0 1 -30 -30Z" fill="#d9fdd3"/><circle cx="-190" cy="0" r="46" fill="#00B67A"/><path d="M-204 -22 L-170 0 L-204 22Z" fill="#fff"/>${bars.replace(/x="(-?\d+)"/g, (m, v) => `x="${+v + 0}"`)}<text x="200" y="60" text-anchor="end" font-family="DM Sans" font-weight="700" font-size="24" fill="#2b7a5c">${o.dur || '0:42'}</text></g>`;
}
function infoCard(x, y, s, rot, head, rows, lt, t0 = 0, o = {}) {
  // scheda o agenda: intestazione e righe che entrano una alla volta
  const hgt = 120 + rows.length * 92;
  let g = `<rect x="-330" y="${-hgt / 2}" width="660" height="${hgt}" rx="38" fill="#fff"/><circle cx="-250" cy="${-hgt / 2 + 62}" r="40" fill="${o.col || '#002E5C'}"/><text x="-250" y="${-hgt / 2 + 74}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#fff">${esc(o.av || 'BS')}</text><text x="-190" y="${-hgt / 2 + 76}" font-family="Poppins" font-weight="800" font-size="42" fill="#0B1B33">${esc(head)}</text>`;
  rows.forEach(([k, v], i) => { const a = clamp((lt - t0 - i * .45) / .3), yy = -hgt / 2 + 120 + i * 92; g += `<g opacity="${R2(a)}" transform="translate(${R2((1 - a) * 40)} 0)"><line x1="-300" x2="300" y1="${yy}" y2="${yy}" stroke="#eef1f5" stroke-width="3"/><text x="-290" y="${yy + 56}" font-family="DM Sans" font-weight="500" font-size="32" fill="#6b7a90">${esc(k)}</text><text x="290" y="${yy + 56}" text-anchor="end" font-family="DM Sans" font-weight="700" font-size="34" fill="${o.vcol || '#0B1B33'}">${esc(v)}</text></g>`; });
  return `<g transform="translate(${R2(x)} ${R2(y)}) rotate(${R2(rot)}) scale(${R2(s)})" filter="url(#ds)">${g}</g>`;
}
function meetingRoom(lt, o = {}) {
  // sala riunioni: parete, lavagna o schermo, finestra
  return lay(.25, `<rect x="-400" y="-200" width="1900" height="2400" fill="${o.wall || '#e6ebf1'}"/><rect x="-400" y="1060" width="1900" height="1200" fill="${o.floor || '#b9c2cc'}"/>
    <rect x="780" y="380" width="420" height="560" rx="12" fill="#5d6b7d"/><rect x="796" y="396" width="388" height="528" rx="6" fill="${o.sera ? '#22355c' : '#bfe0fb'}"/>
    <g transform="translate(200 0)"><rect x="-200" y="440" width="780" height="480" rx="16" fill="${o.screen ? '#0B1B33' : '#fff'}" filter="url(#ds)"/><g transform="translate(0 0) scale(.95)" transform-origin="190 680">${o.board || ''}</g></g>`);
}
function table(x, y, w) {
  return `<g transform="translate(${x} ${y})"><path d="M${-w / 2} 0 H${w / 2} L${w / 2 + 60} 70 H${-w / 2 - 60}Z" fill="url(#woodT)"/><rect x="${-w / 2 - 60}" y="70" width="${w + 120}" height="30" fill="#7c4a2a"/><rect x="${-w / 2}" y="100" width="24" height="260" fill="#5e3820"/><rect x="${w / 2 - 24}" y="100" width="24" height="260" fill="#5e3820"/></g>`;
}
function cabinet(x, y, s, open, o = {}) {
  // schedario: cassetto che si apre (open 0..1), vuoto o pieno
  const d = open * 160;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-520" width="300" height="520" rx="14" fill="#8a96a6" filter="url(#ds)"/>${[0, 1, 2].map(i => `<rect x="-130" y="${-500 + i * 168}" width="260" height="150" rx="10" fill="#a7b2c0"/><rect x="-40" y="${-440 + i * 168}" width="80" height="18" rx="9" fill="#5d6878"/>`).join('')}
    <g transform="translate(0 ${R2(d * .3)})"><rect x="-140" y="${-500 + 168}" width="280" height="${R2(150 + d * .2)}" rx="10" fill="#c3ccd8"/><rect x="-120" y="${-480 + 168}" width="240" height="40" rx="6" fill="#fff"/><text x="0" y="${-450 + 168}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#0B1B33">${esc(o.label || 'CLIENTI')}</text>${o.full ? [0, 1, 2, 3, 4].map(i => `<rect x="${-110 + i * 46}" y="${-420 + 168 - d * .2}" width="38" height="90" rx="6" fill="${['#f2b33d', '#3d7ec9', '#00B67A', '#E5484D', '#9b6ad6'][i]}"/>`).join('') : ''}</g></g>`;
}
function puzzle(x, y, s, k, lt) {
  // pezzi di puzzle che cercano di ricomporsi (memoria)
  const pc = (i) => { const a = i * 1.9 + lt, dx = (1 - k) * Math.cos(a) * 140, dy = (1 - k) * Math.sin(a) * 110, gx = (i % 2) * 110 - 55, gy = Math.floor(i / 2) * 110 - 55;
    return `<g transform="translate(${R2(gx + dx)} ${R2(gy + dy)}) rotate(${R2((1 - k) * (i * 40 - 60))})"><path d="M-50 -50 H-12 a14 14 0 1 1 24 0 H50 V-12 a14 14 0 1 1 0 24 V50 H-50Z" fill="${['#FF5E1A', '#3d7ec9', '#00B67A', '#f2b33d'][i]}" stroke="#fff" stroke-width="4"/></g>`; };
  return `<g transform="translate(${x} ${y}) scale(${s})">${[0, 1, 2, 3].map(pc).join('')}</g>`;
}
function cantiere(lt, o = {}) {
  // cantiere: gru con gancio che oscilla, palazzo in costruzione con ponteggi, recinzione
  const sw = Math.sin(lt * 1.6) * 6, n = o.sera ? 1 : 0;
  return lay(.15, `<rect x="-600" y="-400" width="2400" height="2800" fill="${n ? '#2a3a63' : '#8cc8f3'}"/>${n ? '' : `<circle cx="880" cy="420" r="70" fill="#ffd45a"/>`}`) +
    lay(.4, `<g transform="translate(160 0)"><rect x="-20" y="300" width="40" height="1000" fill="#f2b33d"/>${Array.from({ length: 12 }, (_, i) => `<path d="M-20 ${320 + i * 80} L20 ${400 + i * 80} M20 ${320 + i * 80} L-20 ${400 + i * 80}" stroke="#d99a26" stroke-width="6"/>`).join('')}<rect x="-140" y="280" width="900" height="36" fill="#f2b33d"/><rect x="-140" y="250" width="120" height="70" fill="#d99a26"/>
      <g transform="translate(560 316) rotate(${R2(sw)})"><path d="M0 0 V360" stroke="#333" stroke-width="5"/><path d="M-18 360 h36 v20 q0 30 -30 30" stroke="#333" stroke-width="10" fill="none"/>${o.trave ? `<rect x="-120" y="400" width="240" height="30" fill="#c5410c"/>` : ''}</g></g>`) +
    lay(.7, `<rect x="420" y="620" width="560" height="700" fill="#cfd8e3"/>${Array.from({ length: 4 }, (_, i) => `<rect x="420" y="${620 + i * 175}" width="560" height="14" fill="#9aa6b6"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<rect x="${420 + i * 140}" y="620" width="12" height="700" fill="#9aa6b6"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<rect x="${460 + (i % 3) * 170}" y="${680 + Math.floor(i / 3) * 175}" width="90" height="100" rx="6" fill="${n ? '#ffd45a' : '#7d93b0'}" opacity=".7"/>`).join('')}`) +
    lay(.9, `<rect x="-600" y="1240" width="2400" height="900" fill="#b08d62"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${-600 + i * 180}" y="1080" width="170" height="170" fill="${i % 2 ? '#f2f2f2' : '#E5484D'}" opacity=".95"/>`).join('')}<rect x="-600" y="1070" width="2400" height="16" fill="#555"/>`);
}
function signBoard(x, y, s, txt, o = {}) {
  // cartello del cantiere: "FINE LAVORI" + mese
  return `<g transform="translate(${R2(x)} ${R2(y)}) scale(${R2(s)}) rotate(${R2(o.rot || 0)})"><rect x="-14" y="0" width="28" height="360" fill="#6b4a2a"/><rect x="-300" y="-230" width="600" height="250" rx="16" fill="${o.col || '#fff'}" stroke="#0B1B33" stroke-width="10" filter="url(#ds)"/><text x="0" y="-150" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="50" fill="#0B1B33">${esc(o.head || 'FINE LAVORI')}</text><text x="0" y="-40" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="96" fill="${o.tcol || '#FF5E1A'}">${esc(txt)}</text></g>`;
}
function chat(x, y, s, msgs, lt, t0 = 0) {
  // telefono con messaggi WhatsApp scritti di persona
  let g = `<rect x="-140" y="-290" width="280" height="70" fill="#075e54"/><text x="-110" y="-244" font-family="Poppins" font-weight="700" font-size="26" fill="#fff">${esc(msgs.who || 'Bianchi Srl')}</text>`;
  msgs.list.forEach((m, i) => { const a = clamp((lt - t0 - i * .8) / .3); g += `<g opacity="${R2(a)}" transform="translate(0 ${R2((1 - a) * 30)})"><rect x="${m.me ? -60 : -130}" y="${-190 + i * 140}" width="190" height="${m.h || 110}" rx="18" fill="${m.me ? '#d9fdd3' : '#fff'}" filter="url(#ds)"/>${m.t.split('\n').map((l, j) => `<text x="${m.me ? -46 : -116}" y="${-152 + i * 140 + j * 32}" font-family="DM Sans" font-weight="700" font-size="24" fill="#0B1B33">${esc(l)}</text>`).join('')}</g>`; });
  return phoneBig(x, y, s, g);
}
function kitchen(lt, o = {}) {
  // cucina di ristorante: piastrelle, cappa, mensole con pentole, lavello o fornelli
  const n = o.sera ? 1 : 0;
  return lay(.25, `<rect x="-400" y="-200" width="1900" height="2400" fill="${n ? '#c9d3dc' : '#e9eff4'}"/>${Array.from({ length: 13 * 10 }, (_, i) => `<rect x="${-400 + (i % 13) * 150}" y="${200 + Math.floor(i / 13) * 100}" width="146" height="96" fill="${n ? '#d6dee6' : '#f6f9fb'}"/>`).join('')}
    <rect x="-400" y="300" width="1900" height="20" fill="#9aa6b6"/>${[[60, '#c5410c'], [220, '#7a8a9e'], [380, '#c5410c'], [700, '#7a8a9e'], [860, '#c5410c']].map(([x, c]) => `<g transform="translate(${x} 290)"><rect x="-56" y="-70" width="112" height="70" rx="10" fill="${c}"/><rect x="-70" y="-78" width="140" height="14" rx="7" fill="#555"/></g>`).join('')}
    <rect x="-400" y="1180" width="1900" height="1100" fill="${n ? '#6d7886' : '#8f9aa8'}"/>`) +
    lay(.7, `<rect x="-200" y="1000" width="1500" height="200" fill="#c2ccd6"/><rect x="-200" y="990" width="1500" height="24" fill="#e6ecf1"/>` + (o.stove ? `<g transform="translate(${o.stove} 980)">${[-120, 120].map(x => `<g transform="translate(${x} 0)">${[0, 1, 2].map(i => `<path d="M${-30 + i * 30} 0 q-14 -${40 + Math.sin(lt * 20 + i) * 14} 0 -${70 + Math.sin(lt * 17 + i * 2) * 20} q14 30 0 70z" fill="${i === 1 ? '#ffd45a' : '#FF5E1A'}"/>`).join('')}</g>`).join('')}</g>` : '') +
      (o.sink ? `<g transform="translate(${o.sink} 1000)"><rect x="-200" y="-10" width="400" height="60" rx="10" fill="#9aa6b6"/><path d="M60 -10 V-170 H-10 V-130" stroke="#7a8a9e" stroke-width="22" fill="none" stroke-linecap="round"/>${Array.from({ length: 7 }, (_, i) => { const ph = (lt * .7 + i / 7) % 1; return `<circle cx="${-150 + i * 50 + Math.sin(lt * 3 + i) * 10}" cy="${-10 - ph * 90}" r="${12 + i % 3 * 6}" fill="#fff" opacity="${R2(.8 - ph * .8)}" stroke="#bfe0fb" stroke-width="3"/>`; }).join('')}</g>` : ''));
}
function plates(x, y, s, n, o = {}) {
  // pila di piatti sporchi (o.clean: puliti)
  let g = `<g transform="translate(${R2(x)} ${R2(y)}) scale(${s})">`;
  for (let i = 0; i < n; i++) g += `<g transform="translate(${R2(Math.sin(i * 2.3) * 8)} ${-i * 22})"><ellipse cx="0" cy="0" rx="120" ry="24" fill="#d5dce4"/><ellipse cx="0" cy="-6" rx="120" ry="22" fill="#fff"/><ellipse cx="0" cy="-6" rx="70" ry="12" fill="${o.clean ? '#eef3f8' : '#e0c59a'}"/>${o.clean ? '' : `<circle cx="${-20 + (i * 37) % 50}" cy="-8" r="8" fill="#b5651d"/>`}</g>`;
  return g + `</g>`;
}
function stars(x, y, s, lt) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${[-1, 0, 1].map((k, i) => `<path transform="translate(${k * 90} ${Math.abs(k) * 20}) scale(${R2(pop(lt, .2 + i * .2))}) rotate(${R2(Math.sin(lt * 2 + i) * 8)})" d="M0 -40 L12 -12 L42 -12 L18 6 L26 36 L0 18 L-26 36 L-18 6 L-42 -12 L-12 -12Z" fill="#ffd45a" stroke="#c9a227" stroke-width="4"/>`).join('')}</g>`;
}
function homeRoom(lt) {
  // salotto di sera: finestra con la luna, lampada, divano
  return lay(.25, `<rect x="-400" y="-200" width="1900" height="2400" fill="#3b3f5c"/><rect x="560" y="320" width="460" height="560" rx="10" fill="#1b2340"/><circle cx="900" cy="440" r="50" fill="#f3efd2"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${600 + hash(i) * 400}" cy="${360 + hash(i + 9) * 480}" r="3" fill="#fff" opacity="${R2(.4 + .6 * Math.abs(Math.sin(lt * 2 + i)))}"/>`).join('')}<rect x="780" y="320" width="14" height="560" fill="#5d6b7d"/><rect x="560" y="590" width="460" height="14" fill="#5d6b7d"/>
    <rect x="-400" y="1100" width="1900" height="1100" fill="#5a4a46"/>`) +
    lay(.6, `<g transform="translate(130 1100)"><rect x="-6" y="-560" width="12" height="560" fill="#2a2a33"/><path d="M-90 -560 L90 -560 L60 -680 L-60 -680Z" fill="#ffe08a"/><ellipse cx="0" cy="-470" rx="200" ry="120" fill="#ffd45a" opacity=".18" filter="url(#soft)"/></g>`);
}
