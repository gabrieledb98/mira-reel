// 49 · La riunione senza cartelle (linea A, P1 titolare, passaggio Scheda, CTA solo in caption).
// Tempi dei sottotitoli dalle parole della voce (ElevenLabs, voce Andrea Loco).
function seg(text, t0, t1) {
  const bl = text.split('|').map(b => b.trim()), n = bl.map(b => b.split(/\s+/).filter(w => w !== '/').length);
  const tot = n.reduce((a, b) => a + b, 0); let t = t0; const out = [];
  bl.forEach((b, i) => { const d = (t1 - t0) * n[i] / tot; out.push(...words(b, t, t + d - .05)); t += d; });
  return out;
}
window.REEL = {
  dur: 51.6,
  cuts: 'auto',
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
    // gancio: il medico senza cartella
    { set: 'studio', from: 0, to: 4.1, title: 'La riunione commerciale<br><b>senza cartelle</b>', titleAt: 0, orbit: [-6, 4, 3],
      cam: [[0, 0, 0, 1.25], [.6, 0, 20, 1.02, 0, 'expo'], [4.1, 20, 30, 1.1]],
      items: [
        { type: 'medico', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'stamp', txt: '?', color: 'var(--org)', x: 820, y: 640, at: 1.4, scale: 1.4 },
      ] },
    // «cosa le avevo dato l'altra volta?»
    { set: 'studio', from: 4.1, to: 7.9, title: 'Nessuna<br><b>cartella</b>', orbit: [5, -4, 2],
      cam: [[0, 40, 60, 1.05], [2.2, 60, 80, 1.24], [3.8, 70, 90, 1.3]],
      items: [
        { type: 'medico', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'Cosa le avevo dato <b>l\'altra volta?</b>', x: 540, y: 640, at: .2, scale: .85 },
        { type: 'badge', txt: 'Cambieresti medico', color: 'var(--red)', x: 540, y: 820, at: 2.4 },
      ] },
    // lunedì mattina: la riunione commerciale
    { set: 'ufficio', opt: { giorno: true }, from: 7.9, to: 12.3, title: 'Lunedì<br><b>riunione commerciale</b>', orbit: [-6, 5, 3],
      cam: [[0, 0, 0, 1.0], [2.2, 0, 20, 1.08], [2.8, 20, 30, 1.22, 0, 'expo'], [4.4, 20, 30, 1.24]],
      items: [
        { type: 'commerciale', pose: 'saluta', x: 170, y: 1080, scale: .7, at: 0, dur: .3 },
        { type: 'titolare', pose: 'perplesso', x: 540, y: 1020 },
        { type: 'commerciale', pose: 'telefono', flip: true, x: 910, y: 1080, scale: .7, at: 0, dur: .3 },
        { type: 'badge', txt: 'Lunedì · 9:00', color: 'var(--org)', x: 540, y: 640, at: 1.0 },
      ] },
    // «Bianchi a che punto è?» «credo che…»
    { set: 'ufficio', opt: { giorno: true }, from: 12.3, to: 18.4, title: 'A che punto<br><b>è Bianchi?</b>', orbit: [6, -4, 3],
      cam: [[0, -60, 20, 1.15], [2.0, -40, 10, 1.2], [2.6, 60, 20, 1.26, 0, 'expo'], [6.1, 70, 30, 1.3]],
      items: [
        { type: 'commerciale', pose: 'saluta', x: 170, y: 1080, scale: .7, at: 0, dur: .01 },
        { type: 'titolare', pose: 'perplesso', x: 540, y: 1020 },
        { type: 'commerciale', pose: 'telefono', flip: true, x: 910, y: 1080, scale: .7, at: 0, dur: .01 },
        { type: 'bub', txt: 'Il cliente <b>Bianchi?</b>', x: 460, y: 620, at: .1, scale: .85 },
        { type: 'bub', txt: 'Mah… <b>credo che…</b>', side: 'r', x: 720, y: 780, at: 2.4, scale: .85 },
      ] },
    // ogni trattativa a memoria, ogni settimana
    { set: 'navy', from: 18.4, to: 24.2, title: 'Ogni trattativa<br><b>a memoria</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 0, 1.2], [.6, 0, 0, 1.0, 0, 'expo'], [5.8, 0, -20, 1.1]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: '?', x: 540, y: 900, at: .1, stagger: .35, turn: 2.4,
          rows: [{ k: 'Bisogno', v: 'non si sa', chip: 'var(--red)' }, { k: 'Valore', v: 'non si sa', chip: 'var(--red)' }, { k: 'Prossimo passo', v: 'non si sa', chip: 'var(--red)' }] },
        { type: 'badge', txt: 'Ogni settimana', color: 'var(--org)', x: 380, y: 620, at: 2.8, rot: -4 },
        { type: 'badge', txt: 'Per ogni commerciale', color: 'var(--org)', x: 680, y: 1290, at: 4.2, rot: 3 },
      ] },
    // mezz'ora che diventa due
    { set: 'ufficio', from: 24.2, to: 29.3, title: 'Da mezz\'ora<br><b>a due ore</b>', orbit: [6, -5, 3],
      cam: [[0, 0, 40, 1.0], [2.2, 0, 20, 1.12], [2.8, 0, 0, 1.28, 0, 'expo'], [5.1, 0, -10, 1.3]],
      items: [
        { type: 'orologio', ore: [9, 11], odur: 2.4, x: 540, y: 860, at: 0, scale: 1.2 },
        { type: 'stamp', txt: 'Nessuna decisione', color: 'var(--red)', x: 540, y: 1180, at: 2.6, rot: -6, scale: .8 },
      ] },
    // il problema non sono i commerciali: mancano le cartelle
    { set: 'studio', from: 29.3, to: 33.2, title: 'Mancano<br><b>le cartelle</b>', orbit: [-5, 4, 2],
      cam: [[0, 60, 20, 1.15], [1.8, -20, 20, 1.0], [2.4, -40, 40, 1.2, 0, 'expo'], [3.9, -40, 40, 1.22]],
      items: [
        { type: 'medico', pose: 'sereno', x: 500, y: 1020 },
        { type: 'bub', txt: 'Non è colpa <b>dei commerciali</b>', x: 540, y: 660, at: .3, scale: .85 },
      ] },
    // dopo ogni visita un vocale
    { set: 'cliente', from: 33.2, to: 36.95, title: 'Dopo ogni visita<br><b class="g">un vocale</b>', orbit: [6, -4, 3],
      cam: [[0, -40, 40, 1.05], [2.0, 0, 0, 1.12], [2.6, 0, -40, 1.26, 0, 'expo'], [3.7, 0, -50, 1.28]],
      items: [
        { type: 'commerciale', pose: 'vocale', x: 480, y: 1080, scale: .85, at: 0, dur: .3 },
        { type: 'voice', len: '0:47', x: 600, y: 600, scale: .9, at: .6 },
      ] },
    // ogni cliente ha la sua scheda
    { set: 'navy', opt: { blob1: '#00B67A' }, from: 36.95, to: 40.85, title: 'Ogni cliente<br><b class="g">la sua scheda</b>', orbit: [-6, 6, 3],
      cam: [[0, 0, 0, 1.2], [2.4, 0, -20, 1.0], [3.9, 0, -30, 1.04]],
      items: [
        { type: 'card', head: 'Bianchi Srl', av: 'BS', x: 540, y: 900, at: .1, stagger: .5, turn: 2.4,
          rows: [{ k: 'Cosa vuole', v: 'Nuovo impianto' }, { k: 'Valore', v: '40 mila' }, { k: 'Prossimo passo', v: 'Demo', chip: 'var(--grn)' }, { k: 'Quando', v: 'Giovedì' }] },
      ] },
    // il lunedì apri le schede: le schede impilate ordinate
    { set: 'navy', from: 40.85, to: 45.15, title: 'Il lunedì<br><b class="g">apri le schede</b>', orbit: [6, -5, 3],
      cam: [[0, 0, 0, 1.0], [2.0, 0, 0, 1.08], [2.6, 0, -20, 1.2, 0, 'expo'], [4.3, 0, -20, 1.22]],
      items: [
        { type: 'card', head: 'Rossi Spa', av: 'RS', w: 760, x: 560, y: 760, at: .1, turn: 1.4, rows: [{ k: 'Da decidere', v: 'Sconto', chip: 'var(--org)' }] },
        { type: 'card', head: 'Verdi Srl', av: 'VS', w: 760, x: 540, y: 960, at: .5, turn: 1.4, rows: [{ k: 'Da decidere', v: 'Tempi', chip: 'var(--org)' }] },
        { type: 'card', head: 'Bianchi Srl', av: 'BS', w: 760, x: 520, y: 1160, at: .9, turn: 1.4, rows: [{ k: 'Da decidere', v: 'Demo giovedì', chip: 'var(--grn)' }] },
      ] },
    // chiusura: la domanda
    { set: 'ufficio', opt: { giorno: true }, from: 45.15, to: 51.6, title: 'Quanti minuti<br><b>a ricostruire?</b>', orbit: [-5, 5, 3],
      cam: [[0, 0, 0, 1.25], [.6, 0, 20, 1.0, 0, 'expo'], [3.6, 20, 30, 1.1], [6.4, 30, 40, 1.16]],
      items: [
        { type: 'orologio', ore: [9, 9.5], odur: 6, x: 540, y: 860, at: 0, scale: 1.1 },
      ] },
  ],
};
