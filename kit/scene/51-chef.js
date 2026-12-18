// 51 · Lo chef che lava i piatti (linea A, P1, demo completa, CTA: commenta SISTEMA). Scene disegnate, voce e tempi invariati.
window.REEL = {
  dur: 55.8,
  caps: [
    ...seg('Uno *chef* stellato | che a fine servizio / lava i *piatti*.', 0.0, 3.01),
    ...seg('*Assurdo*, no?', 3.35, 4.12),
    ...seg('Eppure è quello / che chiedi | al tuo miglior / *commerciale* ogni sera:', 4.60, 7.69),
    ...seg('aggiornare il *CRM*.', 8.12, 9.80),
    ...seg('Dopo otto ore / di *visite*, | telefonate / e *preventivi*,', 10.38, 13.26),
    ...seg('deve sedersi / e scrivere *tutto*.', 13.52, 15.26),
    ...seg('Così spesso / *non* lo fa,', 15.83, 16.93),
    ...seg('o lo fa / di *corsa*.', 17.22, 18.07),
    ...seg('E tu, / il giorno *dopo*,', 18.55, 19.77),
    ...seg('non sai a che punto / sono le *trattative*.', 20.06, 21.94),
    ...seg('Ma il commerciale / non deve aggiornare | il *CRM*.', 22.59, 25.23),
    ...seg('Deve *vendere*.', 25.57, 26.44),
    ...seg('Finito l\'appuntamento / manda un *vocale* | su WhatsApp / e racconta com\'è andata.', 26.97, 30.78),
    ...seg('La *scheda* del cliente / si compila da sola:', 31.25, 33.35),
    ...seg('cosa gli *serve*, / il budget, | il prossimo / *passo*.', 33.74, 36.50),
    ...seg('Il richiamo finisce / in *agenda* | con la sua data.', 37.01, 39.39),
    ...seg('E se la trattativa / si *ferma*, | arriva un *avviso*,', 39.87, 42.30),
    ...seg('prima che il preventivo / si *raffreddi*.', 42.65, 44.30),
    ...seg('Lo chef *cucina*.', 44.87, 45.91),
    ...seg('I piatti li lava / qualcun *altro*.', 46.28, 47.95),
    ...seg('Nella tua azienda, | chi lava i *piatti* / la sera?', 48.51, 50.84),
    ...seg('Se vuoi vedere / come funzionerebbe | con il tuo *processo*, | commenta *SISTEMA*.', 51.37, 55.09),
  ],
  scenes: [
    // 1 · lo chef stellato al lavello con la pila di piatti sporchi; "Assurdo, no?" e guarda in camera
    { from: 0, to: 4.4, title: 'Il tuo commerciale<br><b>lava i piatti?</b>', titleAt: 0,
      cam: [[0, 0, -60, 1.3, -3], [3.2, 0, 0, 1.0, 0], [4.4, -20, -20, 1.06, 0]],
      draw: (lt) => {
        const look = lt > 3.3, sc = Math.sin(lt * 9) * 18;
        return kitchen(lt, { sera: true, sink: 440 }) + lay(.7, stars(440, 470, 1, lt)) +
          lay(1, person('chef', 440, 1340, .82, 1, look ? { sa: [20, 30], se: [60, 50], head: -6, look: [-1, 0], brow: 1, mouth: 'flat', open: talk(lt) } : { sa: [40 + sc, 40 - sc], se: [80, 80], head: 14, look: [0, 1], brow: -1, mouth: 'sad', blink: blinkAt(lt) }) +
            plates(830, 1000, .85, 9) + plates(230, 1000, .6, Math.floor(lt * 1.2), { clean: true })) +
          (look ? lay(1.05, bubble(700, 620, '**Assurdo**, no?', { fs: 50, sc: pop(lt, 3.3), tail: 'l' })) : '');
      } },
    // 2 · ogni sera, a casa: il commerciale col portatile sulle ginocchia, lo schermo del CRM, l'orologio alle 21:40
    { from: 4.4, to: 10.1, title: 'Ogni sera<br><b>aggiornare il CRM</b>',
      cam: [[0, 120, 0, 1.0, 0], [3.4, 0, -20, 1.12, 0], [5.7, -40, -40, 1.2, 0]],
      draw: (lt) => homeRoom(lt) + lay(.6, clockWall(880, 760, .6, 21.3 + lt * .08)) +
        lay(1, `<rect x="120" y="1060" width="720" height="220" rx="40" fill="#8a3b2a"/><rect x="100" y="960" width="760" height="150" rx="40" fill="#a24a36"/><rect x="80" y="1060" width="80" height="240" rx="30" fill="#7c3324"/><rect x="800" y="1060" width="80" height="240" rx="30" fill="#7c3324"/>` +
          person('com', 470, 1280, .78, 1, { sit: 1, sa: [60, 50], se: [60 + Math.sin(lt * 12) * 8, 50], head: 16, look: [1, 1], brow: -1, mouth: 'flat', blink: blinkAt(lt) }) +
          laptop(600, 1030, .9, `<rect x="-150" y="-220" width="300" height="210" fill="#fff"/><rect x="-150" y="-220" width="300" height="40" fill="#002E5C"/><text x="0" y="-192" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="24" fill="#fff">CRM</text>${[0, 1, 2, 3].map(i => `<rect x="-130" y="${-165 + i * 38}" width="80" height="12" rx="6" fill="#9aa6b6"/><rect x="-40" y="${-170 + i * 38}" width="170" height="24" rx="6" fill="#fff" stroke="#c9d2de" stroke-width="3"/>`).join('')}`)) +
        lay(1.05, lt > 3.7 ? bubble(600, 640, 'Aggiornare il **CRM**', { fs: 46, sc: pop(lt, 3.7), tail: 'none' }) : '') },
    // 3 · otto ore di visite, telefonate e preventivi: l'orologio corre, i contatori salgono, poi il modulo vuoto
    { from: 10.1, to: 15.6, title: 'Dopo otto ore<br><b>scrivere tutto</b>',
      cam: [[0, 0, 40, 1.15, 2], [2.9, 0, 0, 1.0, 0], [5.5, 0, -30, 1.12, 0]],
      draw: (lt) => {
        const w = walk(lt, 1.1), day = lt < 3.4;
        const cnt = (y, ico, lab, n, a) => `<g transform="translate(780 ${y}) scale(${R2(pop(lt, a))})"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="#fff" filter="url(#ds)"/><text x="-150" y="18" text-anchor="middle" font-size="50">${ico}</text><text x="-100" y="16" font-family="Poppins" font-weight="800" font-size="36" fill="#0B1B33">${lab}</text><text x="170" y="18" text-anchor="end" font-family="Poppins" font-weight="800" font-size="50" fill="#FF5E1A">${n}</text></g>`;
        if (day) return city(lt) + lay(.6, clockWall(240, 520, .8, 9 + u(lt, 0, 3.2, 'lin') * 8)) +
          lay(1, person('com', 320, 1420 + w.bob, .78, 1, { ...w, head: 4, look: [1, 0], blink: blinkAt(lt), mouth: 'flat' }, { R: 'phone', L: 'bag' }) +
            cnt(640, '🚗', 'Visite', Math.min(5, Math.floor(lt * 2)), .3) + cnt(790, '📞', 'Telefonate', Math.min(12, Math.floor(lt * 5)), .8) + cnt(940, '📄', 'Preventivi', Math.min(3, Math.floor(lt)), 1.3));
        const k = lt - 3.4;
        return homeRoom(lt) + lay(1, chair(380, 1330, 1) + person('com', 380, 1330, .8, 1, { sit: 1, sa: [70, 60], se: [50, 50], head: 18, look: [1, 1], brow: -1, mouth: 'sad', blink: blinkAt(lt), lean: 6 }) + desk(560, 1160, 720) +
          `<g transform="translate(770 760) scale(${R2(pop(k, 0) * .8)})"><rect x="-250" y="-270" width="500" height="540" rx="24" fill="#fff" filter="url(#ds)"/><text x="-210" y="-210" font-family="Poppins" font-weight="800" font-size="36" fill="#0B1B33">Rapporto visita</text>${['Cliente', 'Bisogno', 'Budget', 'Prossimo passo', 'Data'].map((l, i) => `<text x="-210" y="${-140 + i * 86}" font-family="DM Sans" font-weight="700" font-size="26" fill="#6b7a90">${l}</text><rect x="-210" y="${-126 + i * 86}" width="420" height="40" rx="8" fill="#f2f5f9" stroke="#c9d2de" stroke-width="3"/>`).join('')}</g>`);
      } },
    // 4 · spesso non lo fa (chiude il portatile), o lo fa di corsa (il modulo con due parole)
    { from: 15.6, to: 18.4, title: 'Non lo fa<br><b>o lo fa di corsa</b>',
      cam: [[0, 0, 0, 1.0, 0], [1.3, -40, -20, 1.14, 0], [2.8, 40, -30, 1.1, 0]],
      draw: (lt) => {
        const shut = u(lt, .1, .5), fast = lt > 1.4;
        return homeRoom(lt) + lay(1, person('com', 330, 1330, .8, 1, fast ? { sa: [70, 60], se: [50 + Math.sin(lt * 30) * 14, 50], head: 14, look: [1, 1], brow: -1, mouth: 'flat' } : { sa: [40, 120], se: [40, 60], head: -6, look: [-1, -.3], mouth: 'o' }) + desk(560, 1160, 720) +
          (fast ? `<g transform="translate(780 780) rotate(-3) scale(.85)"><rect x="-230" y="-200" width="460" height="400" rx="20" fill="#fff" filter="url(#ds)"/>${[['Cliente', 'Rossi'], ['Bisogno', 'boh'], ['Budget', '?'], ['Prossimo passo', 'sentire']].map(([l, v], i) => `<text x="-200" y="${-130 + i * 90}" font-family="DM Sans" font-weight="700" font-size="26" fill="#6b7a90">${l}</text><text x="-200" y="${-92 + i * 90}" font-family="Poppins" font-weight="800" font-size="34" fill="#E5484D" opacity="${R2(clamp((lt - 1.5 - i * .25) / .15))}">${v}</text>`).join('')}</g>` :
            `<g transform="translate(640 1150)"><path d="M-170 0 L170 0 L200 24 L-200 24Z" fill="#b8c2cf"/><g transform="scale(1 ${R2(1 - shut)})"><rect x="-160" y="-230" width="320" height="226" rx="14" fill="#1b2330"/></g></g>` + (lt > .5 ? `<text x="660" y="960" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="70" fill="#ffd45a" opacity="${R2(1 - u(lt, .9, 1.3))}">CLAC!</text>` : '')));
      } },
    // 5 · il giorno dopo il titolare guarda la pipeline: tutte le trattative col punto di domanda
    { from: 18.4, to: 22.4, title: 'Il giorno dopo<br><b>trattative al buio</b>',
      cam: [[0, -100, 0, 1.12, 0], [4, 60, -20, 1.04, 0]],
      draw: (lt) => office(lt, { plantX: -200 }) +
        lay(.6, `<g transform="translate(430 780) scale(.82)"><rect x="-420" y="-260" width="840" height="520" rx="20" fill="#0B1B33" filter="url(#ds)"/><text x="-380" y="-200" font-family="Poppins" font-weight="800" font-size="36" fill="#fff">TRATTATIVE</text>${['Bianchi', 'Rossi', 'Verdi', 'Neri'].map((n, i) => `<g transform="translate(${-380 + (i % 2) * 400} ${-150 + Math.floor(i / 2) * 190})" opacity="${R2(clamp((lt - .3 - i * .25) / .3))}"><rect width="360" height="160" rx="16" fill="#1d3354"/><text x="24" y="56" font-family="Poppins" font-weight="800" font-size="34" fill="#fff">${n}</text><text x="320" y="130" text-anchor="end" font-family="Poppins" font-weight="800" font-size="80" fill="#FF5E1A">?</text><rect x="24" y="90" width="180" height="14" rx="7" fill="#3a5478"/></g>`).join('')}</g>`) +
        lay(1, person('tit', 930, 1360, .78, -1, { sa: [30, 70], se: [20, 100], head: -8 + Math.sin(lt * 1.4) * 6, look: [1, -1], brow: -1, mouth: 'flat', blink: blinkAt(lt) }, { L: 'cup' })) },
    // 6 · il commerciale deve vendere: dal cliente, stretta di mano e firma
    { from: 22.4, to: 26.9, title: 'Il commerciale<br><b class="g">deve vendere</b>',
      cam: [[0, 0, 0, 1.0, 0], [2.2, 0, -20, 1.12, 0], [4.5, 40, -30, 1.16, 0]],
      draw: (lt) => {
        const shake = lt > 2.6, sh = Math.sin(lt * 14) * 10 * (shake ? 1 : 0);
        return office(lt, { wall: '#efe6da', floor: '#c9b8a2', plantX: 1000 }) + lay(.6, `<rect x="100" y="430" width="260" height="70" rx="10" fill="#002E5C"/><text x="230" y="477" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="30" fill="#fff">BIANCHI SRL</text>`) +
          lay(1, person('com', shake ? 380 : 330, 1340, .8, 1, shake ? { sa: [70 + sh, 10], se: [10, 14], head: 0, look: [1, 0], mouth: 'smile', blink: blinkAt(lt) } : { sa: [110, 10], se: [60 + Math.sin(lt * 6) * 20, 14], open: talk(lt), look: [1, 0], mouth: 'smile', brow: 1 }) +
            person('cli', shake ? 700 : 760, 1340, .8, -1, shake ? { sa: [70 - sh, 10], se: [10, 14], look: [1, 0], mouth: 'big', blink: blinkAt(lt, 1) } : { sa: [20, 20], se: [40, 40], look: [1, 0], mouth: 'smile', head: Math.sin(lt * 4) * 4 })) +
          (shake ? lay(1.05, `<g transform="translate(540 1180) scale(${R2(pop(lt, 2.7))})"><rect x="-190" y="-56" width="380" height="112" rx="56" fill="#00B67A" filter="url(#ds)"/><text y="18" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="50" fill="#fff">✓ FIRMATO</text></g>`) : '');
      } },
    // 7 · esce, si appoggia all'auto nel parcheggio e manda il vocale
    { from: 26.9, to: 31.2, title: 'Esce e manda<br><b class="g">un vocale</b>',
      cam: [[0, -80, 0, 1.0, 0], [4.3, 60, -40, 1.14, 0]],
      draw: (lt) => road(0, 0, { sky: '#f6b27a' }) + lay(.5, `<rect x="-200" y="560" width="760" height="700" fill="#cfd8e3"/><rect x="-180" y="580" width="720" height="60" fill="#002E5C"/><text x="180" y="622" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="34" fill="#fff">BIANCHI SRL</text>`) +
        lay(1, carSide(420, 990, .8, 0, { spin: 0 }) + person('com', 300, 1400, .8, 1, { sa: [160, 10], se: [150, 14], head: -4, open: talk(lt), look: [1, -.4], mouth: 'smile', blink: blinkAt(lt) }, { R: 'phone', L: 'bag' })) +
        lay(1.05, voiceNote(lerp(560, 620, u(lt, .5, 1.2)), lerp(840, 640, u(lt, .5, 1.2)), pop(lt, .5) * .95, lt)) },
    // 8 · la scheda si compila da sola: cosa gli serve, budget, prossimo passo
    { from: 31.2, to: 36.9, title: 'La scheda<br><b class="g">si compila da sola</b>',
      cam: [[0, 0, 0, 1.15, 0], [1.4, 0, 0, 1.0, 0], [5.7, 0, -20, 1.05, 0]],
      draw: (lt) => navyBg(lt) + lay(1, voiceNote(540, 520, .8 * (1 - u(lt, 0, .6)), lt) +
        infoCard(540, 860, 1.12 * pop(lt, .3, .5), -2 + Math.sin(lt) * 1.4, 'Bianchi Srl', [['Cosa serve', 'Linea nuova'], ['Budget', '€ 25.000'], ['Prossimo passo', 'Demo in sede']], lt, 2.4)) },
    // 9 · agenda con la data e avviso se la trattativa si ferma, prima che si raffreddi
    { from: 36.9, to: 44.6, title: 'Agenda<br><b class="g">e avvisi</b>',
      cam: [[0, 0, 0, 1.0, 0], [3, 0, -10, 1.06, -1], [7.7, 0, -30, 1.1, 1]],
      draw: (lt) => {
        const al = lt > 3.0;
        return navyBg(lt) + lay(1, infoCard(540, al ? lerp(760, 560, u(lt, 3, 3.6)) : 760, (al ? lerp(1, .75, u(lt, 3, 3.6)) : 1) * pop(lt, 0, .5), 2, 'Agenda', [['Giovedì 10:00', 'Richiama Bianchi'], ['Cosa', 'Conferma demo']], lt, .5, { col: '#00B67A' }) +
          (al ? `<g transform="translate(540 ${R2(lerp(1500, 1000, u(lt, 3, 3.6, 'back')))}) rotate(${R2(Math.sin(lt * 40) * 2 * (lt < 4.6 ? 1 : 0))})"><rect x="-330" y="-90" width="660" height="180" rx="40" fill="#fff" filter="url(#ds)"/><circle cx="-250" cy="0" r="50" fill="#FF5E1A"/><text x="-250" y="16" text-anchor="middle" font-size="50">🔔</text><text x="-170" y="-12" font-family="Poppins" font-weight="800" font-size="38" fill="#0B1B33">Trattativa ferma</text><text x="-170" y="36" font-family="DM Sans" font-weight="700" font-size="28" fill="#6b7a90">Bianchi · nessuna risposta</text></g>` : '') +
          (lt > 5.6 ? thermo(900, 1260, .6, lerp(1, .7, u(lt, 5.6, 6.6))) + `<g transform="translate(470 1220) scale(${R2(pop(lt, 6))})"><rect x="-260" y="-50" width="520" height="100" rx="50" fill="#00B67A" filter="url(#ds)"/><text y="16" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="40" fill="#fff">✓ ANCORA CALDO</text></g>` : ''));
      } },
    // 10 · lo chef cucina ai fornelli (padella che salta), i piatti li lava un altro
    { from: 44.6, to: 48.3, title: 'Lo chef<br><b class="g">cucina</b>',
      cam: [[0, -60, 0, 1.15, 0], [1.6, -40, 0, 1.05, 0], [3.7, 80, -20, 1.0, 0]],
      draw: (lt) => {
        const fl = Math.max(0, Math.sin(lt * 5)) * 120;
        return kitchen(lt, { stove: 320, sink: 860 }) + lay(.7, stars(320, 470, .9, lt)) +
          lay(1, person('chef', 320, 1340, .8, 1, { sa: [80, 40], se: [30 + fl * .2, 60], head: 6, look: [1, -.4], mouth: 'big', brow: 1, blink: blinkAt(lt) }) +
            `<g transform="translate(470 ${R2(940 - fl * .2)}) rotate(${R2(-10 + Math.sin(lt * 5) * 10)})"><ellipse cx="0" cy="0" rx="90" ry="22" fill="#2a2a33"/><rect x="80" y="-8" width="110" height="16" rx="8" fill="#2a2a33"/></g>` +
            ['#e8a33d', '#3a9a4a', '#c5410c'].map((c, i) => `<circle cx="${470 + (i - 1) * 30}" cy="${R2(920 - fl * (1 + i * .3))}" r="16" fill="${c}"/>`).join('') +
            (lt > 1.6 ? person('cl2', 860, 1340, .74, -1, { sa: [40 + Math.sin(lt * 9) * 16, 40 - Math.sin(lt * 9) * 16], se: [80, 80], head: 12, look: [0, 1], mouth: 'smile', blink: blinkAt(lt, 2) }) + plates(1000, 1000, .55, 3, { clean: true }) : ''));
      } },
    // 11 · chiusura: l'ufficio di sera, il commerciale ancora al portatile; poi la CTA
    { from: 48.3, to: 55.8, title: 'Chi lava i piatti<br><b>la sera?</b>',
      cam: [[0, 0, -40, 1.2, 0], [3, 0, 0, 1.0, 0], [7.5, 0, -20, 1.04, 0]],
      draw: (lt) => office(lt, { sera: true, wall: '#2a3654', floor: '#1f2840', plantX: -200 }) + lay(.6, clockWall(850, 560, .65, 21.5 + lt * .05, { col: '#FF5E1A' })) +
        lay(1, chair(400, 1330, 1) + person('com', 400, 1330, .8, 1, { sit: 1, sa: [70, 60], se: [50 + Math.sin(lt * 10) * 8, 50], head: 18 + Math.sin(lt) * 3, look: [1, 1], brow: -1, mouth: 'flat', blink: blinkAt(lt) }) + desk(560, 1160, 720) + laptop(620, 1150, .8) + plates(860, 1150, .5, 6)) +
        (lt > 3.1 ? lay(1.05, `<g transform="translate(540 1210) scale(${R2(pop(lt, 3.1))})"><rect x="-330" y="-70" width="660" height="140" rx="70" fill="#FF5E1A" filter="url(#ds)"/><text y="22" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="#fff">Commenta SISTEMA</text></g>`) : '') },
  ],
};
