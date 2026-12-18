// 49 · La riunione senza cartelle (linea A, P1, passaggi Vocale e Scheda). Scene disegnate, voce e tempi invariati.
window.REEL = {
  dur: 51.6,
  caps: [
    ...seg('Immagina un *medico* / che ti visita | senza *cartella* clinica / e ti chiede:', 0.0, 3.84),
    ...seg('«Cosa le avevo dato / l\'altra *volta*?»', 4.24, 6.08),
    ...seg('*Cambieresti* medico.', 6.32, 7.84),
    ...seg('Eppure nelle riunioni / *commerciali* del lunedì | succede / proprio *questo*.', 7.92, 12.24),
    ...seg('«Il cliente *Bianchi* / a che punto è?»', 12.28, 14.35),
    ...seg('«Mah, l\'ho sentito / un paio di *settimane* fa, | credo che…»', 14.37, 18.36),
    ...seg('Ogni *trattativa* / si ricostruisce a memoria.', 18.40, 21.16),
    ...seg('Ogni *settimana*.', 21.20, 22.56),
    ...seg('Per ogni *commerciale*.', 22.64, 24.16),
    ...seg('La riunione da mezz\'ora / ne dura *due*.', 24.24, 26.48),
    ...seg('E alla fine nessuno / ha *deciso* niente.', 26.52, 29.20),
    ...seg('Il problema / non sono i *commerciali*.', 29.28, 31.44),
    ...seg('Mancano le *cartelle*.', 31.52, 33.12),
    ...seg('Con un *vocale* / dopo ogni visita, | ogni cliente / ha la sua *scheda*:', 33.20, 36.88),
    ...seg('cosa *vuole*, / quanto vale, | cosa succede dopo / e *quando*.', 37.00, 40.80),
    ...seg('Il lunedì / apri le *schede* | e parli solo di quello / che va *deciso*.', 40.88, 45.12),
    ...seg('Nell\'ultima riunione / *commerciale*, | quanti *minuti* / avete passato | solo a ricostruire / a che punto eravate?', 45.16, 51.12),
  ],
  scenes: [
    // 1 · lo studio del medico: il paziente si siede, il medico cerca la cartella e lo schedario è vuoto
    { from: 0, to: 4.1, title: 'La riunione<br><b>senza cartelle</b>', titleAt: 0,
      cam: [[0, -120, 20, 1.2, 0], [2.0, 0, 0, 1.0, 0], [2.6, 180, -20, 1.2, 0, 'expo'], [4.1, 200, -30, 1.24, 0]],
      draw: (lt) => {
        const op = u(lt, 2.2, 2.9, 'back');
        return office(lt, { wall: '#e8f2f0', floor: '#cfd8d6', plantX: -200 }) +
          lay(.7, `<rect x="-160" y="420" width="360" height="300" rx="20" fill="#fff" filter="url(#ds)"/><path d="M-30 520 h100 M20 470 v100" stroke="#E5484D" stroke-width="34" stroke-linecap="round"/>`) +
          lay(1, chair(700, 1310, -1) + person('cl2', 700, 1310, .72, -1, { sit: 1, sa: [40, 30], se: [60, 40], mouth: 'smile', look: [1, 0], blink: blinkAt(lt, .5) }) +
            person('doc', 300, 1310, .76, 1, lt < 2.1 ? { sa: [30, 10], se: [40, 10], open: talk(lt), mouth: 'smile', look: [1, 0], blink: blinkAt(lt) } : { sa: [80, 10], se: [20, 10], head: 8, look: [1, .6], brow: 1, mouth: 'o' }) +
            cabinet(470, 1310, .8, op) + (lt > 2.9 ? `<text x="470" y="900" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="60" fill="#9aa6b6" opacity="${R2(u(lt, 2.9, 3.2))}">VUOTO</text>` : ''));
      } },
    // 2 · "cosa le avevo dato l'altra volta?": il paziente si alza ed esce
    { from: 4.1, to: 7.9, title: 'Nessuna<br><b>cartella</b>',
      cam: [[0, 60, -20, 1.15, 0], [3.8, -40, 0, 1.02, 0]],
      draw: (lt) => {
        const up = u(lt, 2.1, 2.6), w = walk(lt, 1), out = clamp((lt - 2.6) / 1.2);
        return office(lt, { wall: '#e8f2f0', floor: '#cfd8d6', plantX: -200 }) +
          lay(.6, `<rect x="900" y="560" width="260" height="520" rx="10" fill="#8a5a36"/><rect x="${R2(910 + out * 0)}" y="570" width="${R2(240 - out * 160)}" height="500" rx="6" fill="#b9774a"/><circle cx="${R2(1110 - out * 160)}" cy="820" r="14" fill="#f2b33d"/>`) +
          lay(1, chair(640, 1310, -1) +
            (lt < 2.1 ? person('cl2', 640, 1310, .72, -1, { sit: 1, sa: [40, 30], se: [60, 40], mouth: 'flat', brow: -1, look: [1, 0] }) :
              person('cl2', lerp(640, 1180, out), 1310 + (out > 0 ? w.bob : 0), .72, 1, out > 0 ? { ...w, mouth: 'flat', brow: -1 } : { sit: 1 - up, mouth: 'flat', brow: -1 })) +
            person('doc', 280, 1310, .76, 1, { sa: [160, 10], se: [130, 10], head: -6, look: [1, -.4], brow: -1, open: lt < 2.0 ? talk(lt) : 0, mouth: 'o' })) +
          lay(1, bubble(440, 600, 'Cosa le avevo **dato**?', { fs: 42, sc: pop(lt, .15), tail: 'l' }) + (lt > 2.3 ? bubble(780, 820, '**Cambio** medico', { fs: 40, sc: pop(lt, 2.3), tail: 'r' }) : ''));
      } },
    // 3 · lunedì, riunione commerciale: il titolare a capotavola, tre commerciali
    { from: 7.9, to: 12.3, title: 'Lunedì mattina<br><b>riunione</b>',
      cam: [[0, 0, 60, 1.25, 0], [1.0, 0, 0, 1.0, 0, 'expo'], [4.4, 40, -20, 1.08, 0]],
      draw: (lt) => meetingRoom(lt, { board: `<text x="190" y="560" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="#0B1B33">RIUNIONE COMMERCIALE</text><text x="190" y="650" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="#FF5E1A">LUNEDÌ 9:00</text>${['Bianchi', 'Rossi', 'Verdi'].map((n, i) => `<text x="-160" y="${740 + i * 56}" font-family="DM Sans" font-weight="700" font-size="40" fill="#6b7a90">• ${n} ?</text>`).join('')}` }) +
        lay(1, person('com', 140, 1300, .62, 1, { sit: 1, sa: [50, 20], se: [50, 20], blink: blinkAt(lt), look: [1, 0] }) + person('cli', 390, 1300, .62, 1, { sit: 1, sa: [50, 20], se: [50, 20], blink: blinkAt(lt, 1), mouth: 'flat' }) +
          person('tit', 900, 1300, .7, -1, { sa: [lt > 2 ? 120 : 30, 10], se: [10, 10], open: talk(lt), look: [1, 0], blink: blinkAt(lt, 2) }) + table(420, 1180, 640) +
          `<g transform="translate(260 1150)">${mug(0, 0, .25, 1, lt)}</g><g transform="translate(560 1150)">${mug(0, 0, .25, 1, lt + 1)}</g>`) },
    // 4 · "Bianchi a che punto è?": il commerciale cerca di ricordare, nella nuvola solo nebbia e date sbagliate
    { from: 12.3, to: 18.4, title: 'A che punto<br><b>è Bianchi?</b>',
      cam: [[0, 200, 0, 1.0, 0], [2.0, 200, 0, 1.0, 0], [2.6, -160, -60, 1.3, 0, 'expo'], [6.1, -180, -80, 1.36, 0]],
      draw: (lt) => {
        const q = lt > 2.1;
        return meetingRoom(lt, { board: `<text x="190" y="640" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="90" fill="#E5484D">BIANCHI ?</text>` }) +
          lay(1, person('com', 200, 1300, .7, 1, q ? { sit: 1, sa: [160, 20], se: [140, 20], head: 10, look: [0, -1], brow: -1, mouth: 'flat', open: lt > 2.2 && lt < 5.9 ? talk(lt) * .7 : 0 } : { sit: 1, sa: [50, 20], se: [50, 20], look: [1, 0], brow: 1, mouth: 'o' }) +
            person('tit', 860, 1300, .72, -1, { sa: [lt < 2 ? 100 : 30, 10], se: [lt < 2 ? 0 : 20, 10], open: lt < 2 ? talk(lt) : 0, look: [1, 0], brow: lt > 3 ? -1 : 0, mouth: lt > 3 ? 'flat' : 'smile' }) + table(520, 1180, 600)) +
          lay(1, lt < 2.1 ? bubble(700, 600, 'Bianchi a che **punto** è?', { fs: 40, sc: pop(lt, .1), tail: 'r' }) :
            `<g transform="translate(260 560)">${bubble(0, 0, '', { w: 460, fs: 150, think: true, tail: 'l', sc: pop(lt, 2.2) })}<g opacity="${R2(u(lt, 2.4, 2.8))}"><text x="-120" y="20" font-family="Poppins" font-weight="800" font-size="56" fill="#9aa6b6" transform="rotate(-8)">2 sett.?</text><text x="60" y="40" font-family="Poppins" font-weight="800" font-size="64" fill="#E5484D">?</text><text x="130" y="-10" font-family="Poppins" font-weight="800" font-size="44" fill="#9aa6b6">3?</text></g></g>`);
      } },
    // 5 · ogni trattativa si ricostruisce a memoria: pezzi di puzzle che non combaciano, per ogni settimana, per ogni commerciale
    { from: 18.4, to: 24.2, title: 'Ogni trattativa<br><b>a memoria</b>',
      cam: [[0, 0, 0, 1.25, 0], [2.8, 0, 0, 1.0, 0], [5.8, 0, 20, .94, 0]],
      draw: (lt) => {
        const many = u(lt, 4.2, 4.8);
        const one = (x, s, ph) => `<g transform="translate(${x} 0)">${person('com', 0, 1320, s, 1, { sa: [165, 20], se: [100, 20], head: 6 + Math.sin(lt * 2 + ph) * 4, look: [0, -1], brow: -1, mouth: 'flat', blink: blinkAt(lt, ph) })}${puzzle(40, 1320 - 1050 * s, s * 1.1, .35 + .2 * Math.sin(lt * 1.3 + ph), lt + ph)}</g>`;
        return navyBg(lt) + lay(.6, `${calendarWall(880, 560, .6, 1 + Math.floor(clamp((lt - 2.7) / 1.4) * 3) * 7, 0)}`.replace('DICEMBRE', 'LUNEDÌ')) +
          lay(1, many < .01 ? one(540, .85, 0) : `<g opacity="${R2(1 - many * .0)}">${one(lerp(540, 540, many), lerp(.85, .62, many), 0)}${one(lerp(540, 200, many), .62, 2)}${one(lerp(540, 880, many), .62, 4)}</g>`);
      } },
    // 6 · la riunione da mezz'ora ne dura due: l'orologio corre, le persone crollano, nessuna decisione
    { from: 24.2, to: 29.3, title: 'Da mezz\'ora<br><b>a due ore</b>',
      cam: [[0, 0, -60, 1.2, 0], [2.2, 0, 0, 1.0, 0], [5.1, 0, 20, 1.06, 0]],
      draw: (lt) => {
        const tired = u(lt, .4, 2.6), h = 9 + clamp(lt / 2.4) * 2;
        return meetingRoom(lt, { board: `<text x="190" y="560" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="50" fill="#0B1B33">DECISIONI PRESE</text><rect x="-120" y="620" width="620" height="6" fill="#c9d2de"/><text x="190" y="760" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="120" fill="#E5484D" opacity="${R2(u(lt, 2.4, 2.8))}">0</text>` }) +
          lay(.7, clockWall(930, 560, .9, h)) +
          lay(1, person('com', 140, 1300, .62, 1, { sit: 1, lean: tired * 14, head: tired * 18, sa: [50, 20], se: [50, 20], blink: tired > .7 ? 1 : blinkAt(lt), mouth: 'flat' }) +
            person('cli', 390, 1300, .62, 1, { sit: 1, sa: [lerp(50, 165, tired), 20], se: [lerp(50, 120, tired), 20], open: tired > .5 ? clamp(Math.sin(lt * 2)) : 0, mouth: 'o', blink: tired > .5 ? 1 : 0 }) +
            person('tit', 880, 1300, .7, -1, { sa: [120 + Math.sin(lt * 5) * 20, 10], se: [10, 10], open: talk(lt), brow: -1 }) + table(420, 1180, 640) +
            Array.from({ length: 1 + Math.floor(tired * 5) }, (_, i) => `<g transform="translate(${200 + i * 90} 1150)">${mug(0, 0, .22, 0, lt)}</g>`).join(''));
      } },
    // 7 · il problema non sono i commerciali: mancano le cartelle. Lo schedario dei clienti si apre ed è vuoto
    { from: 29.3, to: 33.2, title: 'Mancano<br><b>le cartelle</b>',
      cam: [[0, -100, 0, 1.05, 0], [3.9, 60, -20, 1.2, 0]],
      draw: (lt) => office(lt, { wall: '#e9eef5', plantX: 1000 }) +
        lay(1, person('com', 260, 1330, .78, 1, lt < 2.2 ? { sa: [70, 70], se: [60, 60], mouth: 'smile', look: [1, 0], brow: 1, blink: blinkAt(lt) } : { sa: [40, 40], se: [10, 10], look: [1, .3], mouth: 'flat', brow: 1 }) +
          cabinet(720, 1330, 1.0, u(lt, 2.2, 2.9, 'back'), { label: 'SCHEDE CLIENTI' }) +
          (lt > 2.9 ? Array.from({ length: 6 }, (_, i) => `<circle cx="${R2(640 + hash(i) * 160 + Math.sin(lt * 2 + i) * 10)}" cy="${R2(820 - ((lt - 2.9) * 60 + hash(i + 3) * 80))}" r="${R2(4 + hash(i) * 5)}" fill="#c9d2de"/>`).join('') : '')) +
        lay(1, lt < 2.2 ? bubble(300, 700, 'Non è **colpa** loro', { fs: 40, sc: pop(lt, .2), tail: 'l' }) : '') },
    // 8 · dopo la visita il commerciale esce e manda un vocale: il fumetto verde vola via
    { from: 33.2, to: 36.95, title: 'Dopo ogni visita<br><b class="g">un vocale</b>',
      cam: [[0, 60, 0, 1.0, 0], [3.75, -40, -20, 1.12, 0]],
      draw: (lt) => {
        const w = walk(lt, .9), x = lerp(120, 380, clamp(lt / 1.5)), stop = lt > 1.5;
        return road(lt * 0, 0, { sky: '#a9d6f7' }) +
          lay(.5, `<rect x="560" y="500" width="520" height="760" fill="#cfd8e3"/><rect x="580" y="520" width="480" height="60" fill="#002E5C"/><text x="820" y="562" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="34" fill="#fff">BIANCHI SRL</text><rect x="760" y="1000" width="140" height="260" fill="#5d6b7d"/>`) +
          lay(1, person('com', x, 1310 + (stop ? 0 : w.bob), .8, 1, stop ? { sa: [160, 10], se: [150, 14], head: -4, open: talk(lt), look: [1, -.4], mouth: 'smile' } : { ...w }, { R: 'phone', L: stop ? 'bag' : 'bag' })) +
          (stop ? lay(1.05, voiceNote(lerp(560, 640, u(lt, 1.6, 2.2)), lerp(900, 700, u(lt, 1.6, 2.2)), pop(lt, 1.6) * .95, lt)) : '');
      } },
    // 9 · ogni cliente ha la sua scheda: cosa vuole, quanto vale, cosa succede dopo e quando
    { from: 36.95, to: 40.85, title: 'Ogni cliente<br><b class="g">la sua scheda</b>',
      cam: [[0, 0, 0, 1.15, 0], [1.2, 0, 0, 1.0, 0], [3.9, 0, -20, 1.04, 0]],
      draw: (lt) => navyBg(lt) + lay(1, voiceNote(540, 520, .8 * (1 - u(lt, 0, .6)), lt) +
        infoCard(540, 900, 1.12 * pop(lt, .2, .5), -2 + Math.sin(lt) * 1.5, 'Bianchi Srl', [['Cosa vuole', 'Nuovo impianto'], ['Quanto vale', '18.000 €'], ['Prossimo passo', 'Sopralluogo'], ['Quando', 'Giovedì 10:00']], lt, .5)) },
    // 10 · il lunedì si aprono le schede: schermo in sala riunioni, si decide
    { from: 40.85, to: 45.15, title: 'Il lunedì<br><b class="g">apri le schede</b>',
      cam: [[0, -60, 0, 1.05, 0], [4.3, 40, -20, 1.12, 0]],
      draw: (lt) => meetingRoom(lt, { screen: true, board: [['Bianchi', 'Sopralluogo gio.', '#00B67A'], ['Rossi', 'Offerta da mandare', '#f2b33d'], ['Verdi', 'Fermo da 12 giorni', '#E5484D']].map(([n, v, c], i) => `<g opacity="${R2(clamp((lt - .3 - i * .4) / .3))}"><rect x="-180" y="${480 + i * 140}" width="740" height="112" rx="20" fill="#fff"/><circle cx="-120" cy="${536 + i * 140}" r="26" fill="${c}"/><text x="-74" y="${550 + i * 140}" font-family="Poppins" font-weight="800" font-size="40" fill="#0B1B33">${n}</text><text x="530" y="${550 + i * 140}" text-anchor="end" font-family="DM Sans" font-weight="700" font-size="34" fill="#6b7a90">${v}</text></g>`).join('') }) +
        lay(1, person('com', 140, 1300, .62, 1, { sit: 1, sa: [60, 20], se: [50, 20], mouth: 'smile', look: [1, -.4], head: Math.sin(lt * 3) * 4, blink: blinkAt(lt) }) + person('cli', 390, 1300, .62, 1, { sit: 1, sa: [50, 20], se: [50, 20], mouth: 'smile', look: [1, -.4], blink: blinkAt(lt, 1) }) +
          person('tit', 880, 1300, .7, -1, { sa: [150, 10], se: [-10, 10], open: talk(lt), mouth: 'smile', look: [1, -.3] }) + table(420, 1180, 640) +
          (lt > 2.4 ? `<g transform="translate(540 1050) scale(${R2(pop(lt, 2.4))})"><rect x="-250" y="-50" width="500" height="100" rx="50" fill="#00B67A" filter="url(#ds)"/><text y="18" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="44" fill="#fff">✓ 3 DECISIONI</text></g>` : '')) },
    // 11 · chiusura: il titolare da solo in sala, l'orologio che gira, la domanda
    { from: 45.15, to: 51.6, title: 'Quanti minuti<br><b>a ricostruire?</b>',
      cam: [[0, 0, 0, 1.0, 0], [6.45, 0, -40, 1.22, 0]],
      draw: (lt) => meetingRoom(lt, { board: `<text x="190" y="700" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="110" fill="#0B1B33">? MIN</text>` }) +
        lay(.7, clockWall(930, 560, .9, 9 + lt * .25)) +
        lay(1, person('tit', 540, 1300, .74, 1, { sit: 1, sa: [165, 60], se: [95, 60], head: -8, brow: -1, mouth: 'flat', look: [1, -.8], blink: blinkAt(lt) }) + table(540, 1180, 560) + `<g transform="translate(700 1150)">${mug(0, 0, .25, 0, lt)}</g>`) },
  ],
};
