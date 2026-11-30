
import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const saved = useRef(false);

  const { height, weight } = location.state || {};

  const valid = Number(height) > 0 && Number(weight) > 0;

  const bmi = valid
    ? Number(weight) / ((Number(height) / 100) ** 2)
    : 0;

  let category = "";
  let message = "";
  let categoryClass = "";

  if (valid) {
    if (bmi < 18.5) {
      category = "Underweight";
      message = "Your BMI is below the recommended adult range.";
      categoryClass = "underweight";
    } else if (bmi < 25) {
      category = "Normal";
      message = "Your BMI is within the recommended adult range.";
      categoryClass = "normal";
    } else if (bmi < 30) {
      category = "Overweight";
      message = "Your BMI is above the recommended adult range.";
      categoryClass = "overweight";
    } else {
      category = "Obese";
      message = "Your BMI is in the higher adult BMI range.";
      categoryClass = "obese";
    }
  }

  useEffect(() => {
    if (!valid || saved.current) return;

    const oldHistory = JSON.parse(
      localStorage.getItem("bmiHistory") || "[]"
    );

    const newEntry = {
      bmi: bmi.toFixed(2),
      category,
      date: new Date().toLocaleString()
    };

    localStorage.setItem(
      "bmiHistory",
      JSON.stringify([newEntry, ...oldHistory].slice(0, 5))
    );

    saved.current = true;
  }, [valid, bmi, category]);

  if (!valid) {
    return (
      <div className="container">
        <h2>Please enter your details first!</h2>
        <button onClick={() => navigate("/bmi")}>
          Go Back
        </button>
      </div>
    );
  }

  const progress = Math.min((bmi / 40) * 100, 100);

  const history = JSON.parse(
    localStorage.getItem("bmiHistory") || "[]"
  );

  const clearHistory = () => {
    localStorage.removeItem("bmiHistory");
    window.location.reload();
  };

  return (
    <div className="container result-container">
      <h1>Your BMI Result</h1>

      <div className="bmi-score">
        <p>Your Body Mass Index</p>
        <h2>{bmi.toFixed(2)}</h2>
        <span className={categoryClass}>{category}</span>
      </div>

      <p className="message">{message}</p>

      <h3>BMI Indicator</h3>

      <div className="bmi-bar">
        <div
          className="bmi-marker"
          style={{ left: `${progress}%` }}
        ></div>
      </div>

      <div className="bmi-labels">
        <span>Underweight</span>
        <span>Normal</span>
        <span>Overweight</span>
        <span>Obese</span>
      </div>

      <div className="range-info">
        <h3>Adult BMI Reference</h3>
        <p>Below 18.5 – Underweight</p>
        <p>18.5 – 24.9 – Normal</p>
        <p>25 – 29.9 – Overweight</p>
        <p>30 and above – Obese</p>
      </div>

      <div className="history">
        <h3>Recent BMI History</h3>

        {history.length === 0 ? (
          <p>No history available</p>
        ) : (
          history.map((item, index) => (
            <div className="history-item" key={index}>
              <span>{item.bmi} – {item.category}</span>
              <small>{item.date}</small>
            </div>
          ))
        )}

        <button className="clear-btn" onClick={clearHistory}>
          Clear History
        </button>
      </div>

      <button onClick={() => navigate("/bmi")}>
        Calculate Again
      </button>

      <button className="home-btn" onClick={() => navigate("/")}>
        Back to Home
      </button>

      <p className="disclaimer">
        BMI is a screening measure, not a medical diagnosis.
      </p>
    </div>
  );
}

export default Result;
