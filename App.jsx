import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "./App.css";

function App() {
  const [mode, setMode] = useState("batter");

  const [batterForm, setBatterForm] = useState({
    batter: "",
    batting_team: "",
    bowling_team: "",
    venue: "",
    recent_avg_runs: "",
    recent_avg_sr: "",
    recent_avg_balls: ""
  });

  const [bowlerForm, setBowlerForm] = useState({
    bowler: "",
    bowling_team: "",
    batting_team: "",
    venue: "",
    recent_avg_wickets: "",
    recent_avg_economy: "",
    recent_avg_overs: ""
  });

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedHistory = localStorage.getItem("predictionHistory");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    localStorage.setItem("predictionHistory", JSON.stringify(newHistory));
  };

  const handleBatterChange = (e) => {
    setBatterForm({
      ...batterForm,
      [e.target.name]: e.target.value
    });
  };

  const handleBowlerChange = (e) => {
    setBowlerForm({
      ...bowlerForm,
      [e.target.name]: e.target.value
    });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const endpoint =
      mode === "batter"
        ? "http://127.0.0.1:5000/api/predict/batter"
        : "http://127.0.0.1:5000/api/predict/bowler";

    const payload = mode === "batter" ? batterForm : bowlerForm;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      setResult(data);

      const newLog = {
        id: Date.now(),
        player: data.player,
        type: data.prediction_type,
        venue: data.venue,
        value:
          data.prediction_type === "batter"
            ? data.predicted_runs
            : data.predicted_wickets,
        metric:
          data.prediction_type === "batter"
            ? "Predicted Runs"
            : "Predicted Wickets",
        time: new Date().toLocaleTimeString()
      };

      const updatedHistory = [newLog, ...history].slice(0, 10);
      saveHistory(updatedHistory);
    } catch (error) {
      console.error("Error:", error);
      alert("Backend connection failed. Make sure Flask is running.");
    }

    setLoading(false);
  };

  const clearHistory = () => {
    saveHistory([]);
    setResult(null);
  };

  const chartData = [...history].reverse().map((item, index) => ({
    name: `${index + 1}. ${item.player}`,
    value: item.value,
    type: item.type
  }));

  const totalPredictions = history.length;
  const batterPredictions = history.filter((item) => item.type === "batter").length;
  const bowlerPredictions = history.filter((item) => item.type === "bowler").length;

  const averagePrediction =
    history.length > 0
      ? (
          history.reduce((sum, item) => sum + Number(item.value), 0) /
          history.length
        ).toFixed(2)
      : 0;

  return (
    <div className="app">
      <header className="top-header">
        <div>
          <h1>Cricket Player Performance Predictor</h1>
          <p>
            ML-powered IPL dashboard for predicting batter runs and bowler wickets.
          </p>
        </div>

        <span className="status-pill">Flask + React + ML</span>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <p>Total Predictions</p>
          <h2>{totalPredictions}</h2>
        </div>

        <div className="stat-card">
          <p>Batter Predictions</p>
          <h2>{batterPredictions}</h2>
        </div>

        <div className="stat-card">
          <p>Bowler Predictions</p>
          <h2>{bowlerPredictions}</h2>
        </div>

        <div className="stat-card">
          <p>Average Output</p>
          <h2>{averagePrediction}</h2>
        </div>
      </section>

      <main className="dashboard-grid">
        <section className="panel form-panel">
          <h2>Prediction Input</h2>

          <div className="mode-buttons">
            <button
              type="button"
              className={mode === "batter" ? "active-btn" : "secondary-btn"}
              onClick={() => {
                setMode("batter");
                setResult(null);
              }}
            >
              Batter Prediction
            </button>

            <button
              type="button"
              className={mode === "bowler" ? "active-btn" : "secondary-btn"}
              onClick={() => {
                setMode("bowler");
                setResult(null);
              }}
            >
              Bowler Prediction
            </button>
          </div>

          <form onSubmit={handlePredict}>
            {mode === "batter" ? (
              <>
                <div className="form-group">
                  <label>Batter Name</label>
                  <input
                    type="text"
                    name="batter"
                    placeholder="Example: V Kohli"
                    value={batterForm.batter}
                    onChange={handleBatterChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Batting Team</label>
                  <input
                    type="text"
                    name="batting_team"
                    placeholder="Example: Royal Challengers Bangalore"
                    value={batterForm.batting_team}
                    onChange={handleBatterChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Opponent / Bowling Team</label>
                  <input
                    type="text"
                    name="bowling_team"
                    placeholder="Example: Chennai Super Kings"
                    value={batterForm.bowling_team}
                    onChange={handleBatterChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Venue</label>
                  <input
                    type="text"
                    name="venue"
                    placeholder="Example: M Chinnaswamy Stadium"
                    value={batterForm.venue}
                    onChange={handleBatterChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Recent Avg Runs</label>
                    <input
                      type="number"
                      name="recent_avg_runs"
                      placeholder="42"
                      value={batterForm.recent_avg_runs}
                      onChange={handleBatterChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Recent Avg SR</label>
                    <input
                      type="number"
                      name="recent_avg_sr"
                      placeholder="135"
                      value={batterForm.recent_avg_sr}
                      onChange={handleBatterChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Recent Avg Balls Faced</label>
                  <input
                    type="number"
                    name="recent_avg_balls"
                    placeholder="28"
                    value={batterForm.recent_avg_balls}
                    onChange={handleBatterChange}
                    required
                  />
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label>Bowler Name</label>
                  <input
                    type="text"
                    name="bowler"
                    placeholder="Example: JJ Bumrah"
                    value={bowlerForm.bowler}
                    onChange={handleBowlerChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Bowling Team</label>
                  <input
                    type="text"
                    name="bowling_team"
                    placeholder="Example: Mumbai Indians"
                    value={bowlerForm.bowling_team}
                    onChange={handleBowlerChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Opponent / Batting Team</label>
                  <input
                    type="text"
                    name="batting_team"
                    placeholder="Example: Chennai Super Kings"
                    value={bowlerForm.batting_team}
                    onChange={handleBowlerChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Venue</label>
                  <input
                    type="text"
                    name="venue"
                    placeholder="Example: Wankhede Stadium"
                    value={bowlerForm.venue}
                    onChange={handleBowlerChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Recent Avg Wickets</label>
                    <input
                      type="number"
                      name="recent_avg_wickets"
                      placeholder="1.6"
                      value={bowlerForm.recent_avg_wickets}
                      onChange={handleBowlerChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Recent Economy</label>
                    <input
                      type="number"
                      name="recent_avg_economy"
                      placeholder="7.8"
                      value={bowlerForm.recent_avg_economy}
                      onChange={handleBowlerChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Recent Avg Overs</label>
                  <input
                    type="number"
                    name="recent_avg_overs"
                    placeholder="4"
                    value={bowlerForm.recent_avg_overs}
                    onChange={handleBowlerChange}
                    required
                  />
                </div>
              </>
            )}

            <button type="submit" className="primary-btn">
              {loading
                ? "Predicting..."
                : mode === "batter"
                ? "Predict Runs"
                : "Predict Wickets"}
            </button>
          </form>
        </section>

        <section className="panel result-panel">
          <h2>Latest Prediction</h2>

          {!result ? (
            <div className="empty-box">
              <p>No prediction yet.</p>
              <p>Enter player details and click predict.</p>
            </div>
          ) : (
            <div className="result-box">
              <p className="result-label">
                {result.prediction_type === "batter"
                  ? "Predicted Runs"
                  : "Predicted Wickets"}
              </p>

              <h3>
                {result.prediction_type === "batter"
                  ? result.predicted_runs
                  : result.predicted_wickets}
              </h3>

              <p>
                <strong>Player:</strong> {result.player}
              </p>

              <p>
                <strong>Venue:</strong> {result.venue}
              </p>

              <h4>Explanation</h4>
              <ul>
                {result.explanation.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <p className="model-text">
                Model Used: {result.model_used}
              </p>
            </div>
          )}
        </section>
      </main>

      <section className="dashboard-grid bottom-grid">
        <div className="panel chart-panel">
          <div className="panel-title-row">
            <h2>Prediction Chart</h2>
          </div>

          {chartData.length === 0 ? (
            <div className="empty-box">
              <p>Chart will appear after predictions.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="panel chart-panel">
          <h2>Prediction Trend</h2>

          {chartData.length === 0 ? (
            <div className="empty-box">
              <p>Trend will appear after predictions.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="panel history-panel">
        <div className="panel-title-row">
          <h2>Prediction History</h2>

          {history.length > 0 && (
            <button className="clear-btn" onClick={clearHistory}>
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="empty-box">
            <p>No prediction history yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Player</th>
                  <th>Type</th>
                  <th>Venue</th>
                  <th>Metric</th>
                  <th>Value</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.time}</td>
                    <td>{item.player}</td>
                    <td>{item.type}</td>
                    <td>{item.venue}</td>
                    <td>{item.metric}</td>
                    <td>{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;