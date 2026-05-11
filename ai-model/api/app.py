import cv2
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import LSTM, Dense, TimeDistributed, Conv2D, MaxPooling2D, Flatten, Dropout
from flask import Flask, request, jsonify

app = Flask(__name__)

# Constants
IMG_SIZE = 224
SEQ_LENGTH = 30 # Number of frames to look at for sequence analysis

def create_hybrid_model():
    """
    CNN + LSTM Hybrid Model for Action Recognition (Violence)
    """
    model = Sequential()
    
    # CNN part (Feature Extraction)
    model.add(TimeDistributed(Conv2D(32, (3, 3), activation='relu'), input_shape=(SEQ_LENGTH, IMG_SIZE, IMG_SIZE, 3)))
    model.add(TimeDistributed(MaxPooling2D((2, 2))))
    
    model.add(TimeDistributed(Conv2D(64, (3, 3), activation='relu')))
    model.add(TimeDistributed(MaxPooling2D((2, 2))))
    
    model.add(TimeDistributed(Flatten()))
    
    # LSTM part (Sequence Analysis)
    model.add(LSTM(64, return_sequences=False))
    model.add(Dense(64, activation='relu'))
    model.add(Dropout(0.5))
    model.add(Dense(1, activation='sigmoid')) # Binary classification: Violence or Safe
    
    model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
    return model

# Mock model for initial setup
# In real scenario: model = load_model('saved_model/violence_model.h5')
# For now, we'll just simulate the prediction logic in the API

@app.route('/analyze-video', methods=['POST'])
def analyze_video():
    if 'video' not in request.files:
        return jsonify({"error": "No video file provided"}), 400
    
    # Logic to process video, extract frames, and predict
    # ... code to read frames using cv2 ...
    
    return jsonify({
        "prediction": "Violence",
        "confidence": 98.2,
        "frames_analyzed": 300
    })

@app.route('/analyze-frame', methods=['POST'])
def analyze_frame():
    # Real-time frame analysis
    try:
        # Preprocess frame from request
        # prediction = model.predict(preprocessed_frame)
        return jsonify({
            "prediction": "Violence",
            "confidence": 96.4
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)
