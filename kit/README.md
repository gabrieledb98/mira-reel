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
node render.js scripts/NN-slug.js ../video/NN-slug.mp4 voce.mp3 suoni.mp3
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
    set: 'ufficio',                         // ufficio (opt.giorno) · strada (opt.ferma) · mare (opt.nebbia) · navy (opt.blob1, opt.blob2)
    from: 0, to: 3.7,                       // scene contigue
    cut: 'swish',                           // entrata: swish (default) · swishV · hard. dir: 1 o -1
    title: 'Sai a che punto<br><b>sono i preventivi?</b>',   // titolo fisso in alto; <b class="g"> = verde
    cam: [[0, cx, cy, zoom, rot], [2.0, -100, 60, 1.35, 0, 'io']],  // tempo relativo alla scena; easing io/out/expo/lin
    items: [                                // x, y = centro; at/out = tempo relativo; d = profondità (1 default)
      { type: 'titolare', pose: 'perplesso', x: 500, y: 1020 },   // pose: perplesso · sereno
      { type: 'bub', txt: 'Bianchi? <b>?</b>', x: 290, y: 720, at: .6 },
    ],
  }],
};
```

Elementi: `titolare`, `auto` (commerciale in macchina), `bub`, `badge`, `voice` (len = durata scritta, es. '0:48'), `card` (rows, tag), `alert`, `stamp`, `icon`, `radar` (on, size, dots [{x, y, at, c, label}]), `txt`. `dur` su un elemento è la durata dell'entrata, non un'etichetta.

## Ritmo

- Un movimento di camera ogni 2–3 secondi, non uno per frase.
- Swish solo quando cambia la scena; il suono dello swish resta basso sotto la voce.
- Titolo e sottotitoli sono fermi sopra la camera: la camera non deve mai coprire la fascia dei sottotitoli (y 1380–1600) con elementi chiave.
- Personaggi sempre gli stessi: si cambiano solo qui nel motore, mai nel singolo copione.
