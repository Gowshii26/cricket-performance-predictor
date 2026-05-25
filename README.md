# Cricket Player Performance Predictor Dashboard

A full-stack machine learning web application that predicts IPL player performance using historical ball-by-ball cricket data.  
The project predicts **batter runs** and **bowler wickets** using trained Random Forest models and displays results in an interactive React dashboard.

---

## Project Overview

The Cricket Player Performance Predictor Dashboard is built to demonstrate the combination of:

- Machine Learning
- Full Stack Development
- Data Visualization
- REST API Integration
- Sports Analytics

The system uses IPL historical match and ball-by-ball data to create player-level performance features such as recent form, strike rate, balls faced, wickets, economy rate, opponent team, and venue. These features are used to train machine learning models for predicting future player performance.

---

## Features

### Batter Performance Prediction

Predicts expected runs for a batter based on:

- Batter name
- Batting team
- Opponent team
- Venue
- Recent average runs
- Recent average strike rate
- Recent average balls faced

### Bowler Performance Prediction

Predicts expected wickets for a bowler based on:

- Bowler name
- Bowling team
- Opponent team
- Venue
- Recent average wickets
- Recent economy rate
- Recent average overs bowled

### Dashboard Features

- Interactive React dashboard
- Batter and bowler prediction forms
- Prediction result card
- Model explanation for predictions
- Stats cards
- Bar chart visualization
- Line chart trend visualization
- Prediction history table
- Local browser storage for recent predictions

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python Flask |
| Machine Learning | Scikit-learn, Random Forest |
| Data Processing | Pandas, NumPy |
| Data Visualization | Recharts |
| API Communication | Fetch API |
| Dataset | IPL historical ball-by-ball dataset |

---

## Project Structure

```text
cricket-performance-predictor/
│
├── backend/
│   └── app.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── ml/
│   ├── check_data.py
│   ├── create_batter_dataset.py
│   ├── train_batter_model.py
│   ├── create_bowler_dataset.py
│   ├── train_bowler_model.py
│   └── models/
│       ├── batter_runs_model.pkl
│       └── bowler_wickets_model.pkl
│
├── data/
│   ├── raw/
│   │   ├── matches.csv
│   │   └── deliveries.csv
│   └── processed/
│       ├── batter_match_data.csv
│       └── bowler_match_data.csv
│
├── database/
├── requirements.txt
├── .gitignore
└── README.md
```

---

## Dataset

This project uses an IPL ball-by-ball dataset containing:

- `matches.csv`
- `deliveries.csv`

The dataset includes match details and ball-by-ball delivery data from IPL matches.

### Required Dataset Files

Place the dataset files inside:

```text
data/raw/
```

Expected structure:

```text
data/raw/
├── matches.csv
└── deliveries.csv
```

### Important Note

The dataset files are not included in this repository because they may be large.  
Download the IPL dataset separately from Kaggle and place the files in the `data/raw/` folder.

---

## Machine Learning Approach

Two separate models are trained:

### 1. Batter Runs Prediction Model

Target variable:

```text
runs
```

Features used:

```text
batter
batting_team
bowling_team
venue
recent_avg_runs
recent_avg_sr
recent_avg_balls
```

### 2. Bowler Wickets Prediction Model

Target variable:

```text
wickets
```

Features used:

```text
bowler
bowling_team
batting_team
venue
recent_avg_wickets
recent_avg_economy
recent_avg_overs
```

Both models use:

```text
RandomForestRegressor
```

---

## Model Performance

Current model performance:

### Batter Model

```text
Mean Absolute Error: 15.34
R2 Score: 0.09
```

### Bowler Model

The bowler model is trained using recent bowling form, economy rate, overs bowled, opponent, and venue.

Cricket performance is highly unpredictable, so the goal of the project is not perfect prediction.  
The goal is to build an explainable sports analytics system using real historical data.

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/cricket-performance-predictor.git
cd cricket-performance-predictor
```

Replace `your-username` with your actual GitHub username.

---

### 2. Create Python Virtual Environment

```bash
python -m venv venv
```

If activation does not work in PowerShell, you can run Python directly using:

```powershell
.\venv\Scripts\python.exe
```

---

### 3. Install Backend Dependencies

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

---

### 4. Install Frontend Dependencies

```powershell
cd frontend
npm install
```

---

## Data Preparation

Before training the models, place these files inside `data/raw/`:

```text
matches.csv
deliveries.csv
```

Then go back to the main project folder and run:

```powershell
cd ..
```

### Check Dataset Columns

```powershell
.\venv\Scripts\python.exe ml\check_data.py
```

### Create Batter Dataset

```powershell
.\venv\Scripts\python.exe ml\create_batter_dataset.py
```

### Train Batter Model

```powershell
.\venv\Scripts\python.exe ml\train_batter_model.py
```

### Create Bowler Dataset

```powershell
.\venv\Scripts\python.exe ml\create_bowler_dataset.py
```

### Train Bowler Model

```powershell
.\venv\Scripts\python.exe ml\train_bowler_model.py
```

After training, the models will be saved inside:

```text
ml/models/
```

Expected files:

```text
batter_runs_model.pkl
bowler_wickets_model.pkl
```

---

## How to Run the Project

You need to run the backend and frontend in two separate terminals.

---

### Terminal 1: Run Flask Backend

From the main project folder:

```powershell
.\venv\Scripts\python.exe backend\app.py
```

Backend will run at:

```text
http://127.0.0.1:5000
```

To test the backend, open:

```text
http://127.0.0.1:5000
```

Expected response:

```json
{
  "message": "Cricket Player Performance Predictor API is running",
  "status": "success"
}
```

---

### Terminal 2: Run React Frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

Open this link in the browser to use the dashboard.

---

## API Endpoints

### Home Route

```http
GET /
```

Response:

```json
{
  "message": "Cricket Player Performance Predictor API is running",
  "status": "success"
}
```

---

### Batter Prediction API

```http
POST /api/predict/batter
```

Sample request:

```json
{
  "batter": "V Kohli",
  "batting_team": "Royal Challengers Bangalore",
  "bowling_team": "Chennai Super Kings",
  "venue": "M Chinnaswamy Stadium",
  "recent_avg_runs": 42,
  "recent_avg_sr": 135,
  "recent_avg_balls": 28
}
```

Sample response:

```json
{
  "prediction_type": "batter",
  "player": "V Kohli",
  "batting_team": "Royal Challengers Bangalore",
  "bowling_team": "Chennai Super Kings",
  "venue": "M Chinnaswamy Stadium",
  "predicted_runs": 35.42,
  "explanation": [
    "Player is in strong recent batting form.",
    "Player has a stable recent strike rate.",
    "Model expects an average batting performance."
  ],
  "model_used": "Random Forest Regressor"
}
```

---

### Bowler Prediction API

```http
POST /api/predict/bowler
```

Sample request:

```json
{
  "bowler": "JJ Bumrah",
  "bowling_team": "Mumbai Indians",
  "batting_team": "Chennai Super Kings",
  "venue": "Wankhede Stadium",
  "recent_avg_wickets": 1.6,
  "recent_avg_economy": 7.8,
  "recent_avg_overs": 4
}
```

Sample response:

```json
{
  "prediction_type": "bowler",
  "player": "JJ Bumrah",
  "bowling_team": "Mumbai Indians",
  "batting_team": "Chennai Super Kings",
  "venue": "Wankhede Stadium",
  "predicted_wickets": 1.32,
  "explanation": [
    "Bowler has moderate recent wicket-taking form.",
    "Bowler has an average recent economy rate.",
    "Model expects an average bowling performance."
  ],
  "model_used": "Random Forest Regressor"
}
```

---

## Sample Inputs

### Batter Example 1

```text
Batter Name: V Kohli
Batting Team: Royal Challengers Bangalore
Opponent / Bowling Team: Chennai Super Kings
Venue: M Chinnaswamy Stadium
Recent Avg Runs: 42
Recent Avg SR: 135
Recent Avg Balls: 28
```

### Batter Example 2

```text
Batter Name: RG Sharma
Batting Team: Mumbai Indians
Opponent / Bowling Team: Chennai Super Kings
Venue: Wankhede Stadium
Recent Avg Runs: 35
Recent Avg SR: 128
Recent Avg Balls: 26
```

### Bowler Example 1

```text
Bowler Name: JJ Bumrah
Bowling Team: Mumbai Indians
Opponent / Batting Team: Chennai Super Kings
Venue: Wankhede Stadium
Recent Avg Wickets: 1.6
Recent Economy: 7.8
Recent Avg Overs: 4
```

### Bowler Example 2

```text
Bowler Name: YS Chahal
Bowling Team: Rajasthan Royals
Opponent / Batting Team: Royal Challengers Bangalore
Venue: Sawai Mansingh Stadium
Recent Avg Wickets: 1.8
Recent Economy: 7.2
Recent Avg Overs: 4
```

---

## Screenshots

Add your project screenshots here after running the dashboard.

```text
Dashboard Screenshot
Prediction Result Screenshot
Prediction History Screenshot
Chart Screenshot
```

Example:

```markdown
![Dashboard Screenshot](screenshots/dashboard.png)
```

---

## What I Learned

Through this project, I learned how to:

- Process real-world sports datasets
- Convert ball-by-ball data into player-level match data
- Engineer recent-form features
- Train regression models using Scikit-learn
- Save and load machine learning models using Joblib
- Build Flask REST APIs
- Connect React frontend with Flask backend
- Display ML predictions in a dashboard
- Visualize results using Recharts
- Build an end-to-end full-stack ML project

---

## Future Enhancements

Possible improvements:

- Add MongoDB for storing prediction logs permanently
- Add Dream Team Generator
- Add live IPL score widget
- Add player search dropdown
- Add player comparison feature
- Add venue-wise and opponent-wise detailed stats
- Add XGBoost model
- Add SHAP explainability
- Deploy frontend on Vercel
- Deploy backend on Render

---

## Resume Description

Built a full-stack cricket analytics dashboard using React.js, Flask, Pandas, Scikit-learn, and Recharts to predict IPL batter runs and bowler wickets from historical ball-by-ball data. Engineered recent-form features such as average runs, strike rate, balls faced, wickets, economy rate, opponent, and venue, then trained Random Forest regression models and exposed predictions through REST APIs with explainable output and visual dashboards.

---

## Project Status

```text
Completed MVP
```

Current completed modules:

- Batter prediction
- Bowler prediction
- Flask backend
- React dashboard
- ML model integration
- Prediction explanations
- Charts
- Prediction history

---


This project is created for academic and placement portfolio purposes.
