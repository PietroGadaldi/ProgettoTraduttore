# VocalTranslate

Applicazione web che prende testo (digitato o da microfono), lo invia al backend e mostra la traduzione nella lingua selezionata.

## Funzioni del codice

### Backend (`backend/app.py`)

- Espone endpoint HTTP con Flask:
  - `POST /translate`: riceve `text`, `target_lang`, `source_lang`; traduce con Google Translate tramite `deep-translator` e restituisce `translated_text`.
  - `GET /health`: restituisce stato servizio e configurazione base.
  - `GET /languages`: restituisce lingue supportate e mapping nome→codice.
- Valida input:
  - testo non vuoto;
  - lunghezza massima (`MAX_TEXT_LENGTH`);
  - lingua di destinazione supportata.
- Gestisce errori in modo uniforme con risposta JSON (`status: error`).

### Frontend (`frontend/src/App.jsx`)

- Gestisce UI e stato applicazione (`transcript`, `translation`, `targetLang`, `isLoading`, `error`).
- Acquisisce voce con `SpeechRecognition` e imposta il testo input.
- Invia richieste al backend con `fetch` verso `/translate`.
- Avvia traduzione in tre casi:
  - quando arriva testo dal microfono;
  - quando il textarea perde il focus;
  - quando cambia la lingua nel menu a tendina (se c’è testo).
- Riproduce la traduzione con `SpeechSynthesis` usando la voce della lingua selezionata.

### Bootstrap e stile

- `frontend/src/main.jsx`: monta il componente React principale.
- `frontend/src/styles.css`: stile completo dell’interfaccia.

## Struttura attuale del progetto

```text
ProgettoTraduttore/
├── backend/
│   ├── .gitignore
│   ├── app.py
│   ├── requisiti.txt
│   └── __pycache__/              (generata automaticamente)
├── frontend/
│   ├── .gitignore
│   ├── dist/                     (output build)
│   ├── index.html
│   ├── node_modules/             (dipendenze installate)
│   ├── package-lock.json
│   ├── package.json
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── vite.config.js
└── README.md
```
