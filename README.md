# Ex06 BMI Calculator
# Date:07-12-26
# reg no :212225240053
# AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

DESIGN STEPS
# STEP 1: Initialize React Project
Create a new React app using create-react-app.
Install React Router using:
npm install react-router-dom
# STEP 2: Set Up Routing
Create routing structure with react-router-dom:

Home route (/) – Intro or Navigation
BMI Calculator route (/bmi)
Result route (/result)
# STEP 3: Design the BMI Form Page
Create a form to accept Height (in cm or m) and Weight (in kg).
On form submit, navigate to the result page with entered values via URL query params or context/state.
# STEP 4: Handle Input Validation
Check if height and weight are valid numbers.
Optionally, show error messages for invalid inputs.
# STEP 5: Perform BMI Calculation
In the result component:
Extract height and weight from the route (URL or passed state).
Apply the BMI formula:
image​

Convert height from cm to m if needed.
# 6: Display Result
Show calculated BMI.
Show category based on BMI range:
Underweight, Normal, Overweight, Obese, etc.
# STEP 7: Navigation Options
Provide a button to go back to the BMI form to calculate again.
# STEP 8: Enhancements
Add styling using CSS or Tailwind.
# PROGRAM

APP.CSS

```

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f0f4f8;
}

.container {
  width: 350px;
  margin: 100px auto;
  padding: 30px;
  background: white;
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 0 10px #ccc;
}

h1 {
  color: #2563eb;
}

label {
  display: block;
  text-align: left;
  margin-top: 15px;
}

input {
  width: 95%;
  padding: 10px;
  margin-top: 8px;
  border: 1px solid #aaa;
  border-radius: 5px;
}

button {
  padding: 12px 20px;
  margin: 15px 5px 0;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: #1d4ed8;
}

.error {
  color: red;
}

```
APP.JS
```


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


```
# OUTPUT


![alt text](<Screenshot 2026-12-07 110031.png>)

![alt text](<Screenshot 2026-12-07 110050-1.png>)

![alt text](<Screenshot 2026-12-07 110050.png>)


![alt text](<Screenshot 2026-12-07 110058.png>)
# RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
