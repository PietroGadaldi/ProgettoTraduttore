# VocalTranslate

VocalTranslate è una web app che ascolta una frase dal microfono, la trascrive e la traduce con Google Translate tramite `deep-translator`.

## Stack

- Frontend: React + Vite
- Backend: Flask + deep-translator
- Voice: Web Speech API (SpeechRecognition + SpeechSynthesis)

## Struttura progetto

```text
ProgettoTraduttore/
├── backend/
│   ├── app.py
│   ├── requisiti.txt
│   └── .env.example
└── frontend/
  ├── index.html
    ├── package.json
  ├── package-lock.json
    ├── vite.config.js
  ├── public/
  │   └── favicon.svg
    └── src/
        ├── App.jsx
        ├── main.jsx
        └── styles.css
```

## Setup rapido

### 1) Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requisiti.txt
copy .env.example .env
python app.py
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Apri `http://localhost:5173`

## Configurazione ambiente

```env
# ==== GOOGLE TRANSLATE (deep-translator) ====
# Source language: auto per rilevamento automatico
GOOGLE_TRANSLATE_SOURCE=auto

# ==== Flask ====
FLASK_DEBUG=false
PORT=5000
```

## API

### POST `/translate`

Body JSON:

```json
{
  "text": "ciao come stai",
  "target_lang": "inglese"
}
```

Risposta successo:

```json
{
  "translated_text": "hello how are you",
  "status": "success",
  "provider": "google-deep-translator"
}
```

### GET `/health`

### GET `/languages`

## Lingue supportate

- inglese
- spagnolo
- francese
- tedesco
- portoghese
- italiano
- russo
- giapponese
- cinese
- arabo
- hindi
- coreano
- turco
- greco
- svedese
- polacco
- olandese
- indonesiano
- tailandese
- vietnamita
