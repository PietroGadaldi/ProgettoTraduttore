import React, { useState } from 'react';
import { Mic, MicOff, Play, Loader2, Languages } from 'lucide-react';

function App() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translation, setTranslation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Inizializzazione Riconoscimento Vocale
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.lang = 'it-IT';
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      handleTranslate(text);
    };
    recognition.onend = () => setIsListening(false);
  }

  const toggleMic = () => {
    if (isListening) {
      recognition.stop();
    } else {
      setTranslation('');
      setTranscript('');
      recognition.start();
      setIsListening(true);
    }
  };

  const handleTranslate = async (text) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text, target_lang: 'inglese' }),
      });
      const data = await response.json();
      setTranslation(data.translated_text);
    } catch (err) {
      console.error("Errore:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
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
          <h1 className="app-title">VocalGemini</h1>
          <p className="app-subtitle">Traduttore AI istantaneo</p>
        </header>

        <div className="main-card">
          {/* Trascrizione */}
          <div className="section">
            <label className="section-label">
              <div className="status-dot green"></div>
              Testo rilevato
            </label>
            <div className="text-box transcript">
              {transcript ? (
                <span className="transcript-text">{transcript}</span>
              ) : (
                <span className="placeholder-text">Premi il microfono e inizia a parlare...</span>
              )}
            </div>
          </div>

          {/* Traduzione */}
          <div className="section">
            <label className="section-label">
              <div className="status-dot indigo"></div>
              Traduzione AI
            </label>
            <div className="text-box translation">
              {isLoading ? (
                <div className="loading-container">
                  <Loader2 className="loading-spinner" size={24} />
                  <span className="loading-text">Traducendo...</span>
                </div>
              ) : translation ? (
                <p className="translation-text">{translation}</p>
              ) : (
                <span className="placeholder-text">La traduzione apparirà qui</span>
              )}
              {translation && (
                <button
                  onClick={() => speak(translation)}
                  className="play-button"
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