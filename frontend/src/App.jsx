import React from "react";
import "./App.css";
import BatteryPrediction from "./components/BatteryPrediction";
import MotorPrediction from "./components/MotorPrediction";
import RULPrediction from "./components/RULPrediction";

export default function App() {
  return (
    <div className="dashboard-container">
      <header style={{ textAlign: "center", marginBottom: 28 }}>
        <h1 className="dashboard-title">🚗 EV Health — Interactive Dashboard</h1>
        <p className="subtitle">Sliders, animated gauges, and glass cards — demo ready.</p>
      </header>

      <div className="grid">
        <div className="grid-item">
          <BatteryPrediction />
        </div>

        <div className="grid-item">
          <MotorPrediction />
        </div>

        <div className="grid-item-full">
          <RULPrediction />
        </div>
      </div>
    </div>
  );
}
