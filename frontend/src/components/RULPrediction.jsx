import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHourglassHalf } from "react-icons/fa";

export default function RULPrediction() {
  const [soc, setSoc] = useState(80);
  const [soh, setSoh] = useState(95);
  const [batteryTemp, setBatteryTemp] = useState(30);
  const [motorTemp, setMotorTemp] = useState(70);
  const [speed, setSpeed] = useState(40);
  const [rul, setRul] = useState(null);

  const handlePredict = async () => {
    // Mock rule-of-thumb RUL calculation
    let estimate = 300;
    estimate -= (100 - soh) * 1.6;           // worse SoH reduces RUL
    estimate -= Math.max(0, batteryTemp - 35) * 1.8;
    estimate -= Math.max(0, motorTemp - 80) * 1.4;
    estimate -= (soc < 20 ? 40 : 0);         // low SOC penalty
    estimate -= speed > 80 ? 20 : 0;
    estimate = Math.max(10, Math.round(estimate));
    setTimeout(() => setRul(estimate), 300);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.14 }}>
      <div className="card">
        <div className="card-header">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaHourglassHalf size={26} />
            <div>
              <h2 className="card-title">Remaining Useful Life (RUL)</h2>
              <div className="card-sub">Simplified 5‑input estimator</div>
            </div>
          </div>
          <div style={{ minWidth: 120, textAlign: "right" }}>
            <div className="rul-display">{rul ? `${rul} hrs` : "—"}</div>
          </div>
        </div>

        <div className="card-body">
          <label>SoC: {soc}%</label>
          <input type="range" min="0" max="100" value={soc} onChange={(e) => setSoc(Number(e.target.value))} className="slider" />

          <label>SoH: {soh}%</label>
          <input type="range" min="0" max="100" value={soh} onChange={(e) => setSoh(Number(e.target.value))} className="slider" />

          <label>Battery Temp (°C): {batteryTemp}</label>
          <input type="range" min="-10" max="100" value={batteryTemp} onChange={(e) => setBatteryTemp(Number(e.target.value))} className="slider" />

          <label>Motor Temp (°C): {motorTemp}</label>
          <input type="range" min="0" max="220" value={motorTemp} onChange={(e) => setMotorTemp(Number(e.target.value))} className="slider" />

          <label>Vehicle Speed (km/h): {speed}</label>
          <input type="range" min="0" max="200" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="slider" />

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button onClick={handlePredict}>Estimate RUL</button>
            <button onClick={() => { setSoc(80); setSoh(95); setBatteryTemp(30); setMotorTemp(70); setSpeed(40); setRul(null); }} className="btn-ghost">
              Reset
            </button>
            <div style={{ marginLeft: "auto", alignSelf: "center", color: "#8fbfe0", fontWeight: 700 }}>
              Tip: adjust sliders and press Estimate
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
