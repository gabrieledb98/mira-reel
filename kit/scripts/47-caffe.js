// 47 · Il preventivo come un caffè (linea A, P2, passaggio Alert, CTA solo in caption).
// Tempi dei sottotitoli dalle parole della voce (ElevenLabs, voce Andrea Loco).
// seg(): divide un segmento in blocchi a schermo ("|"), in proporzione alle parole.
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 57.4,
  cuts: 'auto',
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
    // gancio: la tazzina fumante, il contatore dei giorni parte
    { set: 'bar', from: 0, to: 4.15, title: 'Il preventivo<br><b>si raffredda</b>', titleAt: 0, orbit: [-6, 4, 3],
      cam: [[0, 0, 80, 1.0], [2.0, 40, 40, 1.12], [2.6, 60, 20, 1.3, 0, 'expo'], [4.1, 60, 10, 1.34]],
      items: [
        { type: 'tazza', hot: true, x: 540, y: 1060, scale: 1.05, at: 0, dur: .01 },
        { type: 'giorni', giorni: [1, 1], x: 540, y: 640, at: .6 },
      ] },
    // dopo dieci giorni: il vapore sparisce
    { set: 'bar', from: 4.15, to: 7.2, title: 'Dopo dieci giorni<br><b>è freddo</b>', orbit: [5, -4, 2],
      cam: [[0, 0, 0, 1.3], [.6, 0, 40, 1.05, 0, 'expo'], [3, 0, 60, 1.14]],
      items: [
        { type: 'tazza', cool: [.2, 2.2], x: 540, y: 1060, scale: 1.05, at: 0, dur: .01 },
        { type: 'giorni', giorni: [1, 10], gdur: 2.0, color: 'var(--red)', x: 540, y: 640, at: 0 },
      ] },
    // il cliente chiede l'offerta: è caldo
    { set: 'cliente', from: 7.2, to: 12.05, title: 'Il cliente<br><b class="g">vuole decidere</b>', orbit: [-5, 5, 3],
      cam: [[0, -40, 40, 1.05], [2.2, 20, 20, 1.12], [2.8, 30, -40, 1.26, 0, 'expo'], [4.8, 30, -50, 1.3]],
      items: [
        { type: 'commerciale', pose: 'telefono', x: 520, y: 1060, scale: .9, walk: [440, 560], wdur: 1.6, at: 0, dur: .3 },
        { type: 'bub', txt: 'Mi mandi l\'offerta? <b>Vorrei decidere</b>', x: 560, y: 620, at: 1.0, scale: .8 },
      ] },
    // il preventivo parte, poi silenzio
    { set: 'navy', from: 12.05, to: 15.65, title: 'Il preventivo parte<br><b>poi silenzio</b>',
      cam: [[0, 0, 0, 1.2], [.5, 0, 0, 1.0, 0, 'expo'], [3.6, 0, -20, 1.08]],
      items: [
        { type: 'card', head: 'Preventivo inviato', icon: 'doc', x: 540, y: 920, at: .1, stagger: .4, turn: 2.4,
          rows: [{ k: 'Cliente', v: 'Bianchi Srl' }, { k: 'Inviato', v: '18 dicembre' }, { k: 'Risposta', v: 'nessuna', chip: 'var(--red)' }] },
        { type: 'stamp', txt: 'Silenzio', color: 'var(--red)', x: 560, y: 600, at: 2.0, rot: -6, scale: .8 },
      ] },
    // il commerciale ha altri dieci clienti
    { set: 'strada', from: 15.65, to: 19.05, title: 'Ha altri<br><b>dieci clienti</b>', orbit: [6, -3, 2],
      cam: [[0, -120, 60, 1.05], [2.4, 80, -20, 1.22], [3.4, 120, -60, 1.32]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, drive: 1.0 },
        { type: 'bub', txt: 'Oggi <b>altri 10</b> clienti', x: 600, y: 700, at: .8 },
      ] },
    // tu pensi che l'abbia richiamato, lui pensa domani
    { set: 'ufficio', from: 19.05, to: 23.1, title: 'Tu pensi<br><b>l\'avrà richiamato</b>',
      cam: [[0, 120, 40, 1.15], [1.8, -40, 20, 1.0], [2.4, -80, 0, 1.24, 0, 'expo'], [4, -70, 10, 1.2]],
      items: [
        { type: 'titolare', pose: 'sereno', x: 500, y: 1020 },
        { type: 'bub', txt: 'L\'avrà <b>già richiamato</b>', x: 380, y: 680, at: .4 },
        { type: 'bub', txt: 'Lo chiamo <b>domani</b>', side: 'r', x: 720, y: 860, at: 2.2 },
      ] },
    // intanto il caffè si raffredda
    { set: 'bar', from: 23.1, to: 25.45, title: 'Intanto<br><b>si raffredda</b>', orbit: [-4, 4, 2],
      cam: [[0, 0, 60, 1.0], [2.3, 0, 30, 1.22]],
      items: [
        { type: 'tazza', cool: [0, 2.0], x: 540, y: 1060, scale: 1.05, at: 0, dur: .01 },
        { type: 'giorni', giorni: [10, 21], gdur: 1.8, color: 'var(--red)', x: 540, y: 640, at: 0 },
      ] },
    // quando qualcuno richiama: abbiamo già scelto
    { set: 'cliente', opt: { sera: true }, from: 25.45, to: 30.45, title: 'Quando richiami<br><b>è tardi</b>', orbit: [5, -5, 3],
      cam: [[0, 40, 40, 1.05], [2.6, 0, 0, 1.14], [3.2, -10, -60, 1.3, 0, 'expo'], [5, -10, -70, 1.34]],
      items: [
        { type: 'commerciale', pose: 'telefono', x: 520, y: 1060, scale: .9, at: 0, dur: .3 },
        { type: 'bub', txt: '«Ah, abbiamo <b>già scelto</b>»', x: 560, y: 620, at: 3.0, scale: .85 },
      ] },
    // non è mancata la voglia: è mancato un avviso
    { set: 'ufficio', opt: { giorno: true }, from: 30.45, to: 36.3, title: 'Mancava<br><b>un avviso</b>',
      cam: [[0, 0, 0, 1.0], [2.4, 30, 40, 1.12], [3.0, 40, 20, 1.26, 0, 'expo'], [5.8, 40, 30, 1.3]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'Nessuno <b>se n\'è accorto</b>', x: 540, y: 680, at: 1.0, scale: .9 },
        { type: 'badge', txt: 'Si sta raffreddando', color: 'var(--org)', x: 640, y: 860, at: 3.6 },
      ] },
    // il sistema avvisa: preventivo fermo
    { set: 'navy', opt: { blob1: '#FF5E1A' }, from: 36.3, to: 44.3, title: 'Il sistema<br><b class="g">ti avvisa</b>', orbit: [-7, 6, 3],
      cam: [[0, 0, 0, 1.22], [2.6, 0, -20, 1.0], [5, 0, -40, 1.06], [8, 0, -50, 1.12]],
      items: [
        { type: 'alert', txt: 'Bianchi Srl · preventivo fermo', sub: 'Avviso al commerciale e al titolare', icon: 'bell', x: 540, y: 760, at: 1.6, scale: 1.12 },
        { type: 'alert', txt: 'Richiamare prima che si raffreddi', sub: 'In agenda per Marco', icon: 'cal', color: 'var(--grn)', x: 540, y: 1010, at: 4.2, scale: 1.12 },
      ] },
    // chi richiama sa cosa dire: nella scheda c'è tutto
    { set: 'navy', from: 44.3, to: 49.65, title: 'Nella scheda<br><b class="g">c\'è tutto</b>', orbit: [6, -6, 3],
      cam: [[0, 0, 0, 1.2], [2.4, 0, -20, 1.0], [5.3, 0, -30, 1.06]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 900, at: .1, stagger: .6, turn: 2.6,
          rows: [{ k: 'Bisogno', v: 'Nuovo impianto' }, { k: 'Dubbio', v: 'Tempi di consegna' }, { k: 'Prossimo passo', v: 'Richiamare' }, { k: 'Ultima visita', v: '18 dicembre' }] },
      ] },
    // chiusura: la domanda, la tazzina torna fumante
    { set: 'bar', opt: { giorno: true }, from: 49.65, to: 57.4, title: 'Quanti preventivi<br><b>solo silenzio?</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 0, 1.3], [.6, 0, 40, 1.02, 0, 'expo'], [3.6, 0, 50, 1.12], [7.7, 0, 60, 1.18]],
      items: [
        { type: 'tazza', hot: true, x: 540, y: 1060, scale: 1.05, at: 0, dur: .01 },
      ] },
  ],
};
