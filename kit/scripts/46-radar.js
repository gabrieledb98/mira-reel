// 46 · Le trattative senza radar (linea A, P1, passaggio Scheda, CTA: no).
// Tempi dei sottotitoli presi dalle pause della voce (un segmento per frase detta).
// seg(): divide un segmento in blocchi a schermo ("|"), in proporzione alle parole.
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 57.4,
  caps: [
    ...seg('Guideresti una *nave* / di notte, | senza *radar*?', 0.05, 2.42),
    ...seg('È quello che fai / ogni volta che *chiedi*', 2.98, 4.77),
    ...seg('«a che punto siamo / con quel *preventivo*?»', 5.08, 6.89),
    ...seg('e *nessuno* lo sa', 7.26, 8.25),
    ...seg('Sulla nave il *radar* / non lo aggiorna | il *capitano* a mano', 8.79, 11.76),
    ...seg('Si aggiorna *da solo*,', 12.09, 13.13),
    ...seg('ogni *secondo*', 13.42, 14.26),
    ...seg('Nella tua azienda / il radar | è il *CRM*', 14.80, 17.77),
    ...seg('E lo deve aggiornare / il *commerciale*,', 18.15, 19.81),
    ...seg('la *sera*,', 20.03, 20.52),
    ...seg('dopo *otto ore* in giro', 20.70, 22.20),
    ...seg('Spesso *non* succede', 22.68, 23.79),
    ...seg('Non perché / sia *pigro*:', 24.23, 25.29),
    ...seg('il suo lavoro è *vendere*, / non scrivere', 25.59, 27.62),
    ...seg('Così navighi *a vista*', 28.09, 29.49),
    ...seg('E scopri che / una *trattativa* è persa | quando il cliente / ha già *firmato* con un altro', 29.91, 34.12),
    ...seg('Il radar deve / aggiornarsi *da solo*', 34.65, 36.71),
    ...seg('Il commerciale finisce / l\'*appuntamento* | e manda / un *vocale*', 37.11, 39.87),
    ...seg('La *scheda* del cliente / si compila:', 40.30, 41.96),
    ...seg('cosa gli *serve*, / il budget, | il prossimo *passo* / e la data', 42.27, 45.65),
    ...seg('E tu apri il *radar* | e vedi dove / sono le *navi*', 46.16, 49.04),
    ...seg('Senza *chiedere* / a nessuno', 49.36, 50.80),
    ...seg('Quante *trattative* / aperte hai adesso?', 51.31, 53.12),
    ...seg('Se devi chiedere / per *saperlo*, | stai navigando / al *buio*', 53.58, 56.45),
  ],
  scenes: [
    // gancio: la nave cargo nella nebbia, antenna ferma
    { set: 'mare', opt: { nebbia: true }, from: 0, to: 2.9, title: 'Le tue trattative<br><b>senza radar</b>', titleAt: 0, orbit: [-7, 3, 3],
      cam: [[0, 0, 120, 1.0], [1.6, 60, 60, 1.15], [2.2, 120, 0, 1.42, 0, 'expo']],
      items: [{ type: 'nave', radar: false, luci: false, x: 500, y: 1180, scale: .92, sail: 25, at: 0, dur: .01 }] },
    // il titolare chiede
    { set: 'ufficio', from: 2.9, to: 6.9, title: 'A che punto<br><b>è quel preventivo?</b>',
      cam: [[0, 140, 60, 1.18], [2.0, -40, 40, 1.0], [2.6, -80, 20, 1.3, 0, 'expo'], [4, -60, 30, 1.24]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'Preventivo Bianchi? <b>?</b>', x: 380, y: 700, at: 1.2 },
      ] },
    // il commerciale è in giro e non lo sa nemmeno lui
    { set: 'strada', from: 6.9, to: 8.6, dir: -1, title: 'E nessuno<br><b>lo sa</b>', orbit: [6, -2, 2],
      cam: [[0, -100, 40, 1.1], [1.7, 80, -40, 1.34, 0, 'io']],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, drive: .9 },
        { type: 'bub', txt: 'Ehm… <b>le faccio sapere</b>', side: 'r', x: 620, y: 720, at: .5 },
      ] },
    // sulla nave l'antenna gira da sola
    { set: 'mare', from: 8.6, to: 12.0, title: 'Sulla nave<br><b class="g">gira da solo</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 80, 1.0], [1.4, 60, 0, 1.12], [2.0, 170, 0, 1.7, 0, 'expo'], [3.4, 175, -10, 1.8]],
      items: [{ type: 'nave', x: 520, y: 1180, scale: .92, sail: 20, at: 0, dur: .01 }] },
    // sul ponte: lo schermo radar si riempie
    { set: 'ponte', from: 12.0, to: 14.6, title: 'Si aggiorna<br><b class="g">ogni secondo</b>', orbit: [4, -4, 2],
      cam: [[0, 0, 60, 1.3], [.5, 0, 20, 1.02, 0, 'expo'], [2.6, 0, 40, 1.14]],
      items: [{ type: 'radar', size: 600, x: 540, y: 960, at: .1,
        dots: [{ x: 140, y: -120, at: .5 }, { x: -170, y: 60, at: .9 }, { x: 60, y: 180, at: 1.4 }, { x: -60, y: -200, at: 1.9 }] }] },
    // il radar dell'azienda è il CRM
    { set: 'ufficio', from: 14.6, to: 18.0, title: 'Il tuo radar<br><b>è il CRM</b>',
      cam: [[0, 0, 0, 1.3], [.5, 0, 0, 1.0, 0, 'expo'], [2.4, 120, 60, 1.16], [3.4, 100, 50, 1.2]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'badge', txt: 'CRM · ultimo agg. 3 sett. fa', x: 540, y: 760, at: .8 },
      ] },
    // lo aggiorna il commerciale, la sera, in macchina
    { set: 'strada', opt: { ferma: true }, from: 18.0, to: 22.5, title: 'Lo aggiorna<br><b>il commerciale</b>', orbit: [-6, 4, 2],
      cam: [[0, -140, 80, 1.05], [2.0, 40, -20, 1.22], [2.6, 120, -140, 1.42, 0, 'expo'], [4.5, 130, -150, 1.48]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, drive: .01 },
        { type: 'bub', txt: 'ore <b>21:40</b>…', x: 470, y: 650, at: 1.8 },
        { type: 'badge', txt: 'CRM da aggiornare', color: 'var(--org)', x: 700, y: 820, at: 3.0 },
      ] },
    // non è pigro: esce dal terzo cliente della giornata
    { set: 'cliente', from: 22.5, to: 28.0, title: 'Non è pigro<br><b class="g">deve vendere</b>', orbit: [6, -5, 3],
      cam: [[0, -60, 60, 1.05], [2.4, 100, 40, 1.12], [3.0, 160, 20, 1.32, 0, 'expo'], [5.5, 180, 10, 1.36]],
      items: [
        { type: 'commerciale', pose: 'cammina', x: 520, y: 1060, scale: .9, walk: [520, 800], wdur: 2.6, at: 0, dur: .3 },
        { type: 'bub', txt: 'Terzo cliente <b>di oggi</b>', x: 540, y: 720, at: 2.8, scale: .85 },
      ] },
    // navigare a vista
    { set: 'mare', opt: { nebbia: true }, from: 28.0, to: 29.9, title: 'Così navighi<br><b>a vista</b>', orbit: [5, -3, 2],
      cam: [[0, 0, 60, 1.25], [1.9, -60, 80, 1.05, 0, 'io']],
      items: [{ type: 'nave', radar: false, luci: false, x: 540, y: 1180, scale: .92, sail: -15, at: 0, dur: .01 }] },
    // la trattativa persa la scopri quando il cliente ha già scelto un altro
    { set: 'ufficio', from: 29.9, to: 34.4, title: 'E lo scopri<br><b>troppo tardi</b>',
      cam: [[0, 0, 40, 1.0], [1.6, 0, -40, 1.06], [2.2, 0, -60, 1.16, 0, 'expo'], [4.5, 0, -70, 1.2]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'alert', txt: 'Verdi Spa', sub: 'Abbiamo scelto un altro fornitore', icon: 'x', color: 'var(--red)', x: 540, y: 700, at: .5, scale: .9 },
        { type: 'stamp', txt: 'Trattativa persa', color: 'var(--red)', x: 540, y: 1200, at: 2.3, rot: -6, scale: .85 },
      ] },
    // il radar deve aggiornarsi da solo
    { set: 'ponte', from: 34.4, to: 37.0, title: 'Il radar<br><b class="g">da solo</b>', orbit: [-5, 4, 2],
      cam: [[0, 0, 40, 1.0], [2.0, 0, 60, 1.16], [2.6, 0, 60, 1.22]],
      items: [{ type: 'radar', size: 600, x: 540, y: 960, at: .1, dots: [{ x: -120, y: -80, at: .8 }, { x: 150, y: 90, at: 1.5 }] }] },
    // il meccanismo: finito l'appuntamento esce e manda il vocale
    { set: 'cliente', opt: { sera: true }, from: 37.0, to: 40.1, dir: -1, title: 'Esce e manda<br><b>un vocale</b>', orbit: [-6, 5, 3],
      cam: [[0, 80, 60, 1.05], [1.2, 0, 20, 1.12], [1.8, -40, -120, 1.38, 0, 'expo'], [3.1, -50, -130, 1.42]],
      items: [
        { type: 'commerciale', pose: 'vocale', x: 460, y: 1060, scale: .9, walk: [400, 520], wdur: 1.3, at: 0, dur: .3 },
        { type: 'voice', len: '0:48', x: 600, y: 560, at: 1.5 },
      ] },
    // la scheda si compila
    { set: 'navy', from: 40.1, to: 46.0, title: 'La scheda<br><b class="g">si compila</b>', orbit: [-8, 6, 3],
      cam: [[0, 0, 0, 1.22], [2.6, 0, -20, 1.0], [5.9, 0, -30, 1.06]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 900, at: .1, stagger: .85, turn: 3,
          rows: [{ k: 'Bisogno', v: 'Nuovo impianto' }, { k: 'Budget', v: '40–50k' }, { k: 'Prossima azione', v: 'Invio offerta' }, { k: 'Data', v: '14 gennaio' }],
          tag: { txt: 'AGGIORNATA', at: 4.6 } },
      ] },
    // il radar acceso con le trattative
    { set: 'ponte', opt: { giorno: true }, from: 46.0, to: 51.1, cut: 'swishV', title: 'Vedi le tue<br><b class="g">trattative</b>', orbit: [5, -5, 2],
      cam: [[0, 0, 0, 1.3], [.6, 0, 20, 1.0, 0, 'expo'], [2.8, 0, 30, 1.1], [5.1, 0, 40, 1.18]],
      items: [{ type: 'radar', size: 640, x: 540, y: 960, at: .1,
        dots: [{ x: 40, y: -140, at: .8, label: 'Bianchi' }, { x: -230, y: 40, at: 1.4, label: 'Verdi', c: 'var(--org)' }, { x: 40, y: 170, at: 2.0, label: 'Rossi' }, { x: -90, y: -230, at: 2.6, label: 'Neri' }] }] },
    // chiusura: la domanda a chi guarda
    { set: 'ufficio', opt: { giorno: true }, from: 51.1, to: 57.4, dir: -1, title: 'Quante trattative<br><b>hai aperte adesso?</b>',
      cam: [[0, 0, 0, 1.28], [2.6, 0, 40, 1.05], [3.2, -60, 40, 1.18, 0, 'expo'], [6.3, -60, 60, 1.1]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: '<b>?</b>', x: 330, y: 700, at: 1.0 },
      ] },
  ],
};
