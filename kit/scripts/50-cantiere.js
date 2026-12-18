// 50 · Il cartello del cantiere (linea A, P2, passaggio Agenda, CTA solo in caption).
// Tempi dei sottotitoli dalle parole della voce (ElevenLabs, voce Andrea Loco).
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 52.0,
  cuts: 'auto',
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
    // gancio: il cantiere col cartello
    { set: 'cantiere', opt: { cartello: 'MARZO' }, from: 0, to: 4.95, title: 'Il tuo cliente<br><b>aspetta l\'offerta</b>', titleAt: 0, orbit: [-6, 4, 3],
      cam: [[0, 0, -100, 1.0], [2.2, 0, 60, 1.12], [2.8, 0, 160, 1.3, 0, 'expo'], [4.95, 0, 170, 1.34]] },
    // il cliente che aspetta da un mese
    { set: 'cliente', from: 4.95, to: 9.0, title: 'Da un mese<br><b>nessun cartello</b>', orbit: [5, -4, 2],
      cam: [[0, 0, 40, 1.05], [2.4, 20, 0, 1.14], [4, 30, -20, 1.22]],
      items: [
        { type: 'giorni', giorni: [1, 30], gdur: 2.6, color: 'var(--red)', x: 540, y: 640, at: 0 },
        { type: 'bub', txt: 'Novità <b>sull\'offerta?</b>', x: 560, y: 820, at: 1.6, scale: .9 },
      ] },
    // preparare un'offerta seria richiede tempo: è normale
    { set: 'ufficio', opt: { giorno: true }, from: 9.0, to: 15.1, title: 'Un\'offerta seria<br><b class="g">richiede tempo</b>', orbit: [-5, 5, 3],
      cam: [[0, 60, 20, 1.15], [2.2, 0, 0, 1.0], [2.8, -20, 20, 1.2, 0, 'expo'], [6.1, -20, 30, 1.24]],
      items: [
        { type: 'titolare', pose: 'sereno', x: 500, y: 1020 },
        { type: 'badge', txt: 'Settimane, a volte mesi', color: 'var(--org)', x: 540, y: 660, at: 2.8 },
        { type: 'stamp', txt: 'È normale', color: 'var(--grn)', x: 560, y: 820, at: 4.9, rot: -5, scale: .8 },
      ] },
    // il problema è il silenzio
    { set: 'navy', from: 15.1, to: 19.95, title: 'Il problema<br><b>è il silenzio</b>', orbit: [6, -5, 3],
      cam: [[0, 0, 0, 1.2], [.6, 0, 0, 1.0, 0, 'expo'], [4.8, 0, -20, 1.08]],
      items: [
        { type: 'card', head: 'Offerta Bianchi Srl', icon: 'doc', x: 540, y: 900, at: .1, stagger: .35, turn: 2.4,
          rows: [{ k: 'Stato', v: 'In preparazione', chip: 'var(--org)' }, { k: 'Richiesta', v: '18 novembre' }, { k: 'Ultimo contatto', v: 'nessuno', chip: 'var(--red)' }] },
        { type: 'stamp', txt: 'Silenzio', color: 'var(--red)', x: 560, y: 620, at: 2.2, rot: -6, scale: .8 },
      ] },
    // lui non sa se ci state lavorando
    { set: 'cliente', from: 19.95, to: 23.85, title: 'Ci state<br><b>lavorando?</b>', orbit: [-6, 4, 3],
      cam: [[0, -40, 20, 1.05], [1.8, 0, 0, 1.12], [2.4, 20, -40, 1.26, 0, 'expo'], [3.9, 20, -40, 1.28]],
      items: [
        { type: 'bub', txt: 'Ci stanno <b>lavorando?</b>', x: 440, y: 680, at: .2, scale: .9 },
        { type: 'bub', txt: 'Si saranno <b>dimenticati?</b>', side: 'r', x: 660, y: 860, at: 1.8, scale: .9 },
      ] },
    // dopo tre settimane si guarda intorno
    { set: 'cliente', opt: { sera: true }, from: 23.85, to: 28.05, title: 'Si guarda<br><b>intorno</b>', orbit: [5, -5, 3],
      cam: [[0, 40, 40, 1.0], [2.0, 0, 20, 1.12], [2.6, -20, -20, 1.26, 0, 'expo'], [4.2, -20, -30, 1.3]],
      items: [
        { type: 'giorni', giorni: [21, 21], color: 'var(--red)', x: 540, y: 640, at: 0 },
        { type: 'bub', txt: 'Sentiamo <b>un altro fornitore</b>', x: 560, y: 820, at: 1.4, scale: .9 },
      ] },
    // basta il cartello
    { set: 'cantiere', opt: { cartello: 'MARZO', sera: true }, from: 28.05, to: 29.6, title: 'Basta<br><b class="g">il cartello</b>', orbit: [-4, 4, 2],
      cam: [[0, 0, 60, 1.05], [1.55, 0, 160, 1.3]] },
    // nel vocale: «gli mando l'offerta entro fine mese»
    { set: 'cliente', from: 29.6, to: 33.75, title: 'Lo dice<br><b class="g">nel vocale</b>', orbit: [6, -4, 3],
      cam: [[0, 40, 40, 1.05], [2.0, 0, 0, 1.12], [2.6, 0, -40, 1.26, 0, 'expo'], [4.15, 0, -50, 1.3]],
      items: [
        { type: 'commerciale', pose: 'vocale', x: 480, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'bub', txt: 'Offerta <b>entro fine mese</b>', x: 600, y: 600, at: 1.8, scale: .85 },
      ] },
    // il sistema mette in agenda il promemoria
    { set: 'navy', opt: { blob1: '#00B67A' }, from: 33.75, to: 40.5, title: 'Il promemoria<br><b class="g">in agenda</b>', orbit: [-6, 6, 3],
      cam: [[0, 0, 0, 1.22], [2.4, 0, -20, 1.0], [6.75, 0, -40, 1.1]],
      items: [
        { type: 'alert', txt: 'Aggiornare Bianchi Srl', sub: 'Promemoria in agenda per Marco', icon: 'cal', color: 'var(--grn)', x: 540, y: 780, at: .8, scale: 1.12 },
        { type: 'alert', txt: 'Dirgli a che punto siete', sub: 'Anche senza offerta pronta', icon: 'bell', x: 540, y: 1020, at: 3.4, scale: 1.12 },
      ] },
    // basta far sapere che qualcuno ci sta lavorando
    { set: 'cliente', from: 40.5, to: 45.5, title: 'Qualcuno<br><b class="g">ci sta lavorando</b>', orbit: [5, -5, 3],
      cam: [[0, 0, 0, 1.0], [2.2, 0, 0, 1.1], [2.8, 0, -40, 1.24, 0, 'expo'], [5, 0, -40, 1.26]],
      items: [
        { type: 'commerciale', pose: 'telefono', x: 480, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'bub', txt: 'L\'offerta è in lavorazione: <b>a fine mese ci siamo</b>', x: 560, y: 600, at: 1.0, scale: .75 },
      ] },
    // chiusura: la domanda
    { set: 'cantiere', opt: { cartello: 'MARZO' }, from: 45.5, to: 52.0, title: 'Quand\'è l\'ultimo<br><b>aggiornamento?</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 160, 1.3], [.6, 0, 40, 1.04, 0, 'expo'], [3.6, 0, 20, 1.0], [6.5, 0, 0, 1.06]] },
  ],
};
