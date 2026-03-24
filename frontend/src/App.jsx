import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Play, Loader2, Languages } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const LANGUAGE_OPTIONS = [
  { value: 'inglese', label: 'Inglese', speechLang: 'it-IT', ttsLang: 'en-US' },
  { value: 'spagnolo', label: 'Spagnolo', speechLang: 'it-IT', ttsLang: 'es-ES' },
  { value: 'francese', label: 'Francese', speechLang: 'it-IT', ttsLang: 'fr-FR' },
  { value: 'tedesco', label: 'Tedesco', speechLang: 'it-IT', ttsLang: 'de-DE' },
  { value: 'portoghese', label: 'Portoghese', speechLang: 'it-IT', ttsLang: 'pt-PT' },
  { value: 'italiano', label: 'Italiano', speechLang: 'it-IT', ttsLang: 'it-IT' },
  { value: 'russo', label: 'Russo', speechLang: 'it-IT', ttsLang: 'ru-RU' },
  { value: 'giapponese', label: 'Giapponese', speechLang: 'it-IT', ttsLang: 'ja-JP' },
  { value: 'cinese', label: 'Cinese', speechLang: 'it-IT', ttsLang: 'zh-CN' },
  { value: 'arabo', label: 'Arabo', speechLang: 'it-IT', ttsLang: 'ar-SA' },
  { value: 'hindi', label: 'Hindi', speechLang: 'it-IT', ttsLang: 'hi-IN' },
  { value: 'coreano', label: 'Coreano', speechLang: 'it-IT', ttsLang: 'ko-KR' },
  { value: 'turco', label: 'Turco', speechLang: 'it-IT', ttsLang: 'tr-TR' },
  { value: 'greco', label: 'Greco', speechLang: 'it-IT', ttsLang: 'el-GR' },
  { value: 'svedese', label: 'Svedese', speechLang: 'it-IT', ttsLang: 'sv-SE' },
  { value: 'polacco', label: 'Polacco', speechLang: 'it-IT', ttsLang: 'pl-PL' },
  { value: 'olandese', label: 'Olandese', speechLang: 'it-IT', ttsLang: 'nl-NL' },
  { value: 'indonesiano', label: 'Indonesiano', speechLang: 'it-IT', ttsLang: 'id-ID' },
  { value: 'tailandese', label: 'Tailandese', speechLang: 'it-IT', ttsLang: 'th-TH' },
  { value: 'vietnamita', label: 'Vietnamita', speechLang: 'it-IT', ttsLang: 'vi-VN' },
];

function App() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translation, setTranslation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [targetLang, setTargetLang] = useState(LANGUAGE_OPTIONS[0].value);

  const recognitionRef = useRef(null);

  // Inizializzazione Riconoscimento Vocale
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const selectedLanguage = LANGUAGE_OPTIONS.find((option) => option.value === targetLang) || LANGUAGE_OPTIONS[0];

  const submitTextForTranslation = (rawText) => {
    const text = (rawText || '').trim();
    if (!text) {
      setTranslation('');
      setError('');
      return;
    }

    handleTranslate(text, targetLang);
  };

  useEffect(() => {
    if (!SpeechRecognition) {
      return undefined;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = selectedLanguage.speechLang;

    recognition.onresult = (event) => {
      const text = event?.results?.[0]?.[0]?.transcript?.trim() || '';
      if (!text) {
        return;
      }

      setTranscript(text);
      setError('');
      submitTextForTranslation(text);
    };

    recognition.onerror = () => {
      setError('Errore durante il riconoscimento vocale. Riprova.');
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;

    return () => {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.abort();
      recognitionRef.current = null;
    };
  }, [SpeechRecognition, selectedLanguage.speechLang, targetLang]);

  const toggleMic = () => {
    if (!recognitionRef.current) {
      setError('Browser non supportato: SpeechRecognition non disponibile.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setTranslation('');
      setTranscript('');
      setError('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleTargetLanguageChange = (event) => {
    const newLanguage = event.target.value;
    setTargetLang(newLanguage);

    const text = (transcript || '').trim();
    if (!text) {
      return;
    }

    handleTranslate(text, newLanguage);
  };

  const handleTranslate = async (text, language) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, target_lang: language, source_lang: 'it' }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Traduzione non riuscita');
      }

      if (!data.translated_text) {
        throw new Error('Risposta backend non valida');
      }

      setTranslation(data.translated_text);
      setError('');
    } catch (err) {
      setTranslation('');
      setError(err.message || 'Errore di rete durante la traduzione');
    } finally {
      setIsLoading(false);
    }
  };

  const speak = (text) => {
    if (!text) {
      return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = selectedLanguage.ttsLang;
    window.speechSynthesis.speak(speech);
  };

  return (
    <div className="app-container">
      {/* Background decorative elements */}
      <div className="bg-decoration-1"></div>
      <div className="bg-decoration-2"></div>

      <div className="main-content">
        <header className="app-header">
          <div className="logo-container">
            <Languages size={36} />
          </div>
          <h1 className="app-title">VocalTranslate</h1>
          <p className="app-subtitle">Traduttore AI istantaneo</p>
        </header>

        <div className="main-card">
          <div className="section">
            <label className="section-label" htmlFor="target-language">
              <div className="status-dot indigo"></div>
              Lingua di destinazione
            </label>
            <select
              id="target-language"
              className="language-select"
              value={targetLang}
              onChange={handleTargetLanguageChange}
              disabled={isLoading || isListening}
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Testo input */}
          <div className="section">
            <label className="section-label" htmlFor="input-text">
              <div className="status-dot green"></div>
              Testo di input
            </label>
            <textarea
              id="input-text"
              className="input-textarea"
              value={transcript}
              onChange={(event) => setTranscript(event.target.value)}
              onBlur={() => submitTextForTranslation(transcript)}
              placeholder="Scrivi qui il testo da tradurre oppure usa il microfono"
              rows={4}
              disabled={isLoading}
            />
          </div>

          {/* Traduzione */}
          <div className="section">
            <label className="section-label">
              <div className="status-dot indigo"></div>
              Traduzione AI ({selectedLanguage.label})
            </label>
            <div className="text-box translation">
              {isLoading ? (
                <div className="loading-container">
                  <Loader2 className="loading-spinner" size={24} />
                  <span className="loading-text">Traducendo...</span>
                </div>
              ) : error ? (
                <p className="error-text">{error}</p>
              ) : translation ? (
                <p className="translation-text">{translation}</p>
              ) : (
                <span className="placeholder-text">La traduzione apparirà qui</span>
              )}
              {translation && (
                <button
                  onClick={() => speak(translation)}
                  className="play-button"
                  aria-label="Riproduci traduzione"
                >
                  <Play size={16} fill="white" />
                </button>
              )}
            </div>
          </div>

          {/* Azione Principale */}
          <div className="mic-button-container">
            <button
              onClick={toggleMic}
              className={`mic-button ${isListening ? 'listening' : ''}`}
              aria-label={isListening ? 'Ferma ascolto' : 'Avvia ascolto'}
            >
              {/* Pulse effect when listening */}
              {isListening && <div className="pulse-effect"></div>}

              {/* Inner button */}
              <div className="mic-button-inner">
                {isListening ? (
                  <MicOff className="mic-icon" size={40} />
                ) : (
                  <Mic className="mic-icon" size={40} />
                )}
              </div>

              {/* Status indicator */}
              <div className={`status-indicator ${isListening ? 'listening' : 'ready'}`}></div>
            </button>
          </div>

          {/* Status text */}
          <div className="status-text">
            <p className={isListening ? 'listening' : 'ready'}>
              {isListening ? 'Ascoltando...' : 'Pronto per ascoltare'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;