from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/profile", methods=["POST"])
def create_profile():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    bio = str(data.get("bio", "")).strip()
    image_url = str(data.get("image_url", "")).strip()

    if not name:
        return jsonify({"error": "Name is required."}), 400

    if len(name) > 60:
        return jsonify({"error": "Name must be under 60 characters."}), 400

    if len(bio) > 300:
        return jsonify({"error": "Bio must be under 300 characters."}), 400

    if image_url:
        parsed = urlparse(image_url)
        if parsed.scheme not in ("http", "https") or not parsed.netloc:
            return jsonify({"error": "Enter a valid HTTP or HTTPS image URL."}), 400

    profile = {
        "name": name,
        "bio": bio or "No bio added yet.",
        "image_url": image_url
    }

    return jsonify({
        "success": True,
        "message": "Profile created successfully!",
        "profile": profile
    }), 200

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
