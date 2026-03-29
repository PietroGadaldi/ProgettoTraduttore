# VocalTranslate

**Traduttore vocale e testuale multilingue** – Un'applicazione web completa che permette di tradurre testo tramite input testuale o riconoscimento vocale in più di 20 lingue. L'applicazione combina un backend Python robusto con un frontend React moderno e intuitivo.

---

## 🎯 Descrizione del Progetto

VocalTranslate è un'applicazione full-stack progettata per fornire traduzioni rapide e affidabili. Le caratteristiche principali sono:

- **Input flessibile**: Inserisci testo manualmente o usa il riconoscimento vocale
- **Traduzione istantanea**: Traduzioni in tempo reale tramite Google Translate
- **Supporto multilingue**: Oltre 20 lingue disponibili
- **Riproduzione vocale**: Ascolta le traduzioni con sintesi vocale naturale
- **Interfaccia intuitiva**: Design pulito e reattivo basato su React

---

## ⚙️ Come Funziona

### Flusso Dati Generale

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Input testuale/vocale → Validazione → Stato React  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────┬──────────────────────────────────┘
                          │ POST /translate (JSON)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND (Flask + Python)                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Validazione input → Google Translate → JSON         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────┬──────────────────────────────────┘
                          │ Response JSON
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Visualizza traduzione → Sintesi vocale (opzionale)  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Architettura Tecnica

### Backend (backend/app.py)

**Stack tecnologico:**
- **Flask**: Framework web leggero per gli endpoint HTTP
- **Flask-CORS**: Gestisce le richieste cross-origin
- **deep-translator**: Libreria Python per accedere a Google Translate
- **python-dotenv**: Gestione delle variabili di ambiente

**Funzionalità principali:**

1. **Endpoint POST `/translate`**
   - Riceve: `text` (testo da tradurre), `target_lang` (lingua destinazione), `source_lang` (lingua sorgente, opzionale)
   - Validazioni:
     - Controlla che il testo non sia vuoto
     - Limita la lunghezza massima a 5000 caratteri
     - Verifica che la lingua di destinazione sia supportata
   - Restituisce: JSON con testo tradotto, stato e provider

2. **Mapping lingue**
   - Converte nomi italiani a codici ISO 639-1:
     - "inglese" → "en", "francese" → "fr", ecc.
   - Supporta 20+ lingue globali

3. **Gestione errori**
   - Risposta JSON standardizzata con campo `status: "error"`
   - Messaggi di errore descrittivi per debugging

4. **Google Translate fallback**
   - Se la traduzione diretta fallisce, ritenta con rilevamento automatico della lingua

**Esempio di richiesta/risposta:**

```json
POST /translate
{
  "text": "Ciao, come stai?",
  "target_lang": "inglese",
  "source_lang": "italiano"
}

Response:
{
  "translated_text": "Hello, how are you?",
  "status": "success",
  "provider": "google-deep-translator"
}
```

### Frontend (frontend/src/App.jsx)

**Stack tecnologico:**
- **React 19**: Libreria UI con hook moderni
- **Vite**: Build tool ultra-veloce per sviluppo e produzione
- **Lucide React**: Icone SVG scalabili e coerenti
- **Web APIs**:
  - `SpeechRecognition`: Riconoscimento vocale nativo del browser
  - `SpeechSynthesis`: Sintesi vocale nativa del browser
  - `Fetch API`: Comunicazione con il backend

**Componenti e stato:**

```javascript
// State management
const [transcript, setTranscript]         // Testo riconosciuto dal microfono
const [translation, setTranslation]       // Testo tradotto
const [targetLang, setTargetLang]        // Lingua selezionata
const [isLoading, setIsLoading]          // Stato di caricamento
const [error, setError]                   // Messaggi di errore
```

**Flussi principali:**

1. **Riconoscimento vocale**
   - Inizializzazione di `SpeechRecognition` con la lingua italiana
   - Click sul pulsante microfono → avvia ascolto
   - Al termine: estrae il testo e lo invia al backend

2. **Traduzione automatica**
   - Attivata in 3 momenti:
     - Dopo riconoscimento vocale
     - Quando il textarea perde il focus
     - Quando cambia la lingua selezionata

3. **Sintesi vocale**
   - Riproduce la traduzione con `SpeechSynthesis`
   - Seleziona automaticamente la voce corrispondente alla lingua

4. **Gestione errori**
   - Mostra messaggi chiari all'utente per browser non supportati o errori di rete

**Linguaggi e configurazioni vocali:**

```javascript
const LANGUAGE_OPTIONS = [
  { value: 'inglese', label: 'Inglese', ttsLang: 'en-US' },
  { value: 'spagnolo', label: 'Spagnolo', ttsLang: 'es-ES' },
  // ... 18+ lingue
]
```

---

## 📁 Struttura del Progetto

```
ProgettoTraduttore/
├── backend/
│   ├── app.py                    # Applicazione Flask principale
│   ├── requisiti.txt             # Dipendenze Python (pip)
│   ├── .gitignore
│   └── __pycache__/              # Cache Python (generata automaticamente)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Componente React principale
│   │   ├── main.jsx              # Entry point React
│   │   └── styles.css            # Stili globali
│   │
│   ├── public/
│   │   └── favicon.svg           # Icona dell'app
│   │
│   ├── dist/                     # Build output (generata da Vite)
│   ├── index.html                # HTML template
│   ├── package.json              # Dipendenze Node.js
│   ├── package-lock.json
│   ├── vite.config.js            # Configurazione Vite
│   ├── .gitignore
│   └── node_modules/             # Dipendenze npm (generata automaticamente)
│
└── README.md                     # Questa documentazione
```

---

## 🚀 Installazione e Avvio

### Prerequisiti

- **Python 3.8+** per il backend
- **Node.js 16+** per il frontend
- **pip** e **npm** inclusi in Python e Node.js

### Configurazione del Backend

1. Entra nella directory backend:
   ```bash
   cd backend
   ```

2. Crea un ambiente virtuale:
   ```bash
   python -m venv .venv
   ```

3. Attiva l'ambiente virtuale:
   - **Windows (PowerShell):**
     ```bash
     .\.venv\Scripts\Activate.ps1
     ```
   - **Windows (CMD):**
     ```bash
     .venv\Scripts\activate.bat
     ```
   - **Linux/Mac:**
     ```bash
     source .venv/bin/activate
     ```

4. Installa le dipendenze:
   ```bash
   pip install -r requisiti.txt
   ```

5. (Opzionale) Crea un file `.env` per configurazione personalizzata:
   ```env
   GOOGLE_TRANSLATE_SOURCE=it
   FLASK_ENV=development
   ```

6. Avvia il server Flask:
   ```bash
   python app.py
   ```
   Il backend sarà disponibile a `http://localhost:5000`

### Configurazione del Frontend

1. Entra nella directory frontend:
   ```bash
   cd frontend
   ```

2. Installa le dipendenze npm:
   ```bash
   npm install
   ```

3. Avvia il development server:
   ```bash
   npm run dev
   ```
   Il frontend sarà disponibile a `http://localhost:5173`

4. Per build di produzione:
   ```bash
   npm run build
   ```
   Output in `frontend/dist/`

---

## 📦 Dipendenze

### Backend (backend/requisiti.txt)

| Pacchetto | Versione | Scopo |
|-----------|----------|-------|
| flask | Latest | Framework web |
| flask-cors | Latest | Gestione CORS |
| python-dotenv | Latest | Variabili di ambiente |
| deep-translator | Latest | API Google Translate |

### Frontend (frontend/package.json)

| Pacchetto | Versione | Scopo |
|-----------|----------|-------|
| react | ^19.2.4 | Libreria UI |
| react-dom | ^19.2.4 | Rendering React |
| lucide-react | ^0.577.0 | Icone scalabili |
| vite | ^8.0.0 | Build tool (dev) |
| @vitejs/plugin-react | ^6.0.0 | Plugin React per Vite |

---

## 🌍 Lingue Supportate

L'applicazione supporta traduzione in/da le seguenti lingue:

| Lingua | Codice |
|--------|--------|
| Italiano | it |
| Inglese | en |
| Spagnolo | es |
| Francese | fr |
| Tedesco | de |
| Portoghese | pt |
| Russo | ru |
| Giapponese | ja |
| Cinese (Semplificato) | zh-CN |
| Arabo | ar |
| Hindi | hi |
| Coreano | ko |
| Turco | tr |
| Greco | el |
| Svedese | sv |
| Polacco | pl |
| Olandese | nl |
| Indonesiano | id |
| Tailandese | th |
| Vietnamita | vi |

---

## 🎨 Funzionalità Principali

### 1. Input Testuale
- Digita o incolla testo nel textarea
- Traduzione automatica al blur (perdita del focus)

### 2. Input Vocale
- Pulsante microfono per avviare il riconoscimento
- Supporta solo lingua italiana come input vocale
- Trascrizione automatica nel textarea

### 3. Selezione Lingua
- Dropdown con 20+ lingue
- Traduzione istantanea al cambio
- Cambio voce riproduzione al cambio lingua

### 4. Riproduzione Vocale
- Pulsante play per ascoltare la traduzione
- Voce naturale corrispondente alla lingua

### 5. Gestione Errori
- Messaggi chiari per errori di rete
- Segnalazione di browser non supportati
- Validazione input lato client e server

---

## 📋 Limitazioni e Note

- **Lunghezza massima**: 5000 caratteri per richiesta
- **Riconoscimento vocale**: Solo in italiano (modello browser)
- **Browser support**: Richiede browser moderno con Web APIs
- **API Google Translate**: Dipende dalla disponibilità del servizio

---

## 🔐 Considerazioni di Sicurezza

- Validazione input su server e client
- CORS configurato per proteggere da richieste non autorizzate
- Input sanitizzato prima di elaborazione
- Limite di lunghezza testo per prevenire DoS

---

## 📝 Note di Sviluppo

- Il backend è stateless (nessun database)
- Frontend comunica tramite REST API
- Configurazione CORS consente localhost per sviluppo
- Per produzione, aggiornare CORS_ORIGINS nella configurazione Flask

---

## 👨‍💻 Come è Stato Realizzato

### Processo di Sviluppo

1. **Backend Development** (Python/Flask)
   - Creazione endpoint REST `/translate` con validazione robusta
   - Integrazione libreria `deep-translator` per accesso a Google Translate
   - Gestione errori standardizzata in JSON
   - Configurazione CORS per frontend

2. **Frontend Development** (React/Vite)
   - Setup progetto Vite con plugin React
   - Creazione componente App.jsx con React Hooks
   - Integrazione SpeechRecognition API per input vocale
   - Integrazione SpeechSynthesis API per output vocale
   - Styling CSS responsive e moderno

3. **Integrazione**
   - Setup comunicazione REST tra frontend e backend
   - Testing manuale dei flussi principali
   - Gestione stati di caricamento e errore

### Stack Finale

- **Backend**: Python 3.x + Flask + deep-translator
- **Frontend**: React 19 + Vite + Lucide React
- **Comunicazione**: REST API (JSON)
- **APIs Browser**: SpeechRecognition, SpeechSynthesis
