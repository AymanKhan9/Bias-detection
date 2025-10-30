# backend/app/services/bias_service.py

from transformers import pipeline
from functools import lru_cache

@lru_cache(maxsize=1)
def load_stereoset_model():
    """
    Loads and caches the StereoSet bias detection model.
    """
    print("🔹 Loading StereoSet model...")

    model = pipeline(
        "text-classification",
        model="cirimus/modernbert-large-bias-type-classifier",
        return_all_scores=True
    )

    print("✅ StereoSet model loaded successfully.")
    return model


def detect_stereoset_bias(text: str):
    """
    Runs bias detection using the StereoSet model.
    """
    model = load_stereoset_model()
    result = model(text)
    return result
