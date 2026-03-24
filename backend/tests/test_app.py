import app as backend_app


def test_translate_success(monkeypatch):
    monkeypatch.setattr(backend_app, "API_KEY", "test-key")
    monkeypatch.setattr(backend_app, "_generate_translation", lambda prompt: "translated text")

    client = backend_app.app.test_client()
    response = client.post(
        "/translate",
        json={"text": "ciao", "target_lang": "inglese"},
    )

    assert response.status_code == 200
    data = response.get_json()
    assert data["status"] == "success"
    assert data["translated_text"] == "translated text"


def test_translate_invalid_language(monkeypatch):
    monkeypatch.setattr(backend_app, "API_KEY", "test-key")

    client = backend_app.app.test_client()
    response = client.post(
        "/translate",
        json={"text": "ciao", "target_lang": "klingon"},
    )

    assert response.status_code == 400
    data = response.get_json()
    assert data["status"] == "error"
    assert data["error"] == "Lingua non supportata"


def test_translate_missing_text(monkeypatch):
    monkeypatch.setattr(backend_app, "API_KEY", "test-key")

    client = backend_app.app.test_client()
    response = client.post(
        "/translate",
        json={"text": "", "target_lang": "inglese"},
    )

    assert response.status_code == 400
    data = response.get_json()
    assert data["status"] == "error"
    assert data["error"] == "Nessun testo ricevuto"


def test_translate_missing_api_key(monkeypatch):
    monkeypatch.setattr(backend_app, "API_KEY", "")
    monkeypatch.setattr(backend_app, "_generate_translation", lambda prompt: "translated text")

    client = backend_app.app.test_client()
    response = client.post(
        "/translate",
        json={"text": "ciao", "target_lang": "inglese"},
    )

    assert response.status_code == 500
    data = response.get_json()
    assert data["status"] == "error"
    assert data["error"] == "Configurazione API mancante"
