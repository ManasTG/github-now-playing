
from flask import Flask, jsonify, send_from_directory
from lsbz import now_playing
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB_DIR = ROOT / "web"

app = Flask(__name__)

@app.route("/")
def index():
    return send_from_directory(WEB_DIR, "index.html")


@app.route("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(WEB_DIR, filename)


@app.route("/api/now-playing")
def api_now_playing():
    return jsonify(now_playing())


if __name__ == "__main__":
    app.run(debug=True, port=5000)
