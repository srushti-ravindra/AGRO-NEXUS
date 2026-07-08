from fastapi import FastAPI, UploadFile, File
import tensorflow as tf
from PIL import Image
import numpy as np
import os
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Load the trained model
MODEL_PATH = "model/disease_model.h5"
model = tf.keras.models.load_model(MODEL_PATH)

# Load class labels in same order as training generator
DATA_DIR = "data/leaf_dataset"
classes = sorted(os.listdir(DATA_DIR))

@app.get("/")
def home():
    return {"message": "Disease Prediction API is running"}

@app.post("/predict-disease")
async def predict_disease(image: UploadFile = File(...)):
    # Load and preprocess image
    img = Image.open(image.file).convert("RGB")
    img = img.resize((128, 128))
    img_arr = np.array(img) / 255.0
    img_arr = np.expand_dims(img_arr, axis=0)

    # Make prediction
    preds = model.predict(img_arr)
    class_index = int(np.argmax(preds))
    confidence = float(np.max(preds))

    disease_name = classes[class_index]

    return {
        "disease": disease_name,
        "confidence": round(confidence, 2)
    }
