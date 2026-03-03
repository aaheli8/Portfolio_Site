from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

PORTFOLIO_DATA = {
    "experience": {"title": "Work Experience"},
    "stills": {"title": "Photography & Stills"},
    "projects": {"title": "Selected Projects"},
    "about": {"title": "About Me"},
    "contact": {"title": "Communication"}
}

@app.get("/")
def home():
    return jsonify({
        "message": "Backend is running",
        "routes": ["/api/health", "/api/portfolio"]
    })

@app.get("/api/health")
def health():
    return jsonify({"ok": True})

@app.get("/api/portfolio")
def portfolio():
    return jsonify(PORTFOLIO_DATA)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
