# kit — motore delle scenette Mira (linea A)

Stile C "Scenetta" con camera viva. Regole di stile e contenuto: `CLAUDE.md`, sezione 2.

| File | A cosa serve |
|---|---|
| `engine.html` | Motore: disegna il fotogramma dell'istante `t` con `render(t)`. Personaggi, set, card e camera stanno qui. |
| `scripts/NN-slug.js` | Copione di un video: scene, camera, elementi, sottotitoli. `00-anteprima.js` è la prova di stile. |
| `render.js` | Esporta il copione in MP4 1080×1920, 30 fps, con voce ed effetti. |
| `cover.js` | Copertina: un fotogramma pulito, senza sottotitoli e barra. |
| `fonts/` | Poppins e DM Sans in locale (licenza OFL), così il motore gira anche offline. |

## Comandi (dalla cartella `kit/`)

```bash
node suoni.js scripts/NN-slug.js suoni.wav     # swish morbidi a ogni cambio scena (tranne hard)
node render.js scripts/NN-slug.js ../video/NN-slug.mp4 voce.mp3 suoni.wav
```

```bash
node cover.js scripts/NN-slug.js 2.0 ../cover/NN-slug.jpg
```

Per vedere un istante nel browser: `engine.html?s=scripts/NN-slug.js&t=2.0`.

## Formato del copione

```js
window.REEL = {
  dur: 19,                                  // secondi totali
  caps: [                                   // un blocco a schermo per ogni words(); "/" = a capo; *parola* = keyword arancione
    ...words('nessuno ha *aggiornato* / il CRM', 1.6, 3.4),
  ],                                        // con la voce vera: tempi dalla trascrizione, [{t, w, k, br, g}]
  scenes: [{
    set: 'ufficio',                         // vedi elenco set qui sotto
    from: 0, to: 3.7,                       // scene contigue
    cut: 'zin',                             // entrata: swishR · swishL · swishV · zin · zout · hard (con cuts:'auto' ruotano da soli)
    orbit: [-6, 4, 3],                      // rotazione 3D della scena [rotY inizio, rotY fine, rotX]; orbit:false per toglierla
    title: 'Sai a che punto<br><b>sono i preventivi?</b>',   // titolo fisso in alto; <b class="g"> = verde
    cam: [[0, cx, cy, zoom, rot], [2.0, -100, 60, 1.35, 0, 'io']],  // tempo relativo alla scena; easing io/out/expo/lin
    items: [                                // x, y = centro; at/out = tempo relativo; d = profondità (1 default)
      { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },   // pose: perplesso · sereno
      { type: 'bub', txt: 'Bianchi? <b>?</b>', x: 290, y: 720, at: .6 },
    ],
  }],
};
```

`cuts: 'auto'` a livello di REEL alterna i cambi scena destra → zoom dentro → sinistra → zoom fuori (regola dal 47 in poi: mai due cambi uguali di fila).

Set: `ufficio` (opt.giorno) · `strada` (opt.ferma) · `mare` (opt.nebbia) · `ponte` (opt.giorno) · `cliente` (facciata azienda, opt.sera) · `bar` (opt.giorno) · `cabina` (aereo, opt.notte) · `studio` (studio medico) · `cantiere` (opt.cartello = testo del cartello, opt.sera) · `cucina` (opt.sera) · `navy` (opt.blob1, opt.blob2).

Elementi: `titolare` (pose perplesso · sereno), `commerciale` (pose cammina · telefono · vocale · saluta · lava; walk [x0, x1], wdur, flip), `chef` (pose come il commerciale), `medico` (pose come il titolare), `auto` (commerciale in macchina; drive, from), `nave` (radar, luci, sail), `tazza` (hot, cold, cool [t0, t1]), `giorni` (giorni [a, b], gdur, color), `scatola` (scatola nera che registra), `orologio` (ore [da, a], odur), `piatti` (pila [n0, n1, t0, t1]), `bub` (side 'r'), `badge`, `voice` (len = durata scritta, es. '0:48'), `card` (rows, tag, w), `alert` (icon, color, sub), `stamp`, `icon`, `radar` (on, size, dots [{x, y, at, c, label}]), `txt`. Su ogni elemento: `at`/`out` tempi relativi alla scena, `dur` durata dell'entrata (non un'etichetta), `fx` per cambiare l'entrata, `scale`, `rot`, `d` profondità.

## Ritmo

- Un movimento di camera ogni 2–3 secondi, non uno per frase.
- Swish solo quando cambia la scena; il suono dello swish resta basso sotto la voce.
- Titolo e sottotitoli sono fermi sopra la camera: la camera non deve mai coprire la fascia dei sottotitoli (y 1380–1600) con elementi chiave.
- Personaggi sempre gli stessi: si cambiano solo qui nel motore, mai nel singolo copione.
