# English Every Day

Progressive Web App per lo studio dell'inglese con interfaccia italiana, sei livelli selezionabili (A1–C2) e fruizione da browser/iPhone.

## Stato reale dei contenuti — audit 1 gennaio 2027

| Livello | Unità | Voci lessicali | Lemmi distinti | Frasi | Frasi distinte |
|---|---:|---:|---:|---:|---:|
| A1 | 90 | 1.350 | 105 | 1.350 | 1.350 |
| A2 | 90 | 1.350 | 105 | 1.350 | 1.350 |
| B1 | 30 | 450 | da verificare | 450 | da verificare |
| B2 | 90 | 1.350 | 105 | 1.350 | 1.350 |
| C1 | 90 | 1.350 | 105 | 1.350 | 1.350 |
| C2 | 90 | 1.350 | 105 | 1.350 | 1.350 |

**Questa versione non è ancora un corso completo di qualità editoriale.** I cinque percorsi A1/A2/B2/C1/C2 hanno 105 lemmi per livello ripetuti nel percorso; le 1.350 frasi per livello sono ottenute da una banca di 15 strutture ricorrenti adattate ai temi e non sono 1.350 esempi scritti e revisionati individualmente. Il B1 contiene 30 unità, non 90. Nei percorsi A1/A2/B2/C1/C2 non sono ancora presenti comprensioni scritte e ascolti con domande e feedback per ogni unità. Il motore di ascolto usa la sintesi vocale del browser: non equivale a registrazioni di parlanti madrelingua.

## Funzioni applicative disponibili
- Selezione del livello e avanzamento separato per percorso.
- 15 vocaboli e 15 frasi per unità nei cinque percorsi da 90 unità; 15+15 nel B1 disponibile.
- Focus grammaticali e note esplicative nei percorsi che li prevedono.
- Sintesi vocale inglese e, dove supportato, riconoscimento vocale tramite browser.
- Test giornalieri, settimanali e finale; storico locale dei risultati.

## Criteri di completamento editoriale
Un livello potrà essere dichiarato completo soltanto quando:
1. B1 avrà 90 unità effettive.
2. Ogni unità avrà lessico contestualizzato e non riciclato artificialmente.
3. Dialoghi ed esempi saranno autonomi, naturali e revisionati; niente frasi ottenute sostituendo parole in modelli fissi.
4. Ogni focus grammaticale includerà spiegazione, esercizi progressivi, soluzione e motivazione dell'errore.
5. Ogni unità includerà una comprensione scritta e un ascolto distinti, con domande specifiche, risposte e feedback.
6. La progressione sarà verificata rispetto ai descrittori QCER pertinenti. L'audit automatico controlla struttura e duplicazioni, non certifica la qualità linguistica né attribuisce una certificazione QCER.
7. Saranno eseguiti controlli automatici e revisione umana finale su grammatica, lessico, traduzioni, livello, coerenza e accessibilità.

## Audit tecnico
Eseguire `quality-audit.js` nella console del browser dopo il caricamento dei file dell'app. Il rapporto evidenzia copertura e duplicazioni; un esito strutturale positivo non sostituisce la revisione editoriale.

## Pubblicazione
Repository: https://github.com/gz74f7fgrz-lab/english-every-day  
App: https://gz74f7fgrz-lab.github.io/english-every-day/

## iPhone
Aprire il link in Safari, premere **Condividi → Aggiungi alla schermata Home**.

## Privacy e compatibilità
I progressi sono memorizzati in `localStorage` sul dispositivo e browser in uso. Sintesi vocale e riconoscimento dipendono da browser, sistema operativo e autorizzazioni.
