import React, { useState, useMemo } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { motion } from "framer-motion";
import { FaCog } from "react-icons/fa";

export default function MotorPrediction() {
  const [temp, setTemp] = useState(70);
  const [rpm, setRpm] = useState(1500);
  const [current, setCurrent] = useState(30);
  const [vibration, setVibration] = useState(0.8);
  const [status, setStatus] = useState(null);

  const score = useMemo(() => {
    let s = 100;
    s -= Math.max(0, (temp - 80) * 0.6);
    s -= Math.max(0, (rpm - 4000) * 0.01);
    s -= Math.max(0, (vibration - 2) * 15);
    s -= Math.max(0, (current - 100) * 0.15);
    s = Math.max(0, Math.min(100, Math.round(s)));
    return s;
  }, [temp, rpm, current, vibration]);

  const handlePredict = () => {
    setTimeout(() => setStatus(score < 45 ? "FAILED ❌" : "NORMAL ✅"), 350);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.07 }}>
      <div className="card">
        <div className="card-header">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaCog size={26} />
            <div>
              <h2 className="card-title">Motor Health</h2>
              <div className="card-sub">Realtime-friendly controls</div>
            </div>
          </div>

          <div style={{ width: 110, height: 110 }}>
            <CircularProgressbar
              value={score}
              text={`${score}%`}
              styles={buildStyles({
                textSize: "18px",
                pathTransitionDuration: 0.8,
                pathColor: score < 40 ? "rgba(255,80,80,0.9)" : score < 70 ? "rgba(255,200,0,0.9)" : "rgba(120,230,160,0.95)",
                trailColor: "rgba(255,255,255,0.06)",
                textColor: "#fff",
              })}
            />
          </div>
        </div>

        <div className="card-body">
          <label>Motor Temp (°C): {temp}</label>
          <input type="range" min="0" max="220" value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="slider" />

          <label>RPM: {rpm}</label>
          <input type="range" min="0" max="8000" value={rpm} onChange={(e) => setRpm(Number(e.target.value))} className="slider" />

          <label>Current (A): {current}</label>
          <input type="range" min="0" max="300" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="slider" />

          <label>Vibration (g): {vibration}</label>
          <input type="range" min="0" max="10" step="0.1" value={vibration} onChange={(e) => setVibration(Number(e.target.value))} className="slider" />

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button onClick={handlePredict}>Check Motor</button>
            <button onClick={() => { setTemp(70); setRpm(1500); setCurrent(30); setVibration(0.8); setStatus(null); }} className="btn-ghost">
              Reset
            </button>
            <div style={{ marginLeft: "auto", alignSelf: "center", color: status && (status.includes("FAILED") ? "#ff6b6b" : "#7ee787"), fontWeight: 700 }}>
              {status ?? "Status: —"}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
