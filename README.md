# Ex06 BMI Calculator
## Date: 30.11.2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

### Home.js
```

import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Calculate your Body Mass Index</p>

      <button onClick={() => navigate("/bmi")}>
        Get Started
      </button>
    </div>
  );
}

export default Home;


```
### BMI.js
```

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  const navigate = useNavigate();

  const calculateBMI = () => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter valid height and weight!");
      return;
    }

    let heightInMeters =
      heightUnit === "cm"
        ? Number(height) / 100
        : Number(height) * 0.3048;

    let weightInKg =
      weightUnit === "kg"
        ? Number(weight)
        : Number(weight) * 0.453592;

    if (heightInMeters > 3 || heightInMeters < 0.5 ||
        weightInKg > 500 || weightInKg < 1) {
      alert("Please enter realistic height and weight values!");
      return;
    }

    navigate("/result", {
      state: {
        height: heightInMeters * 100,
        weight: weightInKg
      }
    });
  };

  const resetForm = () => {
    setHeight("");
    setWeight("");
    setHeightUnit("cm");
    setWeightUnit("kg");
  };

  return (
    <div className="container">
      <h1>Calculate Your BMI</h1>
      <p>Enter your details to know your BMI</p>

      <label>Height Unit</label>
      <select
        value={heightUnit}
        onChange={(e) => setHeightUnit(e.target.value)}
      >
        <option value="cm">Centimetres (cm)</option>
        <option value="ft">Feet (ft)</option>
      </select>

      <input
        type="number"
        placeholder="Enter your height"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <label>Weight Unit</label>
      <select
        value={weightUnit}
        onChange={(e) => setWeightUnit(e.target.value)}
      >
        <option value="kg">Kilograms (kg)</option>
        <option value="lbs">Pounds (lbs)</option>
      </select>

      <input
        type="number"
        placeholder="Enter your weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <button onClick={calculateBMI}>
        Calculate BMI
      </button>

      <button onClick={resetForm}>
        Clear All
      </button>
    </div>
  );
}

export default BMI;

```
### Result
```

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

```

### App.js
```

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import BMI from "./components/BMI";
import Result from "./components/Result";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
### App.css
```

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: 'Poppins', sans-serif;
  background: linear-gradient(135deg, #e9d5ff, #fce7f3, #dbeafe);
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  width: 400px;
  max-width: 90%;
  padding: 40px 30px;
  text-align: center;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid white;
  border-radius: 25px;
  box-shadow: 0 15px 40px rgba(100, 70, 130, 0.15);
  animation: appear 0.6s ease;
}

h1 {
  color: #713b91;
  font-size: 30px;
  font-weight: 800;
  margin-bottom: 10px;
}

p {
  color: #777;
  font-size: 14px;
}

input {
  width: 100%;
  padding: 15px;
  margin: 12px 0;
  border: 2px solid #e6d5f5;
  border-radius: 12px;
  font-size: 15px;
  outline: none;
  transition: 0.3s;
}

input:focus {
  border-color: #a855f7;
  box-shadow: 0 0 8px #e9d5ff;
}

button {
  width: 100%;
  padding: 14px;
  margin-top: 15px;
  background: linear-gradient(135deg, #a855f7, #ec4899);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(168, 85, 247, 0.3);
}

h2, h3 {
  color: #8b45b5;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 500px) {
  .container {
    width: 90%;
    padding: 30px 20px;
  }

  h1 {
    font-size: 25px;
  }
}

label {
  display: block;
  text-align: left;
  color: #713b91;
  font-weight: 600;
  margin-top: 12px;
}

select {
  width: 100%;
  padding: 13px;
  margin: 10px 0;
  border: 2px solid #e6d5f5;
  border-radius: 12px;
  background: white;
  font-size: 14px;
  color: #555;
  outline: none;
}

select:focus {
  border-color: #a855f7;
}

.result-container {
  width: 450px;
  max-height: 85vh;
  overflow-y: auto;
}

.bmi-score {
  background: linear-gradient(135deg, #f3e8ff, #fce7f3);
  padding: 20px;
  border-radius: 18px;
  margin: 20px 0;
}

.bmi-score h2 {
  font-size: 48px;
  margin: 5px;
  color: #713b91;
}

.underweight {
  color: #3498db;
  font-weight: 700;
}

.normal {
  color: #16a34a;
  font-weight: 700;
}

.overweight {
  color: #e59a22;
  font-weight: 700;
}

.obese {
  color: #e04467;
  font-weight: 700;
}

.message {
  background: #faf5ff;
  padding: 12px;
  border-radius: 10px;
  line-height: 1.6;
}

.bmi-bar {
  height: 13px;
  border-radius: 20px;
  background: linear-gradient(
    to right,
    #60a5fa 0%,
    #60a5fa 25%,
    #4ade80 25%,
    #4ade80 50%,
    #facc15 50%,
    #facc15 75%,
    #f87171 75%,
    #f87171 100%
  );
  position: relative;
  margin: 25px 0 10px;
}

.bmi-marker {
  width: 15px;
  height: 25px;
  background: #713b91;
  border: 3px solid white;
  border-radius: 8px;
  position: absolute;
  top: -6px;
  transform: translateX(-50%);
}

.bmi-labels {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  color: #666;
}

.range-info {
  background: #f8f5fc;
  padding: 12px;
  border-radius: 12px;
  margin: 20px 0;
}

.range-info p {
  margin: 7px;
}

.history {
  text-align: left;
  margin-top: 20px;
}

.history-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 12px;
  margin: 8px 0;
  background: #f8f5fc;
  border-radius: 10px;
}

.history-item span {
  color: #713b91;
  font-weight: 600;
}

.history-item small {
  color: #888;
}

.clear-btn {
  background: #e57373;
}

.home-btn {
  background: #64748b;
}

.disclaimer {
  font-size: 11px;
  margin-top: 20px;
}

@media (max-width: 500px) {
  .result-container {
    width: 90%;
    max-height: 90vh;
  }
}

```



## OUTPUT
![alt text](screenshots/output1.png)

![alt text](screenshots/output2.png)

![alt text](screenshots/output3.png)

![alt text](screenshots/output4.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.