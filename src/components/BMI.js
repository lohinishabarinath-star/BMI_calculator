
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
