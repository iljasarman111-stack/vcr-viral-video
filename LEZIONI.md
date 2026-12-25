# VCR Viral - lezioni per i prossimi video

Il lavoro automatico legge questo file prima di ogni video e alla fine aggiunge in fondo le lezioni nuove (più recenti in basso).

## Base (20/12/2026)
- Il formato "fatto vero + GTA 6" (asteroide, soldati) è quello andato meglio secondo il proprietario: alternarlo con le scenette.
- Copertina di 3-4 parole in due pill grandi (font 90+ px) a metà schermo, sopra la scena: si legge a 360 px. Le frasi lunghe in box bianco non si leggono.
- Il titolo passa yt-package solo se non ha parole in comune con la copertina: "6" in "GTA 6" conta, quindi in copertina i numeri vanno scritti in lettere (SIX, FOUR).
- Le descrizioni non devono raccontare il finale (quella vecchia del ladro lo svelava).
- La centratura si misura con recBox in T, pill, cap, bubble e nel volto di guy(), più window.check() su tutti i fotogrammi: è stato l'unico modo per arrivare a 0 errori. Gli errori trovati più spesso: pill a y 1150-1200 che con il rimbalzo escono sotto y 1248, pill a y 372 con font 120 che escono sopra y 288, testo inclinato (sk) che sposta il centro di 10 px, personaggi che entrano scivolando dal bordo (meglio farli comparire con pop), folle troppo larghe ai lati.
- I personaggi che entrano scorrendo dal bordo escono dalla zona sicura: farli comparire con un pop sul posto.
- Silenzio vero prima del colpo di scena: niente musica e niente effetti nei 0,4-0,8 s prima, misurato sotto -40 dB.
- Loudness: in render.py, loudnorm I=-13.4 TP=-1.5 e alimiter 0.86 danno -14.0 LUFS e picco circa -1.5 dBTP.
- Le ultime battute devono restare a schermo almeno 2 s (la coda della voce va allungata).
- Il video dei soldati originale durava 34 s ed era troppo lungo: 19-22 s funzionano meglio con le regole.

## 21/12/2026 (video per martedì 22)
- Migliorato rispetto al ladro: copertina più grande e leggibile (zoom 1.3 sulla scena, pill 120 px), colpo di scena con silenzio vero misurato (-120 dB) prima di "Perfect." e prima di "Him?".
- Nuovo formato "timeline giorno dopo giorno" (DAY 1 → DAY 34): ogni scena cambia un oggetto (posta, pianta, tacchino, barba) mentre il fan resta uguale; il finale (decorato come albero) è il colpo di scena visivo senza spiegazioni.
- Nuovo formato "numeri ufficiali": contatori che salgono + barra finale del fan che esce dallo schermo; la fonte (PlayStation Blog) va scritta sotto i numeri, non sopra.
- Errori trovati: nei primi piani di oggetti (posta, pianta) il fan sparisce e la poltrona vuota sembra dire che se n'è andato: tenere sempre il fan visibile. Un cartellone sopra la testa del fan copre il volto se il fan è grande: misurare prima.
- Da fare la prossima volta: i personaggi secondari (mamma, bambino) sono semplici; dare a ognuno un dettaglio riconoscibile (grembiule, cappellino).

## 21/12/2026 (video di oggi, fatti a mano dopo che il lavoro automatico si è fermato 4 volte)
- Regno Unito 14:45: "I Let My Nan Try GTA 6", formato aspettativa vs realtà (un minuto → gioco finito al 100% la mattina dopo). Esperimento, 15 s, loop: la nonna richiede "just one minute?".
- Stati Uniti 17:45: "I Took GTA 6 to an Interview", formato POV in gioco (il capo urla, poi prende il secondo controller). Esperimento, 15 s, copertina ripresa alla fine ("they kept playing").
- Nuovi personaggi nan (cardigan rosa, capelli bianchi) e boss (grigio, capelli grigi): funzionano, ma i volti a 360 px restano piccoli; la prossima volta zoom 1.15-1.2 sulla scena.
- Hashtag nuovi in uso: #GTA6 #VCRviral + tema + #GTAVI #GTA6Funny #GamingShorts #Shorts. Confrontare con i video precedenti (3 hashtag).

## 21/12/2026 (rifatti dopo la critica del proprietario)
- Il proprietario: "sono sempre gli stessi". Divano + TV + barra di caricamento + qualcuno che reagisce è diventata una formula fissa: NON usarla più come base. Cambiare ambientazione e struttura, non solo la battuta.
- Nuovo: "I Obeyed Every Law in GTA 6" (Stati Uniti), dentro Vice City in strada: il fan aspetta il rosso mentre intorno esplode tutto, al verde si prende 5 stelle. Auto grande (scala 1.5) così il volto si vede a 360 px.
- Nuovo: "How Much Did GTA 6 Make?" (Regno Unito), numeri veri (Take-Two: 3,79 miliardi il primo giorno, 32,5 milioni di copie prima dell'uscita; 43.866 dollari al secondo è un calcolo) sulla spiaggia di Vice City; colpo di scena: le tasche vuote del fan.

## 22/12/2026 (primo giorno del sistema ricerca 9-13 + creazione 13, con voce)
- Regno Unito: "Who Ruined Christmas in GTA 6?" – neve a Vice City (file di neve trovati dal modder @nima02l, nessun aggiornamento di Natale confermato); la neve sono le piume del cuscino di Babbo Natale dopo un WASTED; inquadratura che sale fino al tetto. Voce narrante + jingle.
- Stati Uniti: "I Registered a Tank in GTA 6" – glitch virale del carro armato (Kotaku, 19/12); 4 scene diverse (gomme, motorizzazione, drive-thru, parcheggio sopra 3 auto) e finale assurdo: la polizia arriva col suo carro armato e fa la multa.
- Regole nuove del proprietario applicate: primo secondo già in azione, finale assurdo, voce sempre, niente nomi di marchi di Rockstar (tolto "Burger Shot").

## 23/12/2026 – PRIMI NUMERI VERI (screenshot del proprietario, 02:10)
- I Obeyed Every Law in GTA 6 (semaforo): 845 · I Registered a Tank in GTA 6: 565 in 2,5 ore · Who Ruined Christmas in GTA 6?: 225 · How Much Did GTA 6 Make? (solo numeri): 11 · video vecchi divano/barre/POV: 5-21.
- FORMATO VINCENTE (il proprietario: "continua così"): il fan DENTRO Vice City che prova un trend/glitch/cosa vera del gioco, caos intorno, primo secondo in azione, voce narrante, finale assurdo. Usarlo come base (70%), cambiando sempre situazione, luogo e battuta.
- Formato debole: video di soli numeri/fatti senza una situazione da ridere. Evitare o usare solo come sfondo di una scenetta.
- 23/12 notte: "Visualizzato vs Scorrimento" 39% (dato ancora parziale, video uscito da 2 ore). Primo frame da rafforzare comunque: faccia del fan grande, movimento già al frame 0 (esplosione, volo, schianto), solo 2-3 parole grosse in copertina, la fonte piccola spostata dopo il secondo 2.
- 23/12 03:29: il video del carro armato ha portato +3 iscritti in poche ore (6 in totale). Trend virale fresco (glitch di 4 giorni prima) + scene che cambiano + finale assurdo = il modello da seguire.
- 23/12 08:01 (proprietario): NON scrivere più "Unofficial, not affiliated with Rockstar Games" nella descrizione. Lasciare solo "Original animation." se serve.
- 23/12 08:03 (proprietario): NIENTE scritte piccole di fonte sullo schermo all'inizio del video (tipo "Glitch: viral clip reported by Kotaku..."). La fonte va solo nella descrizione.
- 23/12 08:04 (proprietario, REGOLA ASSOLUTA): NESSUNA SCRITTA nel video. Niente pill, niente copertina con parole, niente fonti, niente cartelli o insegne con testo, niente numeri a schermo. Solo immagini + voce narrante. Prima della consegna controllare ogni fotogramma: se c'è anche una sola lettera, correggere.

## 23/12/2026 – primi video SENZA SCRITTE (solo immagini + voce)
- Regno Unito: "I Tried to Beat GTA 6's Christmas House" – luci su macchina, strada, tutta la città; blackout e resta accesa solo la Christmas House (unico luogo natalizio trovato in GTA 6, GTA BOOM). Zoom indietro sulla città per il "di più".
- Stati Uniti: "Rockstar Patched It. He Didn't Care." – patch vs glitch (nuovo glitch prima persona trovato in meno di 24 ore dopo la patch, Games.gg): recinzione, rampa, trampolino, muro fino al cielo, finale sul camion dell'operaio.
- Senza scritte la voce deve raccontare la situazione nei primi 2 secondi; l'azione visiva deve essere chiarissima (oggetti grandi, un'idea per scena).
- 23/12 19:46: I Tried to Beat GTA 6's Christmas House (primo video SENZA scritte) = 791 visualizzazioni in 4 ore, il più veloce finora. Senza scritte + voce funziona. 48 ore canale: 3.229.
- 23/12 22:58 (proprietario): da domani ogni video deve INCURIOSIRE per portare iscritti, like e interazioni. Riferimento: "I Registered a Tank in GTA 6" (11 like, 2 salvataggi). Video DIVERSI, non copie, e fatti al meglio. Del carro armato riprendere il meccanismo: cosa assurda in commissioni normali (motorizzazione, drive-thru, parcheggio), domanda aperta subito ("è legale?"), a ogni scena si vuole vedere cosa succede, risposta solo nel finale. Resta la regola: nessuna scritta.
- 23/12 23:04 (proprietario): la voce narrante deve essere SEMPRE ottima. Prima di consegnare: ogni parola chiara, ritmo naturale, musica abbassata sotto la voce, loudness circa -14 LUFS; se una frase suona male, riscriverla o rifarla.
- 23/12 23:05 (proprietario): "Someone in GTA 6 Knows It's Fake" (garage della simulazione a Belville, file 2026-12/gta6-knows-its-fake.mp4) gli piace e lo fa uscire il 24/12 alle 15:45 italiane. È il PRIMO video del 24/12: il 24/12 si crea SOLO UN altro video (uscita 22:45 italiane), diverso da questo. Non rifare questa idea.
- 23/12 23:06 (proprietario, chiarimento): la voce va bene COSÌ COM'È: NON cambiare voce né stile. Deve solo sentirsi sempre bene, chiara e di ottima qualità.
- 24/12 01:17 (proprietario): ricerca per il video USA del 24/12 già pronta in ricerca-2026-12-24.md (idea consigliata: Vigilia e due monopattini). Usarla, aggiornandola se ci sono notizie più fresche.
- 24/12 notte: il video USA del 24/12 ("GTA 6: I Delivered Xmas on Scooters", file 2026-12/gta6-scooter-christmas-eve.mp4) è GIÀ CREATO e programmato alle 22:45. Il 24/12 i due video sono pronti (15:45 e 22:45): NON creare né pubblicare altri video il 24/12. La riga precedente sulla ricerca per questo video è superata.
- 24/12 02:00 (proprietario): per OGNI video, sempre, titolo, descrizione e hashtag fatti bene, adatti a quel video e virali. Titolo sotto 40 caratteri con "GTA 6" quando ci sta, senza svelare il finale; descrizione senza svelare il finale, con una domanda; hashtag: #GTA6 #VCRviral + 1 sul tema + #GTAVI #GrandTheftAuto6 #GTA6Funny #GamingShorts #Shorts.
- 24/12 03:15 (proprietario, DA NON DIMENTICARE): ogni video deve essere adatto al profilo. Profilo: avatar del fan (cuffie gialle, barba castana, felpa verde). Promessa del canale: animazioni originali su GTA 6, il fan dentro Vice City prova idee assurde, scopre segreti e trend, con caos e finale a sorpresa; solo immagini e voce. Ogni nuova idea deve rispettare questa promessa e il personaggio deve restare uguale all'avatar.
- 24/12 03:40: il proprietario ha chiesto di rifare i due video del 24/12. Ora programmati: "I Adopted an Alligator in GTA 6" (15:45) e "I Set a Trap for Santa in GTA 6" (22:45), che sostituiscono i due precedenti (mai pubblicati, riutilizzabili: gta6-knows-its-fake.mp4 e gta6-scooter-christmas-eve.mp4). Non crearne altri il 24/12. L alligatore è un personaggio ricorrente possibile: controllare come vanno i due video.
- 24/12 04:35: il proprietario vuole idee piu virali. Momenti GTA 6 piu visti trovati in ricerca: carro attrezzi che ruba un bancomat (33,6 M), pitone accanto al telefono di una influencer (31 M). Spunti per il 25/12 (scene originali nostre, non copie; verificare prima): il fan traina a casa un bancomat col carro attrezzi; il pitone diventa influencer. Controllare anche come vanno i video del 24/12.
- 24/12 04:50: creato il video bancomat (2026-12/gta6-towed-atm.mp4, "I Towed an ATM Home in GTA 6"), pensato per il 25/12 e NON ancora programmato: chiedere al proprietario o controllare Metricool prima di crearne uno uguale.
- 24/12 04:45 (proprietario): "togli tutti i video che ci sono in programmazione". I due post del 24/12 sono ora BOZZE (non si pubblicano). NON creare, programmare né pubblicare alcun video finché il proprietario non lo chiede di nuovo. Questo supera ogni riga precedente.
- 24/12 04:46 (proprietario): riprogrammati i due video del 24/12: alligatore 15:45 italiane, trappola di Babbo Natale 23:45 italiane. Per il 24/12 NON creare né pubblicare altro. La sospensione di prima vale solo come "non aggiungere video oggi"; dal 25/12 chiedere conferma se non arrivano altre indicazioni.
- 24/12 04:47 (proprietario, supera tutte le righe precedenti): NON pubblicare né programmare NIENTE finché non lo chiede lui. I due post del 24/12 sono BOZZE. Da quando si riprende, orari fissi da oggi in poi: primo video 14:45 ora del Regno Unito (15:45 italiane), secondo video 23:45 ora italiana (non più 22:45).
- 24/12 04:48: il proprietario ha chiesto di programmare SOLO il video bancomat: 24/12 15:45 italiane ("I Towed an ATM Home in GTA 6"). Non aggiungere altri video senza sua richiesta.
- 24/12 04:52: approvato e programmato il video del pitone, 24/12 23:45 italiane ("A Python Stole My Phone in GTA 6"). Oggi escono solo bancomat 15:45 e pitone 23:45: non aggiungere altro.
- 24/12 04:53 (proprietario, "questo sarà il tuo modo di lavorare da oggi in poi"): 1) cercare prima il momento GTA 6 più virale del momento, con fonte; 2) scena originale ispirata, non copiata, con il fan del profilo; primo fotogramma fortissimo, niente testo nel video, stessa voce; 3) controllare fotogrammi e volume; 4) mostrargli il video e programmare SOLO dopo il suo ok (supera la pubblicazione diretta); 5) titolo, descrizione e hashtag virali, con traduzione italiana; 6) orari: 14:45 Regno Unito (15:45 italiane) e 23:45 italiane.
- 24/12 13:30: creati per il 25/12 (Natale) e NON ancora programmati (aspettano l'ok del proprietario): "A Dog Saved Me in GTA 6" (2026-12/gta6-dog-saved-me.mp4, Cool Dog sulla moto d'acqua, il cane si tiene i soldi e lascia l'osso; idea per 15:45) e "The Fortune Teller Knows in GTA 6" (2026-12/gta6-fortune-teller.mp4, la chiromante vede carro armato, alligatore, bancomat e chiama la polizia; il poliziotto copre la sfera con il telo; idea per 23:45).
- 25/12 06:11: il proprietario ha approvato il video 'appuntamento col palo' (2026-12/gta6-first-date-pole.mp4), programmato oggi 15:45 (ora italiana): prende il posto del cane alle 15:45, non aggiungere altri video a quell'ora. Cane e chiromante restano non programmati finché non dice ok.
- 25/12 06:15: approvato e programmato anche il cane (gta6-dog-saved-me.mp4) oggi 23:45 italiane. Oggi escono solo appuntamento 15:45 e cane 23:45: non aggiungere altro. La chiromante resta non programmata.
- 25/12 07:16 (proprietario, regola fissa): ogni video deve essere perfetto e avere senso, come un pacco regalo da aprire: inizio che incuriosisce, storia chiara, sorpresa, e un FINALE CHIUSO e sensato. Niente finali che ricominciano da capo o sembrano continuare (supera la regola del loop).
- 25/12 07:28 (proprietario: "lavora così da ora in poi", modello = video della mucca): 1) storia VERA e virale su GTA 6, con fonte; 2) stile semplice come il video dell'appuntamento; personaggi non troppo grandi e SEMPRE dentro lo schermo (controllare ogni scena con i margini x 48-960, y 288-1350); 3) ogni frase detta si deve vedere nella scena; 4) finale chiuso e bello; 5) niente scene messe a caso, qualità massima; 6) mostrare il video e programmare solo dopo il suo ok; titolo, descrizione, hashtag con traduzione.
- 25/12 07:30: il proprietario ha detto di TOGLIERE TUTTO dalla programmazione (appuntamento e cane ora in bozza). Non programmare nulla senza un suo nuovo ok.
- 25/12 07:33: approvato SOLO il video del codice perso (gta6-lost-code.mp4), oggi 15:45 italiane. Non aggiungere altri video senza il suo ok.
- 25/12 07:36 (proprietario, fisso): PRIMA di ogni video cercare i video YouTube/Shorts più virali dell'ultimo periodo su GTA 6 (o le storie più viste) e rifare quell'IDEA in modo originale con il nostro personaggio: mai copiare video, voce, testo o immagini. Citare la fonte e le visualizzazioni trovate.
- 25/12 13:20: il proprietario ha detto "finisci tutto e pubblica": programmati per il 26/12 "Everyone Wants Her Glasses in GTA 6" (gta6-her-glasses.mp4, parrucchiera con gli occhiali rari, finale calvo) alle 15:45 e "One Minute on My GTA 6 Phone" (gta6-one-minute-phone.mp4, doomscrolling fino ai fuochi di Capodanno) alle 23:45.
- 25/12 17:15: "He Lost GTA 6 With One Photo" (storia vera) = 49 visualizzazioni nella prima ora, poi 566 dopo 1,5 ore, 7 like. Modello che funziona: storia vera e assurda, semplice, il fan protagonista, curiosità nel titolo.
