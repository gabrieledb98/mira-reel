// 51 · Lo chef che lava i piatti (linea A, P1, demo completa, CTA: commenta SISTEMA).
// Tempi dei sottotitoli dalle pause della voce (ElevenLabs, voce Andrea Loco).
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 55.8,
  cuts: 'auto',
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
    // gancio: lo chef che lava i piatti
    { set: 'cucina', opt: { sera: true }, from: 0, to: 4.4, title: 'Il tuo commerciale<br><b>lava i piatti?</b>', titleAt: 0, orbit: [-6, 4, 3],
      cam: [[0, 0, 40, 1.25], [.6, 0, 20, 1.02, 0, 'expo'], [4.4, 30, 20, 1.12]],
      items: [
        { type: 'chef', pose: 'lava', x: 400, y: 1040, scale: .85, at: 0, dur: .3 },
        { type: 'piatti', pila: [9, 12, 1, 4], x: 800, y: 1080, scale: .9, at: 0, dur: .3 },
      ] },
    // ogni sera: aggiornare il CRM
    { set: 'strada', opt: { ferma: true }, from: 4.4, to: 10.1, title: 'Ogni sera<br><b>aggiornare il CRM</b>', orbit: [5, -4, 2],
      cam: [[0, -80, 40, 1.05], [2.6, 20, 0, 1.14], [3.2, 40, -40, 1.28, 0, 'expo'], [5.7, 40, -50, 1.32]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, dur: .01, drive: .01 },
        { type: 'badge', txt: '21:30 · CRM da aggiornare', color: 'var(--red)', x: 560, y: 720, at: 3.6 },
      ] },
    // dopo otto ore deve scrivere tutto: la pila cresce
    { set: 'cucina', opt: { sera: true }, from: 10.1, to: 15.6, title: 'Dopo otto ore<br><b>scrivere tutto</b>', orbit: [-5, 5, 3],
      cam: [[0, 120, 40, 1.15], [2.6, 120, 0, 1.2], [3.2, 60, -60, 1.3, 0, 'expo'], [5.5, 60, -70, 1.34]],
      items: [
        { type: 'chef', pose: 'lava', x: 400, y: 1040, scale: .85, at: 0, dur: .01 },
        { type: 'piatti', pila: [8, 20, .3, 4.5], x: 800, y: 1080, scale: .9, at: 0, dur: .01 },
        { type: 'bub', txt: 'Visite, telefonate, <b>preventivi</b>…', side: 'r', x: 560, y: 600, at: .4, scale: .8 },
      ] },
    // spesso non lo fa, o lo fa di corsa
    { set: 'strada', opt: { ferma: true }, from: 15.6, to: 18.4, title: 'Non lo fa<br><b>o lo fa di corsa</b>', orbit: [6, -5, 3],
      cam: [[0, 0, 0, 1.0], [1.4, 0, 0, 1.08], [2.0, -20, -40, 1.26, 0, 'expo'], [2.8, -20, -40, 1.28]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0, dur: .01, drive: .01 },
        { type: 'bub', txt: 'Lo faccio <b>domani</b>…', x: 600, y: 700, at: .1 },
      ] },
    // il giorno dopo non sai a che punto sono le trattative
    { set: 'ufficio', opt: { giorno: true }, from: 18.4, to: 22.4, title: 'Il giorno dopo<br><b>trattative al buio</b>', orbit: [-5, 4, 3],
      cam: [[0, 60, 20, 1.15], [1.6, -20, 0, 1.0], [2.2, -40, 20, 1.22, 0, 'expo'], [4, -40, 30, 1.24]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'A che punto <b>sono le trattative?</b>', x: 520, y: 680, at: .6, scale: .85 },
      ] },
    // il commerciale deve vendere
    { set: 'cliente', from: 22.4, to: 26.9, title: 'Il commerciale<br><b class="g">deve vendere</b>', orbit: [6, -4, 3],
      cam: [[0, -60, 40, 1.05], [2.6, 20, 0, 1.14], [3.2, 30, -40, 1.26, 0, 'expo'], [4.5, 30, -40, 1.28]],
      items: [
        { type: 'commerciale', pose: 'cammina', walk: [300, 620], wdur: 4.5, x: 460, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'badge', txt: 'Non compilare il CRM', color: 'var(--grn)', x: 560, y: 660, at: 2.2 },
      ] },
    // finito l'appuntamento manda un vocale
    { set: 'cliente', opt: { sera: true }, from: 26.9, to: 31.2, title: 'Esce e manda<br><b class="g">un vocale</b>', orbit: [-6, 5, 3],
      cam: [[0, 40, 40, 1.05], [2.0, 0, 0, 1.12], [2.6, 0, -40, 1.26, 0, 'expo'], [4.3, 0, -50, 1.3]],
      items: [
        { type: 'commerciale', pose: 'vocale', x: 480, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'voice', len: '0:52', x: 600, y: 600, scale: .9, at: .6 },
      ] },
    // la scheda si compila da sola
    { set: 'navy', opt: { blob1: '#00B67A' }, from: 31.2, to: 36.9, title: 'La scheda<br><b class="g">si compila da sola</b>', orbit: [6, -6, 3],
      cam: [[0, 0, 0, 1.2], [2.4, 0, -20, 1.0], [5.7, 0, -40, 1.08]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 900, at: .1, stagger: .6, turn: 2.6,
          rows: [{ k: 'Cosa gli serve', v: 'Nuovo impianto' }, { k: 'Budget', v: '40 mila' }, { k: 'Prossimo passo', v: 'Richiamare', chip: 'var(--grn)' }] },
      ] },
    // agenda e avviso
    { set: 'navy', opt: { blob1: '#FF5E1A' }, from: 36.9, to: 44.6, title: 'Agenda<br><b class="g">e avvisi</b>', orbit: [-6, 6, 3],
      cam: [[0, 0, 0, 1.22], [2.4, 0, -20, 1.0], [7.7, 0, -50, 1.12]],
      items: [
        { type: 'alert', txt: 'Richiamare Bianchi Srl', sub: 'In agenda · giovedì 10:00', icon: 'cal', color: 'var(--grn)', x: 540, y: 780, at: .3, scale: 1.12 },
        { type: 'alert', txt: 'Trattativa ferma', sub: 'Avviso prima che si raffreddi', icon: 'bell', x: 540, y: 1020, at: 3.3, scale: 1.12 },
      ] },
    // lo chef cucina, i piatti li lava qualcun altro
    { set: 'cucina', from: 44.6, to: 48.3, title: 'Lo chef<br><b class="g">cucina</b>', orbit: [5, -5, 3],
      cam: [[0, 0, 0, 1.0], [1.6, 0, 20, 1.08], [2.2, 60, 0, 1.22, 0, 'expo'], [3.7, 60, 0, 1.24]],
      items: [
        { type: 'chef', pose: 'saluta', x: 400, y: 1040, scale: .85, at: 0, dur: .3 },
        { type: 'piatti', pila: [12, 0, 1.4, 3.2], x: 800, y: 1080, scale: .9, at: 0, dur: .01 },
      ] },
    // chiusura: la domanda e la CTA
    { set: 'ufficio', opt: { giorno: true }, from: 48.3, to: 55.8, title: 'Chi lava i piatti<br><b>la sera?</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 0, 1.25], [.6, 0, 20, 1.0, 0, 'expo'], [3.6, 20, 30, 1.1], [7.5, 30, 40, 1.16]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'badge', txt: 'Commenta SISTEMA', color: 'var(--org)', x: 540, y: 700, at: 5.2 },
      ] },
  ],
};
