# 🎙️ VocalGemini: Traduttore Vocale AI Istantaneo

**VocalGemini** è una Web App moderna progettata per tradurre la voce in tempo reale utilizzando l'intelligenza artificiale di Google Gemini. Il progetto è strutturato con un frontend in React (Vite) e un backend in Python (Flask).

---

## 🚀 Visione del Progetto
L'obiettivo è fornire un'esperienza d'uso fluida: l'utente preme un pulsante, parla, e riceve istantaneamente una trascrizione visiva del parlato seguita dalla traduzione (testuale e vocale) generata dall'AI.

### Funzionalità principali:
1.  **Speech-to-Text (STT):** Trascrizione immediata tramite browser.
2.  **Traduzione AI:** Elaborazione contestuale tramite il modello `gemini-1.5-flash`.
3.  **Text-to-Speech (TTS):** Sintesi vocale automatica del testo tradotto.
4.  **Interfaccia Responsive:** Design ottimizzato per mobile e desktop tramite Tailwind CSS.

---

## 🏗️ Architettura Tecnica

### Frontend (React + Vite)
- **Tecnologie:** React, Tailwind CSS, Lucide-React (icone).
- **Gestione Voce:** Utilizza la `Web Speech API` per il riconoscimento vocale e `window.speechSynthesis` per la riproduzione audio.
- **Comunicazione:** Invia richieste POST in formato JSON al backend locale.

### Backend (Python + Flask)
- **Tecnologie:** Flask, Flask-CORS, Google Generative AI SDK, Python-Dotenv.
- **Sicurezza:** Gestione della `GEMINI_API_KEY` tramite file `.env` per prevenire l'esposizione della chiave nel codice sorgente client-side.
- **Logica:** Riceve il testo, applica un prompt specifico per la traduzione e restituisce il risultato pulito.

---

## 📂 Struttura delle Cartelle
```text
gemini-translator/
├── backend/
│   ├── app.py              # Server Flask e logica Gemini
│   ├── .env                # Chiave API (NON includere in Git)
│   ├── requirements.txt    # Dipendenze Python
│   └── venv/               # Ambiente virtuale
└── frontend/
    ├── src/
    │   ├── App.jsx         # Componente principale (Interfaccia e Logica)
    │   └── index.css       # Direttive Tailwind CSS
    ├── tailwind.config.js  # Configurazione Tailwind
    └── package.json        # Script e dipendenze NPM