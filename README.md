# English Every Day

Progressive Web App per un percorso di inglese strutturato sui sei livelli CEFR/QCER (A1–C2), con interfaccia italiana e uso da browser o iPhone.

## Struttura didattica
- Sei livelli selezionabili; il percorso B1 attualmente disponibile contiene 7 unità.
- A1, A2, B2, C1 e C2 sono organizzati in 90 unità ciascuno.
- Ogni unità presenta lessico, frasi modello e un focus grammaticale.
- Sintesi vocale inglese, ripetizione con microfono e modalità di ascolto guidato con rivelazione della frase dopo l’ascolto (funzioni dipendenti dal browser).
- Test giornalieri, settimanali e finale; storico e progressi distinti per livello.
- I dati di avanzamento restano nel browser e non vengono sincronizzati tra dispositivi.

## Stato editoriale: lavoro in corso

**Verifica correttiva:** il file `lessons.js` contiene 7 unità B1, non 30. L'app ora converte i dati testuali di queste unità nel formato utilizzato dal motore delle lezioni e mostra un esercizio grammaticale con soluzione spiegata, una comprensione scritta con domanda specifica e un ascolto basato sullo stesso brano per ciascuna delle 7 unità. Questo non estende il percorso a 90 giorni.
Le lezioni dei livelli A1, A2, B2, C1 e C2 mostrano ora obiettivo comunicativo, focus grammaticale, nota esplicativa e attività di produzione, oltre a una modalità di ascolto guidato. La struttura contiene 90 unità per ciascuno di questi livelli.

Questa implementazione non va ancora considerata una certificazione di qualità editoriale: il repertorio lessicale dei cinque percorsi è ancora limitato e riutilizzato tra più giornate; le frasi sono in parte costruite da modelli. Il percorso B1 attualmente contiene 7 unità. Restano da completare l’estensione del B1 da 7 a 90 unità, la riscrittura autoriale e la revisione linguistica delle 90 unità degli altri livelli, l’ampliamento del lessico distinto, dialoghi originali e una verifica completa su dispositivi e browser. Non presentiamo quindi il corso come finito finché questi controlli non sono superati.

## Pubblicazione con GitHub Pages
Repository: https://github.com/gz74f7fgrz-lab/english-every-day  
App: https://gz74f7fgrz-lab.github.io/english-every-day/

## Installazione su iPhone
Aprire il link in Safari, premere **Condividi → Aggiungi alla schermata Home**.

## Privacy e compatibilità
I progressi sono memorizzati in localStorage. La sintesi vocale e il riconoscimento dipendono dalle funzionalità disponibili nel browser e dalle autorizzazioni concesse.