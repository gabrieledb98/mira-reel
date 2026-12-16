// Anteprima del motore: NON è un copione approvato, serve a vedere stile, camera e ritmo.
// Meccanismo nella sequenza fissa: Vocale → Scheda aggiornata → Agenda/task → Alert.
// Ritmo: un movimento di camera ogni 2–3 secondi, swish solo quando cambia la scena.
window.REEL = {
  dur: 19,
  caps: [
    ...words('sono le *21:40*', 0.2, 1.4),
    ...words('nessuno ha *aggiornato* / il CRM', 1.6, 3.4),
    ...words('invece di aprire / il *CRM*', 3.9, 5.4),
    ...words('il commerciale / manda un *vocale*', 5.5, 7.0),
    ...words('la *scheda* cliente / si compila da sola', 7.3, 10.2),
    ...words('il richiamo finisce / in *agenda*', 10.7, 13.2),
    ...words('e se la trattativa / si ferma, ti *avvisa*', 13.7, 16.3),
    ...words('i tuoi preventivi / a che *punto* sono?', 16.7, 18.6),
  ],
  scenes: [
    { set: 'ufficio', from: 0, to: 3.7, title: 'Sai a che punto<br><b>sono i preventivi?</b>',
      cam: [[0, 0, 120, .92], [2.0, -100, 60, 1.35], [2.4, 40, 40, 1.0, 0, 'expo'], [3.7, 180, 60, 1.15]],
      items: [
        { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },
        { type: 'bub', txt: 'Bianchi? <b>?</b>', x: 290, y: 720, at: .6 },
        { type: 'bub', txt: 'Verdi? <b>?</b>', x: 600, y: 640, at: 1.0 },
        { type: 'badge', txt: 'CRM · ultimo agg. 3 sett. fa', x: 800, y: 1060, at: 2.4 },
      ] },
    { set: 'strada', from: 3.7, to: 7.1, title: 'Finito l\'appuntamento<br><b>un vocale</b>',
      cam: [[0, -140, 80, 1.05], [1.7, 60, -40, 1.42], [2.1, 150, -140, 1.8, 0, 'expo'], [3.4, 150, -150, 1.85]],
      items: [
        { type: 'auto', x: 540, y: 1140, at: 0 },
        { type: 'voice', x: 690, y: 690, at: 1.4 },
      ] },
    { set: 'navy', from: 7.1, to: 10.5, title: 'La scheda<br><b class="g">si aggiorna</b>',
      cam: [[0, 0, 0, 1.22], [3.4, 0, -20, 1.0]],
      items: [
        { type: 'card', head: 'Rossi Srl', av: 'RS', x: 540, y: 900, at: .1,
          rows: [{ k: 'Bisogno', v: 'Impianto capannone' }, { k: 'Budget', v: '40–50k' }, { k: 'Prossima azione', v: 'Sopralluogo' }, { k: 'Data', v: '9 gennaio' }],
          tag: { txt: 'AGGIORNATA', at: 2.2 } },
      ] },
    { set: 'navy', opt: { blob1: '#FF5E1A' }, from: 10.5, to: 13.5, cut: 'swishV', title: 'In agenda<br><b>da sola</b>',
      cam: [[0, 60, 0, 1.0], [3, -60, 0, 1.12]],
      items: [
        { type: 'card', head: 'Agenda', icon: 'cal', x: 540, y: 860, at: .1, ry: -24,
          rows: [{ k: '8 gen', v: 'Promemoria', chip: '#FF5E1A' }, { k: '9 gen · 10:00', v: 'Sopralluogo Rossi' }] },
      ] },
    { set: 'navy', opt: { blob1: '#E5484D', blob2: '#FF5E1A' }, from: 13.5, to: 16.5, title: 'Se si ferma<br><b>ti avvisa</b>',
      cam: [[0, 0, 0, 1.3], [.5, 0, 0, 1.0, 0, 'expo'], [3, 0, 0, 1.06]],
      items: [
        { type: 'icon', name: 'bell', size: 240, x: 540, y: 720, at: .3 },
        { type: 'alert', txt: 'Bianchi Srl è ferma', sub: 'preventivo senza risposta da 10 giorni', x: 540, y: 1060, at: .9 },
      ] },
    { set: 'ufficio', opt: { giorno: true }, from: 16.5, to: 19, dir: -1, title: 'E i tuoi<br><b>a che punto sono?</b>',
      cam: [[0, 0, 0, 1.25], [2.5, 0, 60, 1.0]],
      items: [
        { type: 'titolare', pose: 'sereno', x: 500, y: 1020 },
      ] },
  ],
};
