import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from dotenv import load_dotenv

# Carichiamo la chiave API dal file .env
load_dotenv()

app = Flask(__name__)
CORS(app) # Permette a React di comunicare con Flask

# Configurazione di Google Gemini
API_KEY = os.getenv("GEMINI_API_KEY")
MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

ALLOWED_LANGUAGES = {
    "inglese",
    "spagnolo",
    "francese",
    "tedesco",
    "portoghese",
    "italiano",
}

MAX_TEXT_LENGTH = 5000


def _error_response(message, status_code=400):
    return jsonify({"error": message, "status": "error"}), status_code


def _generate_translation(prompt):
    client = genai.Client(api_key=API_KEY)
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
    )
    return (getattr(response, "text", "") or "").strip()

@app.route('/translate', methods=['POST'])
def translate_text():
    try:
        data = request.get_json(silent=True) or {}
        text_to_translate = (data.get("text") or "").strip()
        target_lang = (data.get("target_lang") or "inglese").strip().lower()

        if not text_to_translate:
            return _error_response("Nessun testo ricevuto", 400)

        if len(text_to_translate) > MAX_TEXT_LENGTH:
            return _error_response("Testo troppo lungo", 400)

        if target_lang not in ALLOWED_LANGUAGES:
            return _error_response("Lingua non supportata", 400)

        if not API_KEY:
            return _error_response("Configurazione API mancante", 500)

        # Istruzione per l'AI
        prompt = f"Traduci il seguente testo in {target_lang}. Fornisci solo il testo tradotto, senza commenti: {text_to_translate}"
        
        translated_text = _generate_translation(prompt)

        if not translated_text:
            return _error_response("Traduzione non disponibile", 502)
        
        return jsonify({
            "translated_text": translated_text,
            "status": "success"
        })

    except Exception as exc:
        error_text = str(exc).lower()
        if "not found" in error_text and "model" in error_text:
            return _error_response("Modello Gemini non disponibile. Controlla GEMINI_MODEL.", 500)
        if "api key" in error_text or "permission" in error_text or "unauth" in error_text:
            return _error_response("Chiave API Gemini non valida o non autorizzata.", 500)

        return _error_response("Errore durante la traduzione", 500)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200

if __name__ == '__main__':
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    port = int(os.getenv("PORT", "5000"))
    app.run(debug=debug_mode, port=port)