# VocalGemini

VocalGemini e una web app che ascolta una frase dal microfono, la trascrive e la traduce con Google Gemini.

## Stack

- Frontend: React + Vite
- Backend: Flask + Google Gen AI SDK (`google.genai`)
- Voice: Web Speech API (SpeechRecognition + SpeechSynthesis)

## Struttura progetto

```text
ProgettoTraduttore/
├── backend/
│   ├── app.py
│   ├── requisiti.txt
│   └── .env.example
└── frontend/
        ├── package.json
        ├── vite.config.js
        └── src/
                ├── App.jsx
                ├── App.test.jsx
                ├── setupTests.js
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
```

Apri backend/.env e imposta la tua chiave:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
FLASK_DEBUG=false
PORT=5000
```

Avvio backend:

```bash
python app.py
```

### 2) Frontend

```bash
cd frontend
npm install
```

Opzionale, per backend su URL diverso da localhost:

```bash
set VITE_API_URL=http://localhost:5000
```

Avvio frontend:

```bash
npm run dev
```

## API

Endpoint:

- POST /translate

Request JSON:

```json
{
    "text": "ciao come stai",
    "target_lang": "inglese"
}
```

Response successo:

```json
{
    "translated_text": "hello how are you",
    "status": "success"
}
```

Response errore:

```json
{
    "error": "Lingua non supportata",
    "status": "error"
}
```

## Lingue supportate

- inglese
- spagnolo
- francese
- tedesco
- portoghese
- italiano

## Test

Backend:

```bash
cd backend
pytest
```

Frontend:

```bash
cd frontend
npm run test
```