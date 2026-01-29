from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np
import tensorflow as tf
from pydantic import BaseModel

battery_model = joblib.load("Models/battery_overheat_model.joblib")
motor_model = joblib.load("Models/motor_overheat_model.joblib")
rul_model = tf.keras.models.load_model("Models/eviot_rul_model.keras")


scaler = joblib.load("Models/eviot_scaler.save")
encoder = joblib.load("Models/eviot_encoder.save")

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BatteryInput(BaseModel):
    battery_voltage: float
    battery_current: float
    battery_temp: float
    battery_soc: float
    battery_soh: float
    cycle_count: float
    internal_resistance: float

class MotorInput(BaseModel):
    motor_temp: float
    motor_rpm: float
    motor_current: float
    motor_torque: float
    motor_power: float
    motor_efficiency: float
    motor_vibration: float

class RULInput(BaseModel):
    soc: float
    soh: float
    battery_temp: float
    motor_temp: float
    power_consumption: float


@app.post("/predict/battery")
def predict_battery(data: BatteryInput):
    X = np.array([[
        data.battery_voltage,
        data.battery_current,
        data.battery_temp,
        data.battery_soc,
        data.battery_soh,
        data.cycle_count,
        data.internal_resistance
    ]])

    pred = battery_model.predict(X)[0]
    status = "FAILED" if pred == 1 else "NORMAL"
    return {"battery_status": status}



@app.post("/predict/motor")
def predict_motor(data: MotorInput):
    X = np.array([[
        data.motor_temp,
        data.motor_rpm,
        data.motor_current,
        data.motor_torque,
        data.motor_power,
        data.motor_efficiency,
        data.motor_vibration
    ]])

    pred = motor_model.predict(X)[0]
    status = "FAILED" if pred == 1 else "NORMAL"
    return {"motor_status": status}

@app.post("/predict/rul")
def predict_rul(data: RULInput):


    raw = np.array([[
        data.soc,
        data.soh,
        data.battery_temp,
        data.motor_temp,
        data.power_consumption
    ]])

    cat = encoder.transform([["A"]]) 
    processed = np.hstack([raw, cat])

    scaled = scaler.transform(processed)

    X_seq = scaled.reshape(1, 75, scaled.shape[1])

    pred = rul_model.predict(X_seq)[0]

    return {
        "RUL": float(pred[0]),
        "TTF": float(pred[1]),
        "Health_Score": float(pred[2])
    }

@app.get("/")
def root():
    return {"message": "EV Prediction API Running"}
 