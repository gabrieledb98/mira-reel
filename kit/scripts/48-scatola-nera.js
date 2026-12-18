// 48 · La scatola nera delle visite (linea A, P1, commerciale in macchina, passaggio Vocale, CTA: commenta SISTEMA).
// Tempi dei sottotitoli dalle pause della voce (ElevenLabs, voce Andrea Loco).
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 63.2,
  cuts: 'auto',
  caps: [
    ...seg('Ogni aereo ha una / *scatola nera* | che registra *tutto*.', 0.0, 2.86),
    ...seg('Le visite dei tuoi / *commerciali*, invece,', 3.31, 5.32),
    ...seg('finiscono nella / loro *testa*.', 5.62, 7.08),
    ...seg('Martedì, / ore *18*.', 7.73, 9.27),
    ...seg('Il commerciale esce / dal terzo *appuntamento* | della giornata / e sale in *macchina*.', 9.73, 13.74),
    ...seg('Il cliente gli ha / detto *tutto*:', 14.19, 15.74),
    ...seg('cosa gli *serve*, / quanto vuole spendere, | quando vuole / *decidere*.', 16.13, 19.30),
    ...seg('Adesso dovrebbe / aprire il *CRM* / e scriverlo.', 19.82, 22.70),
    ...seg('Sul *telefono*, / in un parcheggio,', 23.13, 24.70),
    ...seg('con il prossimo / *cliente* che aspetta.', 24.95, 26.67),
    ...seg('Lo farà *stasera*.', 27.15, 27.94),
    ...seg('*Forse*.', 28.48, 28.87),
    ...seg('E metà dei *dettagli* / si perde per strada.', 29.47, 31.76),
    ...seg('E se un giorno / cambia *lavoro*, | quelle informazioni / se ne vanno *con lui*.', 32.28, 35.78),
    ...seg('La scatola nera / può essere molto più *semplice*:', 36.31, 38.75),
    ...seg('un *vocale*.', 39.12, 39.64),
    ...seg('Finito l\'appuntamento, / racconta com\'è andata | su *WhatsApp*,', 40.12, 43.06),
    ...seg('come lo racconterebbe / a un *collega*.', 43.32, 44.89),
    ...seg('Il sistema scrive / la *scheda* del cliente, | mette il prossimo passo / in *agenda* | e tiene / aggiornato *te*.', 45.35, 50.75),
    ...seg('E il commerciale torna / a fare quello che sa *fare*:', 51.19, 53.72),
    ...seg('*vendere*.', 54.09, 54.55),
    ...seg('Dove finiscono oggi / le *informazioni* | delle visite / dei tuoi commerciali?', 55.06, 58.73),
    ...seg('Se vuoi vedere / come *funzionerebbe* da te,', 59.15, 61.07),
    ...seg('commenta *SISTEMA*.', 61.34, 62.85),
  ],
  scenes: [
    // gancio: la scatola nera cade in cabina e registra
    { set: 'cabina', from: 0, to: 3.2, title: 'Le tue visite<br><b>dove finiscono?</b>', titleAt: 0, orbit: [-6, 4, 3],
      cam: [[0, 0, 40, 1.3], [.8, 0, 20, 1.08, 0, 'expo'], [3.2, 0, 0, 1.0]],
      items: [{ type: 'scatola', x: 540, y: 1020, scale: 1.1, at: .1 }] },
    // finiscono nella loro testa
    { set: 'cliente', from: 3.2, to: 7.5, title: 'Finiscono<br><b>nella sua testa</b>', orbit: [5, -4, 2],
      cam: [[0, -40, 40, 1.05], [2.6, 20, 0, 1.14], [4.3, 30, -30, 1.24]],
      items: [
        { type: 'commerciale', pose: 'cammina', walk: [380, 620], wdur: 4, x: 500, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'bub', txt: 'Budget, tempi, <b>decisione</b>…', x: 560, y: 620, at: 1.4, scale: .8 },
      ] },
    // martedì ore 18: sale in macchina
    { set: 'strada', from: 7.5, to: 14.0, title: 'Martedì<br><b>ore 18:00</b>', orbit: [-5, 4, 3],
      cam: [[0, 120, 60, 1.05], [2.2, 0, 20, 1.14], [2.8, -60, -40, 1.3, 0, 'expo'], [6.5, -80, -50, 1.36]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, drive: 1.2 },
        { type: 'badge', txt: 'Terzo appuntamento', color: 'var(--org)', x: 560, y: 700, at: 2.4 },
      ] },
    // il cliente gli ha detto tutto
    { set: 'cliente', opt: { sera: true }, from: 14.0, to: 19.6, title: 'Il cliente<br><b>gli ha detto tutto</b>', orbit: [6, -5, 3],
      cam: [[0, 0, 0, 1.0], [2.5, 20, 20, 1.1], [3.0, 30, -30, 1.24, 0, 'expo'], [5.6, 30, -40, 1.28]],
      items: [
        { type: 'commerciale', pose: 'saluta', x: 360, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'bub', txt: 'Mi serve <b>un nuovo impianto</b>', side: 'r', x: 660, y: 560, at: 2.0, scale: .8 },
        { type: 'bub', txt: 'Budget <b>40 mila</b>', side: 'r', x: 700, y: 700, at: 2.9, scale: .8 },
        { type: 'bub', txt: 'Decido <b>a marzo</b>', side: 'r', x: 680, y: 840, at: 3.9, scale: .8 },
      ] },
    // dovrebbe aprire il CRM sul telefono, in un parcheggio
    { set: 'navy', from: 19.6, to: 27.0, title: 'Dodici campi<br><b>nel parcheggio</b>', orbit: [-6, 6, 3],
      cam: [[0, 0, 0, 1.22], [.6, 0, 0, 1.0, 0, 'expo'], [4, 0, -20, 1.06], [7.4, 0, -30, 1.12]],
      items: [
        { type: 'card', head: 'Nuova visita', icon: 'doc', x: 540, y: 920, at: .2, stagger: .35, turn: 2.6,
          rows: [{ k: 'Cliente', v: 'da compilare', chip: 'var(--red)' }, { k: 'Bisogno', v: 'da compilare', chip: 'var(--red)' }, { k: 'Budget', v: 'da compilare', chip: 'var(--red)' }, { k: 'Prossimo passo', v: 'da compilare', chip: 'var(--red)' }, { k: 'Data', v: 'da compilare', chip: 'var(--red)' }] },
        { type: 'badge', txt: 'Il prossimo cliente aspetta', color: 'var(--org)', x: 540, y: 1420, at: 5.0 },
      ] },
    // lo farà stasera, forse: i dettagli si perdono
    { set: 'strada', opt: { ferma: true }, from: 27.0, to: 32.1, title: 'I dettagli<br><b>si perdono</b>', orbit: [5, -5, 2],
      cam: [[0, 0, 40, 1.0], [2.4, -20, 20, 1.12], [3.0, -40, -20, 1.26, 0, 'expo'], [5.1, -40, -30, 1.3]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, dur: .01, drive: .01 },
        { type: 'bub', txt: 'Lo scrivo <b>stasera</b>', x: 600, y: 680, at: .2, out: 2.4 },
        { type: 'stamp', txt: 'Forse', color: 'var(--red)', x: 560, y: 820, at: 1.5, rot: -8, scale: .8, out: 2.6 },
        { type: 'bub', txt: 'Budget? <b>Marzo o aprile?</b>', x: 560, y: 700, at: 2.8, scale: .85 },
      ] },
    // se cambia lavoro, le informazioni se ne vanno
    { set: 'ufficio', from: 32.1, to: 36.2, title: 'Se cambia lavoro<br><b>se ne vanno</b>', orbit: [-5, 5, 3],
      cam: [[0, 60, 20, 1.15], [1.8, -20, 0, 1.0], [2.4, -40, 20, 1.22, 0, 'expo'], [4.1, -40, 30, 1.24]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'E adesso <b>i suoi clienti?</b>', x: 520, y: 680, at: 1.0, scale: .9 },
      ] },
    // la scatola nera può essere un vocale
    { set: 'cabina', opt: { notte: true }, from: 36.2, to: 40.0, title: 'La scatola nera<br><b class="g">è un vocale</b>', orbit: [6, -4, 3],
      cam: [[0, 0, 0, 1.0], [2.4, 0, 20, 1.14], [3.0, 0, 30, 1.3, 0, 'expo'], [3.8, 0, 30, 1.32]],
      items: [
        { type: 'scatola', x: 540, y: 1020, scale: 1.0, at: 0, fx: 'fade', out: 2.8 },
        { type: 'voice', len: '0:58', x: 540, y: 1060, scale: 1.2, at: 2.9 },
      ] },
    // finito l'appuntamento manda un vocale su WhatsApp
    { set: 'cliente', from: 40.0, to: 45.2, title: 'Esce e manda<br><b class="g">un vocale</b>', orbit: [-6, 4, 3],
      cam: [[0, 40, 40, 1.05], [2.4, 0, 0, 1.12], [3.0, 0, -40, 1.26, 0, 'expo'], [5.2, 0, -50, 1.3]],
      items: [
        { type: 'commerciale', pose: 'vocale', x: 480, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'voice', len: '0:58', x: 600, y: 600, scale: .9, at: .8 },
      ] },
    // il sistema scrive la scheda e mette il passo in agenda
    { set: 'navy', opt: { blob1: '#00B67A' }, from: 45.2, to: 51.0, title: 'Scheda e agenda<br><b class="g">da sole</b>', orbit: [6, -6, 3],
      cam: [[0, 0, 0, 1.2], [2.4, 0, -20, 1.0], [5.8, 0, -40, 1.08]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 760, at: .1, stagger: .45, turn: 2.4,
          rows: [{ k: 'Bisogno', v: 'Nuovo impianto' }, { k: 'Budget', v: '40 mila' }, { k: 'Decisione', v: 'Marzo' }, { k: 'Prossimo passo', v: 'Offerta', chip: 'var(--grn)' }] },
        { type: 'alert', txt: 'Inviare offerta a Bianchi', sub: 'In agenda · avvisato il titolare', icon: 'cal', color: 'var(--grn)', x: 540, y: 1170, at: 3.4, scale: 1.05 },
      ] },
    // torna a vendere
    { set: 'strada', from: 51.0, to: 55.0, title: 'Torna a<br><b class="g">vendere</b>', orbit: [-5, 4, 2],
      cam: [[0, -120, 40, 1.05], [2.4, 60, -20, 1.2], [4, 100, -40, 1.28]],
      items: [{ type: 'auto', x: 540, y: 1140, at: 0, drive: 1.0 }] },
    // chiusura: la domanda
    { set: 'ufficio', opt: { giorno: true }, from: 55.0, to: 63.2, title: 'Dove finiscono<br><b>le tue visite?</b>', orbit: [5, -5, 3],
      cam: [[0, 0, 0, 1.2], [.6, 0, 20, 1.0, 0, 'expo'], [4, 20, 30, 1.1], [8.2, 30, 40, 1.16]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'badge', txt: 'Commenta SISTEMA', color: 'var(--org)', x: 540, y: 700, at: 6.3 },
      ] },
  ],
};
