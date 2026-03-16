import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv

# Carichiamo la chiave API dal file .env
load_dotenv()

app = Flask(__name__)
CORS(app) # Permette a React di comunicare con Flask

# Configurazione di Google Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

@app.route('/translate', methods=['POST'])
def translate_text():
    try:
        data = request.json
        text_to_translate = data.get('text')
        target_lang = data.get('target_lang', 'inglese')

        if not text_to_translate:
            return jsonify({"error": "Nessun testo ricevuto"}), 400

        # Istruzione per l'AI
        prompt = f"Traduci il seguente testo in {target_lang}. Fornisci solo il testo tradotto, senza commenti: {text_to_translate}"
        
        response = model.generate_content(prompt)
        
        return jsonify({
            "translated_text": response.text.strip(),
            "status": "success"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)