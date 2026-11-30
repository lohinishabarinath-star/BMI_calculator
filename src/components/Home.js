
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

