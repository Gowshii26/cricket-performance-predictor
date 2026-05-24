from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

# Load trained ML models
batter_model = joblib.load("ml/models/batter_runs_model.pkl")
bowler_model = joblib.load("ml/models/bowler_wickets_model.pkl")


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Cricket Player Performance Predictor API is running",
        "status": "success",
        "models_loaded": [
            "Batter Runs Random Forest Model",
            "Bowler Wickets Random Forest Model"
        ]
    })


@app.route("/api/test", methods=["GET"])
def test_api():
    return jsonify({
        "message": "Backend connected successfully",
        "time": datetime.now().isoformat()
    })


@app.route("/api/predict/batter", methods=["POST"])
def predict_batter():
    data = request.json

    batter = data.get("batter") or data.get("player")
    batting_team = data.get("batting_team")
    bowling_team = data.get("bowling_team")
    venue = data.get("venue")

    recent_avg_runs = float(data.get("recent_avg_runs", 0))
    recent_avg_sr = float(data.get("recent_avg_sr", 0))
    recent_avg_balls = float(data.get("recent_avg_balls", 0))

    input_df = pd.DataFrame([{
        "batter": batter,
        "batting_team": batting_team,
        "bowling_team": bowling_team,
        "venue": venue,
        "recent_avg_runs": recent_avg_runs,
        "recent_avg_sr": recent_avg_sr,
        "recent_avg_balls": recent_avg_balls
    }])

    predicted_runs = batter_model.predict(input_df)[0]

    explanation = []

    if recent_avg_runs >= 40:
        explanation.append("Player is in strong recent batting form.")
    elif recent_avg_runs >= 25:
        explanation.append("Player has moderate recent batting form.")
    else:
        explanation.append("Player has low recent batting form.")

    if recent_avg_sr >= 140:
        explanation.append("Player has an aggressive recent strike rate.")
    elif recent_avg_sr >= 115:
        explanation.append("Player has a stable recent strike rate.")
    else:
        explanation.append("Player has a low recent strike rate.")

    if predicted_runs >= 40:
        explanation.append("Model expects a strong batting performance.")
    elif predicted_runs >= 25:
        explanation.append("Model expects an average batting performance.")
    else:
        explanation.append("Model expects a low-to-moderate batting performance.")

    return jsonify({
        "prediction_type": "batter",
        "player": batter,
        "batting_team": batting_team,
        "bowling_team": bowling_team,
        "venue": venue,
        "predicted_runs": round(float(predicted_runs), 2),
        "explanation": explanation,
        "model_used": "Random Forest Regressor",
        "timestamp": datetime.now().isoformat()
    })


@app.route("/api/predict/bowler", methods=["POST"])
def predict_bowler():
    data = request.json

    bowler = data.get("bowler") or data.get("player")
    bowling_team = data.get("bowling_team")
    batting_team = data.get("batting_team")
    venue = data.get("venue")

    recent_avg_wickets = float(data.get("recent_avg_wickets", 0))
    recent_avg_economy = float(data.get("recent_avg_economy", 0))
    recent_avg_overs = float(data.get("recent_avg_overs", 0))

    input_df = pd.DataFrame([{
        "bowler": bowler,
        "bowling_team": bowling_team,
        "batting_team": batting_team,
        "venue": venue,
        "recent_avg_wickets": recent_avg_wickets,
        "recent_avg_economy": recent_avg_economy,
        "recent_avg_overs": recent_avg_overs
    }])

    predicted_wickets = bowler_model.predict(input_df)[0]

    explanation = []

    if recent_avg_wickets >= 2:
        explanation.append("Bowler is in strong recent wicket-taking form.")
    elif recent_avg_wickets >= 1:
        explanation.append("Bowler has moderate recent wicket-taking form.")
    else:
        explanation.append("Bowler has low recent wicket-taking form.")

    if recent_avg_economy <= 7:
        explanation.append("Bowler has maintained a good recent economy rate.")
    elif recent_avg_economy <= 9:
        explanation.append("Bowler has an average recent economy rate.")
    else:
        explanation.append("Bowler has been expensive recently.")

    if predicted_wickets >= 2:
        explanation.append("Model expects a strong bowling performance.")
    elif predicted_wickets >= 1:
        explanation.append("Model expects an average bowling performance.")
    else:
        explanation.append("Model expects a low-to-moderate bowling performance.")

    return jsonify({
        "prediction_type": "bowler",
        "player": bowler,
        "bowling_team": bowling_team,
        "batting_team": batting_team,
        "venue": venue,
        "predicted_wickets": round(float(predicted_wickets), 2),
        "explanation": explanation,
        "model_used": "Random Forest Regressor",
        "timestamp": datetime.now().isoformat()
    })


if __name__ == "__main__":
    app.run(debug=True)