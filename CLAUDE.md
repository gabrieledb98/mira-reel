# CLAUDE.md — mira-reel

Regole permanenti per script, montaggio e controllo qualità dei reel. Ogni sessione che lavora in questo repo le applica senza chiedere conferma. Se una richiesta contraddice una regola, segnala il conflitto prima di procedere.

## 0. Due linee separate: prima di tutto, quale delle due

| | **Linea A — Mira Consulting** | **Linea B — Personal brand Gabriele** |
|---|---|---|
| Account | @miraconsulting.it | @gabrielediblasi_digital |
| Formato | Scenette animate AI. Nessuna faccia di Gabriele. | Talking head registrati da Gabriele. |
| Metafore | Ammesse, se agganciano il dolore presto e filtrano pubblico B2B. | Vietate: solo scene commerciali reali. |
| Obiettivo | Viralità e interazione. | Autorità e divulgazione, demo del meccanismo Mira. |
| Metriche | Reach, commenti, condivisioni, visite profilo. | Salvataggi, commenti qualificati, visite profilo, DM. |

- Prompt, regole e metriche delle due linee **non si mescolano**. Le regole della sezione 2 valgono solo per la A, quelle della sezione 3 solo per la B.
- Se una richiesta non dice a quale linea appartiene, chiedilo prima di scrivere o montare.
- Le metriche di una linea non si confrontano mai con quelle dell'altra.
- Questo repo è il trasporto verso GHL dei video della **linea A**. I video della linea B li carica Gabriele in automatico: non passano da questo repo né da GHL.

## 1. Comune alle due linee

### Pubblico e dolori

- Pubblico: titolari e responsabili commerciali di aziende B2B che vendono a preventivo, con commerciali o agenti sul campo.
- Dolore P1: il titolare non sa a che punto sono le trattative, perché nessuno aggiorna CRM o Excel.
- Dolore P2: preventivi e richieste restano senza seguito.
- Il commerciale non è mai il colpevole: il problema è il sistema, non la persona. Anche i commerciali sono pubblico.

### Meccanismo MIRA (uno solo, mai varianti)

1. Il commerciale finisce l'appuntamento con il cliente.
2. Invece di aprire il CRM, manda un **vocale WhatsApp** raccontando com'è andata.
3. Il sistema trascrive il vocale ed estrae: **cliente, bisogno, budget, prossima azione, data**.
4. Aggiorna automaticamente **scheda cliente e opportunità** nel CRM.
5. Crea **task e promemoria di follow-up** con la data indicata.
6. Se una trattativa resta ferma, **avvisa il commerciale o il titolare** prima che il preventivo si raffreddi.
7. Il follow-up diretto al cliente parte solo se il processo concordato con l'azienda lo prevede. In alternativa il sistema avvisa il commerciale, che scrive di persona. La scelta dipende dal processo, mai da una soglia fissa comunicata in video.

Sequenza a schermo, quando si mostra: **Vocale → Scheda aggiornata → Agenda/task → Alert**. Card sintetiche, una informazione per card, niente schermate reali con testo minuscolo.

> Il commerciale non deve aggiornare il CRM. Deve vendere. Finito l'appuntamento manda un vocale: scheda, agenda e follow-up si aggiornano da soli.

Si comunica il giudizio commerciale e il processo su misura, non l'informazione tecnica o il setup replicabile. Non si nominano gli strumenti sottostanti.

### Regole che valgono sempre

- Niente promesse numeriche non dimostrate, niente statistiche inventate, niente hype. Un numero dentro la scena va bene come dettaglio ("11 preventivi inviati a ottobre"); una promessa di risultato no ("+30% di chiusure").
- Niente keyword bait generico (commenta MARCO / TAXI / PANE).
- Non parlare male dei competitor.
- Niente finti casi cliente ("un nostro cliente…" solo se è vero).
- Offerte complesse: i tempi lunghi di preparazione (settimane o mesi) sono normali. Il problema è **il silenzio durante l'attesa**, mai la lentezza dell'offerta come colpa.
- **Fatti dalle call**: numeri e frasi presi dai riepiloghi Fathom si verificano sulla trascrizione intera prima di essere usati. Se non sono confermati si tolgono o si ammorbidiscono. L'autorità è sempre anonima ("in una call, un'azienda con…").
- Caption breve, hashtag pochi e pertinenti.

### Tecnica comune

- Export **1080×1920**, sotto 100 MB. Mai 1440×2560.
- Sottotitoli grandi, dentro la **safe zone Instagram**, una keyword arancione `#FF5E1A` per riga, il resto bianco.
- Suoni ed effetti **molto più bassi della voce**; niente whoosh forti, niente pop continui.
- Una sola variante finale per video.

### Flusso di lavoro

- **Approvazione (linea A, sistema invariato)**: le proposte di copione con storyboard vanno nel **Cruscotto MIRA**, sezione "Da approvare" (collezione `approvazioni`). Gabriele le approva da lì in anticipo, così il calendario ha sempre 5–6 giorni programmati. Senza approvazione non si produce.
- **Approvazione (linea B)**: storyboard 9:16 su artifact Design "Gabriele NN · titolo", approvato con il commento "OK".
- **Pubblicazione (linea A, sistema invariato)**: Claude carica MP4 e cover su `main` (GitHub Pages) e programma i post su GHL (IG+FB, TikTok+YouTube) come prima; escono da soli all'orario. Niente Trial reels: l'account ha meno di 200 follower.
- **Revisione prima dell'uscita (linea A, deciso da Gabriele il 18/12)**: ogni Reel programmato va anche nel Cruscotto, sezione "Da guardare": anteprima 720p e cover in `anteprime/NN-slug.mp4|jpg` tra i file dell'artifact (i file di GitHub Pages lì dentro non si vedono) e un documento `revisione/NN-slug` con titolo, uscita, caption IG/FB e TikTok/YT, titolo YouTube, id dei due post GHL, stato `da_guardare`. Se Gabriele non tocca niente il Reel esce. Se preme "Blocca" entro le 17:00 del giorno di uscita, il controllo automatico delle 17:03 cancella i due post da GHL e il Reel si rifà secondo la sua nota. Le anteprime dei Reel già usciti si tolgono dall'artifact.
- **Repo pubblico**: qui ci vanno solo video, cover e regole generiche. Niente nomi di clienti o prospect, note di consegna, dati o frasi delle call. Le note di consegna (hook, angolo, CTA sì/no, modifiche) vanno in chat.
- Ogni feedback di Gabriele diventa regola permanente nella sezione della linea giusta.
- Trial reels: solo quando l'account supera i 200 follower; si giudicano contro altri trial, dentro la stessa linea.

## 2. Linea A — Mira Consulting · scenette AI

### Formato e metafora

- Scenette animate AI, formato leggero e riconoscibile, stessi dolori P1/P2.
- **Le metafore sono ammesse.** La metafora deve:
  1. agganciare P1 o P2 **entro i primi 3 secondi**: si capisce subito che parla di trattative, preventivi o commerciali;
  2. **filtrare pubblico B2B**: almeno un elemento che un titolare B2B riconosce (preventivo, commerciale, CRM, pipeline, cliente azienda) nell'hook, a schermo o nel parlato;
  3. chiudere riportando il dolore nell'azienda di chi guarda.
- Una metafora che piace a chiunque ma non fa pensare a un titolare B2B non si pubblica: porta reach dal pubblico sbagliato.
- Il meccanismo, quando compare, è sempre quello della sezione 1.
- Notizie e trend solo se agganciano P1/P2 (i vecchi 05 ORO, 06 Meta AI, 07 voucher sono il caso da non ripetere).
- Motore, template e formato del copione: `kit/engine.html` e `kit/README.md`. Il motore vive nel repo: ogni modifica si committa, mai lasciarlo solo in una sessione.
- Ritmo (approvato da Gabriele): un movimento di camera ogni 2–3 secondi, swish solo al cambio scena. Durata come i reel già nel repo, finché Gabriele non decide diversamente.
- **Stile grafico (scelto da Gabriele, stile C "Scenetta")**: personaggi piatti e ricorrenti (titolare, commerciale) dentro scene vere (ufficio, macchina), poi card grandi del meccanismo su fondo navy con griglia. Stessi personaggi in ogni video: sono la firma dell'account.
- **Camera viva**: scene su più piani di profondità (sfondo, personaggio, primo piano sfocato) con parallasse; zoom in e out, panoramiche destra/sinistra, swish rapidi con scia di movimento tra una scena e l'altra, card del meccanismo in leggera rotazione 3D. Titolo e sottotitoli restano fermi sopra la camera, con una sfumatura scura dietro i sottotitoli.
- **Quello che la voce nomina si vede** (feedback Gabriele): se si parla di nave, a schermo c'è la nave, grande e in movimento. Il commerciale si vede nella sua giornata vera: esce dall'appuntamento, telefona, guida, manda il vocale. Niente scene ripetute uguali: ogni scena aggiunge un momento della routine.
- **Più profondità**: stile cartoon classico con volume (ombre, luce da un lato), camera che ruota in 3D tra i piani, personaggi che camminano e si muovono. Non realistico.
- **Cambi scena dinamici** (feedback Gabriele, dal 47 in poi): ogni cambio scena ha un movimento deciso, alternando zoom in, zoom out, spostamento a destra e a sinistra, come nei reel virali del momento. Mai due cambi uguali di fila.
- **Scene disegnate (deciso da Gabriele il 18/12, dal 47 rifatto in poi)**: ogni reel della linea A si fa con `kit/scena.html` e un copione in `kit/scene/NN-slug.js`, con gli ambienti condivisi in `kit/scene/_lib.js`. Ogni scena si disegna per la sua frase: personaggi in posa e in movimento (camminano, parlano, reagiscono) e gli oggetti nominati grandi a schermo. Niente set già montati e riusati uguali (macchina, commerciale fermo fuori dall'ufficio), niente un oggetto solo per quasi tutto il video. Prima del render si controllano i fotogrammi: fumetti, cartelli e card non coprono facce né sottotitoli. Render: `ENGINE=scena.html node render.js scene/NN-slug.js out.mp4 voce.mp3 suoni.wav`; cover con `?clean=1`.
- Lo swish è visivo: il suono resta morbido e basso sotto la voce (vedi Tecnica comune).
- **CTA** (aggiornato da Gabriele, sostituisce il limite di 2 ogni 5 per la linea A): la CTA può esserci in ogni video. Si riusano sempre le stesse poche parole chiave, senza inventarne una nuova a video. Si chiede solo di commentare, mai di scrivere in DM. Chi commenta riceve la pagina che spiega il sistema. Ogni parola chiave in uso deve stare nel trigger del workflow GHL dei commenti prima che il post esca.
- **Caption** (feedback Gabriele): niente riferimenti alla metafora (nave, pizza, treno…), così Instagram non la indicizza sul pubblico sbagliato. Parla solo di azienda B2B, con le parole chiave del pubblico: titolare, imprenditore, commerciali, agenti, rete vendita, trattative, preventivi, follow-up, CRM, pipeline, clienti B2B, vendite. Le stesse parole chiave vanno negli hashtag.

### Metriche

- Si giudica su **reach, commenti, condivisioni e visite profilo**.
- Reach alta senza commenti né visite al profilo = la metafora non filtra: si corregge l'hook, non si scala.

### File

- `video/NN-slug.mp4` e `cover/NN-slug.jpg`, numerazione progressiva, slug che dice di cosa parla il video.
- Cover: fotogramma pulito (senza sottotitoli né barra) che rende l'idea del video, soggetto nella zona 3:4 della griglia (y 240–1680), generato con `kit/cover.js`.

## 3. Linea B — Personal brand Gabriele · talking head

### Contenuto

- Ogni video parte da una **scena commerciale reale**: commerciale in macchina, preventivo fermo, cliente in silenzio, CRM vuoto. **Mai da una metafora**; niente analogie generiche ("hai mai…" treno, idraulico, ristorante).
- Le scene sono ricostruzioni realistiche raccontate da Gabriele.
- Durata **55–75 secondi**. Quattro frasi slogan non sono uno script.
- Struttura: **scena reale → tensione → meccanismo → autorità → principio → domanda diagnostica**.
- **Hook controintuitivo**: ogni apertura ribalta una credenza ("Il CRM è vuoto e non è colpa dei commerciali"). Se è solo descrittivo, si riscrive.
- La domanda diagnostica si risponde con un dato o un nome dell'azienda di chi guarda, non con sì/no.
- Script in macro blocchi con pause in cui Gabriele guarda e riformula, azioni fisiche esplicite in ogni blocco.
- Non riscrivere né parafrasare le frasi di Gabriele: solo refusi da dettatura e, al massimo, titoli o singole parole.
- Vincolo di produzione: girato con Osmo alla scrivania, solo il telefono in mano, schermi non visibili, niente azioni al computer né split screen girati alla scrivania.

### Regole editoriali

- **Massimo 2 CTA in qualsiasi finestra di 5 video consecutivi** (rolling).
- Formati: almeno un **POV obiezione** per blocco; al massimo una **lista salvabile** ogni 5 video; **demo split prima/dopo** (grafica in montaggio) nei video con CTA.
- **Rotazione demo**: demo completa solo nei video con CTA. Negli altri un solo passaggio (P1 → Scheda; P2 → Alert o Agenda; commerciale in macchina → Vocale). Punto di vista alternato tra commerciale e titolare; nello stesso blocco di 5 non si ripete il passaggio.
- Se un video non può generare commenti da titolari o commerciali, salvataggi o visite profilo qualificate, non si pubblica.

### Montaggio

- **Bande nere volute** (firma del personal brand), **full screen su hook e chiusura**. Faccia protagonista, mai ridotta a striscia.
- Fondo navy `#002E5C` / nero, arancione `#FF5E1A`, verde `#00B67A` solo per elementi positivi, font **Poppins**, stesso template sempre.
- Hook nei primi 3 secondi con testo grande diverso dal sottotitolo; demo o prova (anche un flash della card) entro 7 secondi.
- Pause sopra 0,35 s tagliate. Voce sempre in primo piano.
- Domanda diagnostica a schermo da quando Gabriele la pronuncia fino all'ultimo fotogramma, minimo 3 s, massimo 15 parole.
- Cover: test A/B, video dispari con fotogramma pulito e video pari con titolo di 3–5 parole in stile bande nere. Decidono visite al profilo e follow da reel.

### Metriche

- Si giudica su **salvataggi, commenti qualificati, visite profilo e DM**. Le views fanno solo da contesto.
- Commento qualificato = di un titolare o commerciale, verificato dal profilo. Visita profilo qualificata = seguita da follow o DM.
- Si giudica a blocchi di 5 video confrontati con il blocco precedente. Tante views senza salvataggi né commenti qualificati = si corregge formato o hook, non si scala.

## 4. Checklist QC prima della consegna (sul file esportato)

**Sempre**
- [ ] Linea giusta (A o B) e regole di quella linea applicate.
- [ ] 1080×1920, sotto 100 MB, una sola variante.
- [ ] Sottotitoli grandi, in safe zone, una keyword arancione per riga.
- [ ] Effetti bassi sotto la voce.
- [ ] Nessuna promessa numerica, nessun keyword bait, nessun competitor nominato.
- [ ] Copione approvato (linea A: "Da approvare" nel Cruscotto MIRA; linea B: "OK" sull'artifact).

**Linea A**
- [ ] Il dolore P1/P2 è chiaro entro 3 secondi, con un elemento B2B riconoscibile.
- [ ] La chiusura riporta il dolore nell'azienda di chi guarda.
- [ ] `video/NN-slug.mp4` e `cover/NN-slug.jpg` con fotogramma pulito.

**Linea B**
- [ ] Scena reale, hook controintuitivo, 55–75 s, struttura completa.
- [ ] Bande nere con full screen su hook e chiusura, faccia leggibile.
- [ ] Demo secondo rotazione; CTA solo dentro il limite rolling.
- [ ] Domanda a schermo fino alla fine, minimo 3 s, massimo 15 parole.
- [ ] Pause sopra 0,35 s tagliate.
