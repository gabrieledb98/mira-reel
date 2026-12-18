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
    // gancio: la nave al buio, radar spento
    { set: 'mare', opt: { nebbia: true }, from: 0, to: 2.9, title: 'Le tue trattative<br><b>senza radar</b>', titleAt: 0,
      cam: [[0, 0, 80, 1.0], [1.6, 0, 40, 1.12], [2.0, 0, 0, 1.45, 0, 'expo']],
      items: [{ type: 'radar', on: false, size: 560, x: 540, y: 1000, at: 0, dur: .01 }] },
    // la domanda del titolare
    { set: 'ufficio', from: 2.9, to: 8.6, title: 'A che punto<br><b>è quel preventivo?</b>',
      cam: [[0, 120, 60, 1.15], [2.4, -60, 40, 1.0], [3.0, -80, 20, 1.28, 0, 'expo'], [5.7, 40, 40, 1.12]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'Preventivo Bianchi? <b>?</b>', x: 380, y: 700, at: 2.2 },
        { type: 'bub', txt: 'Boh…', side: 'r', x: 760, y: 820, at: 4.4 },
      ] },
    // il radar vero si aggiorna da solo
    { set: 'mare', from: 8.6, to: 14.6, title: 'Sulla nave<br><b class="g">si aggiorna</b>',
      cam: [[0, 0, 0, 1.25], [2.6, 0, 40, 1.0], [3.2, 0, 60, 1.18, 0, 'expo'], [6, 0, 60, 1.08]],
      items: [{ type: 'radar', size: 620, x: 540, y: 980, at: .1,
        dots: [{ x: 140, y: -120, at: 1.2 }, { x: -170, y: 60, at: 2.2 }, { x: 60, y: 180, at: 3.2 }, { x: -60, y: -200, at: 4.2 }] }] },
    // il radar dell'azienda è il CRM, e lo aggiorna a mano il commerciale la sera
    { set: 'ufficio', from: 14.6, to: 22.5, title: 'Il tuo radar<br><b>è il CRM</b>',
      cam: [[0, 0, 0, 1.3], [.5, 0, 0, 1.0, 0, 'expo'], [3.2, 160, 60, 1.18], [5.6, -80, 40, 1.1], [7.9, -80, 60, 1.22]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'badge', txt: 'CRM · ultimo agg. 3 sett. fa', x: 700, y: 760, at: 1.6 },
        { type: 'bub', txt: 'ore <b>21:40</b>…', x: 300, y: 640, at: 5.4 },
      ] },
    // non è colpa del commerciale: il suo lavoro è vendere
    { set: 'strada', from: 22.5, to: 28.0, dir: -1, title: 'Non è pigro<br><b class="g">deve vendere</b>',
      cam: [[0, -120, 60, 1.05], [2.6, 80, 0, 1.3], [3.2, 100, -60, 1.5, 0, 'expo'], [5.5, 120, -80, 1.55]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0 },
        { type: 'bub', txt: 'Terzo cliente <b>di oggi</b>', x: 560, y: 720, at: 1.2 },
      ] },
    // navigare a vista: la trattativa persa
    { set: 'mare', opt: { nebbia: true }, from: 28.0, to: 34.4, title: 'Così navighi<br><b>a vista</b>',
      cam: [[0, 0, 60, 1.0], [2.4, 0, 30, 1.18], [3.0, 0, 0, 1.4, 0, 'expo'], [6.4, 0, 0, 1.3]],
      items: [
        { type: 'radar', on: false, size: 560, x: 540, y: 1000, at: 0 },
        { type: 'stamp', txt: 'Trattativa persa', color: 'var(--red)', x: 540, y: 700, at: 3.2, rot: -6, scale: .8 },
      ] },
    // il meccanismo: il vocale
    { set: 'strada', opt: { ferma: true }, from: 34.4, to: 40.1, title: 'Finito l\'appuntamento<br><b>un vocale</b>',
      cam: [[0, -140, 80, 1.05], [2.6, 40, -40, 1.2], [3.1, 120, -160, 1.4, 0, 'expo'], [5.7, 130, -170, 1.45]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, drive: 1.2 },
        { type: 'voice', len: '0:48', x: 690, y: 690, at: 2.8 },
      ] },
    // la scheda si compila
    { set: 'navy', from: 40.1, to: 46.0, title: 'La scheda<br><b class="g">si compila</b>',
      cam: [[0, 0, 0, 1.22], [2.6, 0, -20, 1.0], [5.9, 0, -30, 1.06]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 900, at: .1, stagger: .85, turn: 3,
          rows: [{ k: 'Bisogno', v: 'Nuovo impianto' }, { k: 'Budget', v: '40–50k' }, { k: 'Prossima azione', v: 'Invio offerta' }, { k: 'Data', v: '14 gennaio' }],
          tag: { txt: 'AGGIORNATA', at: 4.6 } },
      ] },
    // il radar acceso con le trattative
    { set: 'mare', from: 46.0, to: 51.1, cut: 'swishV', title: 'Vedi le tue<br><b class="g">trattative</b>',
      cam: [[0, 0, 0, 1.3], [.6, 0, 40, 1.0, 0, 'expo'], [2.8, 0, 50, 1.12], [5.1, 0, 60, 1.2]],
      items: [{ type: 'radar', size: 660, x: 540, y: 980, at: .1,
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
