import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import App from './App';

class FakeSpeechRecognition {
  static lastInstance = null;

  constructor() {
    FakeSpeechRecognition.lastInstance = this;
    this.onresult = null;
    this.onerror = null;
    this.onend = null;
  }

  start() {
    if (this.onresult) {
      this.onresult({
        results: [[{ transcript: 'ciao mondo' }]],
      });
    }

    if (this.onend) {
      this.onend();
    }
  }

  stop() {}

  abort() {}
}

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal('SpeechRecognition', FakeSpeechRecognition);
    vi.stubGlobal('webkitSpeechRecognition', FakeSpeechRecognition);
    vi.stubGlobal('speechSynthesis', { speak: vi.fn() });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('invia la lingua selezionata e mostra la traduzione', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ translated_text: 'hello world', status: 'success' }),
    });

    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    const languageSelect = screen.getByLabelText('Lingua di destinazione');
    fireEvent.change(languageSelect, { target: { value: 'spagnolo' } });

    fireEvent.click(screen.getByRole('button', { name: 'Avvia ascolto' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.text).toBe('ciao mondo');
    expect(body.target_lang).toBe('spagnolo');

    expect(await screen.findByText('hello world')).toBeInTheDocument();
  });

  it('mostra errore se il backend risponde con failure', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: 'Errore backend' }),
    });

    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Avvia ascolto' }));

    await waitFor(() => {
      expect(screen.getByText('Errore backend')).toBeInTheDocument();
    });
  });

  it('invia il testo scritto quando il campo perde il focus', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ translated_text: 'manual text translated', status: 'success' }),
    });

    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    const inputText = screen.getByLabelText('Testo di input');
    fireEvent.change(inputText, { target: { value: 'testo scritto a mano' } });
    fireEvent.blur(inputText);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.text).toBe('testo scritto a mano');
    expect(body.target_lang).toBe('inglese');

    expect(await screen.findByText('manual text translated')).toBeInTheDocument();
  });
});
