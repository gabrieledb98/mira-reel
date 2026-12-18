// 50 · Il cliente aspetta l'offerta (linea A, P2, passaggio Agenda). Scene disegnate, voce e tempi invariati.
window.REEL = {
  dur: 52.0,
  caps: [
    ...seg('Un *cantiere* fermo, / almeno, | ha il *cartello*:', 0.0, 3.04),
    ...seg('«Fine lavori: / *marzo*.»', 3.12, 4.85),
    ...seg('Il tuo *cliente* / che aspetta | un\'offerta / da un mese, | non ha / nemmeno *quello*.', 5.04, 8.84),
    ...seg('Preparare un\'offerta seria / richiede *tempo*.', 9.12, 11.79),
    ...seg('*Settimane*, / a volte mesi.', 11.92, 14.0),
    ...seg('È *normale*.', 14.04, 15.04),
    ...seg('Il problema / non è il *tempo*.', 15.12, 17.12),
    ...seg('È il *silenzio* / mentre il cliente aspetta.', 17.16, 19.92),
    ...seg('Lui non sa / se ci state *lavorando* | o se vi siete / *dimenticati*.', 19.96, 23.76),
    ...seg('E dopo tre settimane / senza *notizie*, | comincia a guardarsi / *intorno*.', 23.80, 28.0),
    ...seg('Basta il *cartello*.', 28.11, 29.52),
    ...seg('Quando il commerciale / dice nel *vocale* | «gli mando l\'offerta / entro *fine mese*», | il sistema mette / in *agenda* un promemoria:', 29.56, 36.40),
    ...seg('*aggiornare* il cliente, | anche solo per dirgli / a che *punto* siete.', 36.52, 40.48),
    ...seg('Non serve l\'offerta / *pronta*.', 40.56, 42.24),
    ...seg('Serve far sapere / che qualcuno / ci sta *lavorando*.', 42.40, 45.32),
    ...seg('Pensa al cliente / che aspetta un\'offerta | da più *tempo*.', 45.60, 48.24),
    ...seg('Quand\'è stata l\'ultima volta / che qualcuno | gli ha *scritto*?', 48.64, 51.60),
  ],
  scenes: [
    // 1 · il cantiere fermo con la gru e il cartello che entra: "fine lavori: marzo"
    { from: 0, to: 4.95, title: 'Il tuo cliente<br><b>aspetta l\'offerta</b>', titleAt: 0,
      cam: [[0, 0, -80, 1.25, -2], [2.6, 0, 0, 1.0, 0], [3.2, 100, 40, 1.2, 0, 'expo'], [4.95, 110, 40, 1.24, 0]],
      draw: (lt) => cantiere(lt, { trave: true }) + lay(1, signBoard(560, lerp(1500, 800, u(lt, 2.6, 3.4, 'back')), .95, 'MARZO', { rot: Math.sin(lt * 3) * 2 * (1 - u(lt, 3.4, 4.4)) })) },
    // 2 · il cliente aspetta da un mese: sul suo muro il chiodo senza cartello, il calendario corre
    { from: 4.95, to: 9.0, title: 'Da un mese<br><b>nessun cartello</b>',
      cam: [[0, -80, 0, 1.05, 0], [4.05, 60, -20, 1.14, 0]],
      draw: (lt) => office(lt, { plantX: 1000 }) +
        lay(.6, `<g transform="translate(300 700)"><rect x="-210" y="-120" width="420" height="200" rx="14" fill="none" stroke="#9aa6b6" stroke-width="8" stroke-dasharray="26 18"/><circle cx="0" cy="-140" r="10" fill="#555"/><text x="0" y="10" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="110" fill="#9aa6b6">?</text></g>${calendarWall(820, 640, .75, 1 + u(lt, .3, 2.9, 'lin') * 29, 0)}`) +
        lay(1, chair(560, 1320, -1) + person('cli', 560, 1320, .76, -1, { sit: 1, sa: [lt > 2 ? 40 : 160, 30], se: [lt > 2 ? 60 : 110, 30], head: lt > 2 ? -10 : 6, look: [-1, lt > 2 ? -.6 : 0], brow: -1, mouth: 'flat', blink: blinkAt(lt) }) + desk(520, 1160, 760) + `<g transform="translate(680 1130)">${mug(0, 0, .3, 0, lt)}</g>`) },
    // 3 · preparare un'offerta seria richiede tempo: commerciale e titolare sui progetti, la pila cresce, settimane che passano
    { from: 9.0, to: 15.1, title: 'Un\'offerta seria<br><b class="g">richiede tempo</b>',
      cam: [[0, 0, 40, 1.2, 0], [2.4, 0, 0, 1.0, 0], [6.1, 20, -30, 1.1, 0]],
      draw: (lt) => {
        const pile = Math.floor(2 + u(lt, 0, 4.5, 'lin') * 8);
        return office(lt, { wall: '#ece7df', floor: '#cdc5b8', plantX: -200 }) + lay(.6, calendarWall(880, 600, .7, 1 + Math.floor(u(lt, 2.9, 5.0, 'lin') * 6) * 7, 0).replace('DICEMBRE', 'SETTIMANA')) +
          lay(1, person('com', 260, 1320, .76, 1, { sa: [80, 60], se: [40 + Math.sin(lt * 8) * 10, 40], head: 14, look: [1, 1], blink: blinkAt(lt), mouth: 'flat' }, { R: 'pen' }) +
            person('tit', 720, 1320, .76, -1, { sa: [90, 20], se: [30, 20], head: 12, look: [1, 1], open: talk(lt, lt < 2 ? 1 : 0), blink: blinkAt(lt, 1) }) + desk(500, 1130, 820) +
            `<g transform="translate(460 1125) rotate(-3)"><rect x="-220" y="-20" width="440" height="20" fill="#3d7ec9"/><path d="M-200 -14 h400" stroke="#fff" stroke-width="2" opacity=".6"/></g>` +
            Array.from({ length: pile }, (_, i) => `<rect x="${600 - (i % 2) * 6}" y="${1104 - i * 16}" width="150" height="14" rx="3" fill="${i % 2 ? '#fff' : '#eef2f7'}" stroke="#c9d2de" stroke-width="2"/>`).join('') +
            (lt > 4.9 ? `<g transform="translate(540 820) scale(${R2(pop(lt, 4.9))})"><rect x="-210" y="-56" width="420" height="112" rx="56" fill="#00B67A" filter="url(#ds)"/><text y="18" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="48" fill="#fff">✓ NORMALE</text></g>` : ''));
      } },
    // 4 · il problema è il silenzio: a sinistra si lavora, a destra il cliente col telefono muto
    { from: 15.1, to: 19.95, title: 'Il problema<br><b>è il silenzio</b>',
      cam: [[0, 0, 0, 1.0, 0], [4.85, 0, -20, 1.06, 0]],
      draw: (lt) => `<defs><clipPath id="c4l"><polygon points="0,0 560,0 520,1920 0,1920"/></clipPath><clipPath id="c4r"><polygon points="560,0 1080,0 1080,1920 520,1920"/></clipPath></defs>` +
        `<g clip-path="url(#c4l)">${office(lt, { wall: '#ece7df', floor: '#cdc5b8', plantX: -300 })}${lay(1, person('com', 260, 1320, .66, 1, { sa: [80, 70], se: [50 + Math.sin(lt * 14) * 14, 60 + Math.sin(lt * 13) * 14], head: 10, look: [1, 1], mouth: 'flat' }) + desk(300, 1150, 560) + laptop(330, 1150, .8))}</g>` +
        `<g clip-path="url(#c4r)"><g transform="translate(540 0)">${office(lt, { plantX: 520 })}${lay(1, person('cli', 280, 1320, .66, -1, { sa: [30, 20], se: [100, 20], head: 12, look: [1, 1], brow: -1, mouth: 'flat', blink: blinkAt(lt) }, { R: 'phone' }))}</g>` +
        `<g transform="translate(830 520) scale(${R2(pop(lt, 1.8))})"><circle r="80" fill="#fff" filter="url(#ds)"/><path d="M-30 -20 h20 l30 -26 v92 l-30 -26 h-20z" fill="#0B1B33"/><path d="M30 -24 l40 48 M70 -24 l-40 48" stroke="#E5484D" stroke-width="10" stroke-linecap="round"/></g></g>` +
        `<line x1="560" y1="0" x2="520" y2="1920" stroke="#fff" stroke-width="14"/>` },
    // 5 · "ci state lavorando o vi siete dimenticati?": nella nuvola del cliente si alternano ingranaggi e una cartella piena di ragnatele
    { from: 19.95, to: 23.85, title: 'Ci state<br><b>lavorando?</b>',
      cam: [[0, 100, 0, 1.05, 0], [3.9, -60, -40, 1.24, 0]],
      draw: (lt) => {
        const b = lt > 1.9;
        const gear = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${R2(a)})"><circle r="${r}" fill="#3d7ec9"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-12" y="${-r - 18}" width="24" height="30" rx="4" fill="#3d7ec9" transform="rotate(${i * 45})"/>`).join('')}<circle r="${r * .4}" fill="#fff"/></g>`;
        const inside = b ? `<g opacity="${R2(u(lt, 1.9, 2.2))}"><rect x="-100" y="-70" width="200" height="140" rx="12" fill="#c9a96e"/><path d="M-100 -70 L-30 -10 M-100 -20 L-50 -70 M100 -70 L40 -10 M100 -10 L60 -70" stroke="#ddd" stroke-width="4"/><circle cx="-60" cy="-40" r="8" fill="#333"/></g>` : `${gear(-50, 0, 50, lt * 120)}${gear(50, -20, 34, -lt * 170)}`;
        return office(lt, { plantX: 1000 }) +
          lay(1, chair(420, 1320, 1) + person('cli', 420, 1320, .78, 1, { sit: 1, sa: [40, 40], se: [60, 40], head: 8, look: [1, -1], brow: -1, mouth: b ? 'sad' : 'flat', blink: blinkAt(lt) }) + desk(560, 1160, 700)) +
          lay(1, `<g transform="translate(820 560)">${bubble(0, 0, '', { w: 400, fs: 180, think: true, tail: 'l', sc: pop(lt, .1) })}<g transform="translate(0 -10)">${inside}</g></g>` + `<text x="820" y="760" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="44" fill="${b ? '#E5484D' : '#3d7ec9'}">${b ? 'DIMENTICATI?' : 'LAVORANO?'}</text>`);
      } },
    // 6 · dopo tre settimane, la sera, il cliente si guarda intorno: sul telefono altre offerte
    { from: 23.85, to: 28.05, title: 'Si guarda<br><b>intorno</b>',
      cam: [[0, -60, 0, 1.0, 0], [4.2, 60, -30, 1.15, 0]],
      draw: (lt) => office(lt, { sera: true, wall: '#2a3654', floor: '#1f2840', plantX: -200 }) +
        lay(.6, calendarWall(200, 600, .65, 21, 0)) +
        lay(1, person('cli', 520, 1320, .8, 1, { sa: [150, 20], se: [130, 20], head: Math.sin(lt * 1.5) * 8, look: [1, -.2], brow: -1, mouth: 'flat', blink: blinkAt(lt) }, { R: 'phone' })) +
        lay(1.05, ['Altro fornitore', 'Richiedi offerta', 'Preventivo in 48h'].map((t, i) => `<g opacity="${R2(clamp((lt - .6 - i * .7) / .3))}" transform="translate(${760 + Math.sin(lt + i) * 10} ${560 + i * 150})"><rect x="-180" y="-50" width="360" height="100" rx="22" fill="#fff" filter="url(#ds)"/><circle cx="-130" cy="0" r="28" fill="#9aa6b6"/><text x="-90" y="12" font-family="DM Sans" font-weight="700" font-size="30" fill="#0B1B33">${t}</text></g>`).join('')) },
    // 7 · basta il cartello: il cartello entra nell'ufficio del cliente
    { from: 28.05, to: 29.6, title: 'Basta<br><b class="g">il cartello</b>',
      cam: [[0, 0, 0, 1.25, 0], [1.55, 0, 0, 1.0, 0, 'expo']],
      draw: (lt) => cantiere(lt, { sera: true }) + lay(1, signBoard(540, 980, .95 * pop(lt, 0, .45), 'MARZO', { col: '#eafff4', tcol: '#00B67A' })) },
    // 8 · il commerciale in macchina detta il vocale: "gli mando l'offerta entro fine mese"
    { from: 29.6, to: 33.75, title: 'Lo dice<br><b class="g">nel vocale</b>',
      cam: [[0, 0, 0, 1.0, 0], [4.15, -30, -30, 1.1, 0]],
      draw: (lt) => road(lt, 0) + lay(1, carSide(40, 960, 1.0, lt, { spin: 0, face: { open: talk(lt), look: [1, -.4], mouth: 'smile', blink: blinkAt(lt) } }) +
        voiceNote(560, 640, pop(lt, .4) * .9, lt) + (lt > 1.4 ? bubble(560, 820, '«Offerta entro **fine mese**»', { fs: 36, sc: pop(lt, 1.4), tail: 'none' }) : '')) },
    // 9 · il sistema mette in agenda il promemoria: aggiornare il cliente
    { from: 33.75, to: 40.5, title: 'Il promemoria<br><b class="g">in agenda</b>',
      cam: [[0, 0, 0, 1.15, 0], [1.5, 0, 0, 1.0, 0], [6.75, 0, -20, 1.05, 0]],
      draw: (lt) => navyBg(lt) + lay(1, voiceNote(540, 520, .75 * (1 - u(lt, 0, .5)), lt) +
        infoCard(540, 880, 1.1 * pop(lt, .3, .5), -2 + Math.sin(lt) * 1.4, 'Agenda', [['Venerdì 9:30', 'Aggiornare Bianchi'], ['Cosa dire', 'A che punto siete'], ['Offerta', 'Entro fine mese']], lt, .7, { col: '#00B67A' }) +
        (lt > 3.6 ? `<g transform="translate(540 1220) scale(${R2(pop(lt, 3.6))})"><rect x="-300" y="-50" width="600" height="100" rx="50" fill="#FF5E1A" filter="url(#ds)"/><text y="16" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="40" fill="#fff">🔔 Promemoria al commerciale</text></g>` : '')) },
    // 10 · il commerciale scrive di persona al cliente: siamo a buon punto. Il cliente sorride
    { from: 40.5, to: 45.5, title: 'Qualcuno<br><b class="g">ci sta lavorando</b>',
      cam: [[0, 0, 0, 1.0, 0], [5, 0, -20, 1.06, 0]],
      draw: (lt) => office(lt, { plantX: 1000 }) +
        lay(1, person('com', 220, 1330, .72, 1, { sa: [30, 10], se: [100, 14], head: 12, look: [1, 1], mouth: 'smile', blink: blinkAt(lt) }, { R: 'phone' }) +
          person('cli', 860, 1330, .72, -1, { sa: [30, 10], se: [100, 14], head: 12, look: [1, 1], mouth: lt > 2.4 ? 'big' : 'flat', brow: lt > 2.4 ? 1 : -1, blink: blinkAt(lt, 1) }, { R: 'phone' })) +
        lay(1.04, chat(540, 830, .95, { who: 'Bianchi Srl', list: [{ me: true, t: 'Ciao! Offerta\nquasi pronta,\nvenerdì ti\naggiorno', h: 150 }, { t: 'Grazie, ottimo!\nAspetto 👍', h: 90 }] }, lt, .4)) },
    // 11 · chiusura: il cliente che aspetta da più tempo, il chiodo senza cartello, la domanda
    { from: 45.5, to: 52.0, title: 'Quand\'è l\'ultimo<br><b>aggiornamento?</b>',
      cam: [[0, 0, 0, 1.0, 0], [6.5, 0, -40, 1.2, 0]],
      draw: (lt) => office(lt, { plantX: 1000 }) +
        lay(.6, `<g transform="translate(250 720) scale(.72)"><rect x="-230" y="-130" width="460" height="220" rx="14" fill="none" stroke="#9aa6b6" stroke-width="8" stroke-dasharray="26 18"/><circle cx="0" cy="-150" r="10" fill="#555"/><text x="0" y="20" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="60" fill="#9aa6b6">ULTIMO</text><text x="0" y="80" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="50" fill="#E5484D">MESSAGGIO: ?</text></g>`) +
        lay(1, chair(540, 1330, 1) + person('cli', 540, 1330, .76, 1, { sit: 1, sa: [40, 40], se: [60, 60], look: [0, -.8], brow: -1, mouth: 'flat', blink: blinkAt(lt), head: Math.sin(lt * .8) * 4 }) + desk(540, 1170, 760) + `<g transform="translate(720 1140)">${mug(0, 0, .3, 0, lt)}</g>`) },
  ],
};
