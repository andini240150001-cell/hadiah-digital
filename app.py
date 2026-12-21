from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

if __name__ == "__main__":
    # Jalankan website secara lokal melalui: python app.py
    app.run(host="127.0.0.1", port=5000, debug=True)
