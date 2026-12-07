
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";
import "./App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Welcome to BMI Calculator</p>

      <button onClick={() => navigate("/bmi")}>
        Get Started
      </button>
    </div>
  );
}

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid values");
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);

    navigate("/result", {
      state: { bmi: bmi.toFixed(2) }
    });
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter height in cm"
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight in kg"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Calculate BMI</button>
      </form>
    </div>
  );
}

function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const bmi = location.state?.bmi;

  if (!bmi) {
    return (
      <div className="container">
        <h2>No result available</h2>
        <button onClick={() => navigate("/bmi")}>
          Go to Calculator
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>BMI Result</h1>
      <h2>Your BMI: {bmi}</h2>

      <p>
        BMI is a screening measurement. Its interpretation
        depends on age and growth. Consult a healthcare
        professional for an appropriate assessment.
      </p>

      <button onClick={() => navigate("/bmi")}>
        Calculate Again
      </button>

      <button onClick={() => navigate("/")}>
        Home
      </button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
