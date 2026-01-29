import React, { useState, useMemo } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { motion } from "framer-motion";
import "react-circular-progressbar/dist/styles.css";
import { FaBatteryHalf } from "react-icons/fa";

export default function BatteryPrediction() {
  // values 0..100 or ranges appropriate for each metric
  const [voltage, setVoltage] = useState(360);
  const [current, setCurrent] = useState(10);
  const [temp, setTemp] = useState(30);
  const [soc, setSoc] = useState(80);
  const [soh, setSoh] = useState(95);
  const [status, setStatus] = useState(null);

  // a simple rule to convert to "health score" 0..100 for gauge (you'll replace with model)
  const score = useMemo(() => {
    // Start at 100, subtract penalties
    let s = 100;
    s -= Math.max(0, (temp - 45) * 0.8);         // high temp penalty
    s -= Math.max(0, (current - 120) * 0.2);     // very high current
    s += (soh - 80) * 0.4;                       // soh helps
    s += (soc - 50) * 0.1;                       // soc small effect
    s = Math.max(0, Math.min(100, Math.round(s)));
    return s;
  }, [voltage, current, temp, soc, soh]);

  const handlePredict = async () => {
    // Example: replace this block with real API call later
    // Call backend -> POST -> {voltage, current, temp, soc, soh}
    // const res = await fetch("/predict/battery", ...)
    // const { status } = await res.json()
    // setStatus(status ? "FAILED" : "NORMAL")

    // For demo, decide FAILED if score < 40
    setTimeout(() => {
      setStatus(score < 40 ? "FAILED ❌" : "NORMAL ✅");
    }, 420);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="card">
        <div className="card-header">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaBatteryHalf size={28} />
            <div>
              <h2 className="card-title">Battery Health</h2>
              <div className="card-sub">Interactive sliders & gauge</div>
            </div>
          </div>

          <div style={{ width: 110, height: 110 }}>
            <CircularProgressbar
              value={score}
              text={`${score}%`}
              styles={buildStyles({
                textSize: "18px",
                pathTransitionDuration: 0.8,
                pathColor: `rgba(${score < 40 ? "255,90,90" : score < 70 ? "255,200,0" : "80,230,150"}, ${score/100})`,
                textColor: "#fff",
                trailColor: "rgba(255,255,255,0.08)",
              })}
            />
          </div>
        </div>

        <div className="card-body">
          <label>Battery Voltage (V): {voltage}</label>
          <input type="range" min="250" max="420" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="slider" />

          <label>Battery Current (A): {current}</label>
          <input type="range" min="0" max="200" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="slider" />

          <label>Battery Temp (°C): {temp}</label>
          <input type="range" min="-10" max="100" value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="slider" />

          <div className="two-col">
            <div>
              <label>SoC (%): {soc}</label>
              <input type="range" min="0" max="100" value={soc} onChange={(e) => setSoc(Number(e.target.value))} className="slider" />
            </div>
            <div>
              <label>SoH (%): {soh}</label>
              <input type="range" min="0" max="100" value={soh} onChange={(e) => setSoh(Number(e.target.value))} className="slider" />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button onClick={handlePredict}>Check Battery</button>
            <button onClick={() => { setVoltage(360); setCurrent(10); setTemp(30); setSoc(80); setSoh(95); setStatus(null); }} className="btn-ghost">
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
