import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from deep_translator import GoogleTranslator

# Caricate le variabili di ambiente
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configurazione Google Translate (deep-translator)
SOURCE_LANG = os.getenv("GOOGLE_TRANSLATE_SOURCE", "it")

# Mapping lingue: nome italiano → codice ISO 639-1
LANGUAGE_MAP = {
    "inglese": "en",
    "spagnolo": "es",
    "francese": "fr",
    "tedesco": "de",
    "portoghese": "pt",
    "italiano": "it",
    "russo": "ru",
    "giapponese": "ja",
    "cinese": "zh-CN",
    "arabo": "ar",
    "hindi": "hi",
    "coreano": "ko",
    "turco": "tr",
    "greco": "el",
    "svedese": "sv",
    "polacco": "pl",
    "olandese": "nl",
    "indonesiano": "id",
    "tailandese": "th",
    "vietnamita": "vi",
}

ALLOWED_LANGUAGES = set(LANGUAGE_MAP.keys())
MAX_TEXT_LENGTH = 5000


def _error_response(message, status_code=400):
    """Risposta di errore standardizzata."""
    return jsonify({"error": message, "status": "error"}), status_code


def translate_with_google(text: str, target_lang: str, source_lang: str = SOURCE_LANG) -> str:
    """Traduce il testo usando Google Translate via deep-translator."""
    lang_code = LANGUAGE_MAP.get(target_lang, target_lang)
    source_code = (source_lang or SOURCE_LANG).strip().lower()

    try:
        translated = GoogleTranslator(source=source_code, target=lang_code).translate(text)
        translated_text = (translated or "").strip()

        if translated_text.lower() == text.lower() and source_code != "auto":
            translated_auto = GoogleTranslator(source="auto", target=lang_code).translate(text)
            translated_text = (translated_auto or "").strip()

        if not translated_text:
            raise ValueError("Risposta vuota da Google Translate")
        return translated_text
    except Exception as exc:
        raise Exception(f"Google Translate error: {str(exc)}")


@app.route('/translate', methods=['POST'])
def translate_text():
    """Endpoint di traduzione Google Translate."""
    try:
        data = request.get_json(silent=True) or {}
        text_to_translate = (data.get("text") or "").strip()
        target_lang = (data.get("target_lang") or "inglese").strip().lower()
        source_lang = (data.get("source_lang") or SOURCE_LANG).strip().lower()

        # Validazioni input
        if not text_to_translate:
            return _error_response("Nessun testo ricevuto", 400)

        if len(text_to_translate) > MAX_TEXT_LENGTH:
            return _error_response(f"Testo troppo lungo (max {MAX_TEXT_LENGTH} caratteri)", 400)

        if target_lang not in ALLOWED_LANGUAGES:
            return _error_response(
                f"Lingua non supportata. Lingue disponibili: {', '.join(sorted(ALLOWED_LANGUAGES))}", 
                400
            )

        translated_text = translate_with_google(text_to_translate, target_lang, source_lang)
        
        return jsonify({
            "translated_text": translated_text,
            "status": "success",
            "provider": "google-deep-translator"
        })

    except Exception as exc:
        return _error_response(f"Traduzione fallita: {str(exc)}", 502)


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "ok",
        "provider": "google-deep-translator",
        "source_lang_default": SOURCE_LANG
    }), 200


@app.route("/languages", methods=["GET"])
def get_languages():
    """Endpoint per ottenere lingue supportate."""
    return jsonify({
        "languages": sorted(ALLOWED_LANGUAGES),
        "language_map": LANGUAGE_MAP
    }), 200


if __name__ == '__main__':
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    port = int(os.getenv("PORT", "5000"))
    app.run(debug=debug_mode, port=port)