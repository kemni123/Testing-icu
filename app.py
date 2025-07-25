import pickle
import numpy as np
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

# Load your model
with open('/Users/aayush/akanksha/icu_motarlity/random_forest_model.pkl', 'rb') as f:
    model = pickle.load(f)

app = FastAPI(title="Your ML Model API")

# Flexible input model - adjust based on your needs
class ModelInput(BaseModel):
    features: List[float]  # Generic list of features
    
class ModelPrediction(BaseModel):
    prediction: float
    probabilities: Optional[List[float]] = None

@app.post("/predict", response_model=ModelPrediction)
async def predict(data: ModelInput):
    try:
        # Convert to numpy array
        input_data = np.array([data.features])
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        
        # Get probabilities if available
        probabilities = None
        if hasattr(model, 'predict_proba'):
            probabilities = model.predict_proba(input_data)[0].tolist()
        
        return ModelPrediction(
            prediction=float(prediction),
            probabilities=probabilities
        )
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error: {str(e)}")

@app.get("/model-info")
async def get_model_info():
    """Get information about the loaded model"""
    info = {
        "model_type": str(type(model)),
        "has_predict": hasattr(model, 'predict'),
        "has_predict_proba": hasattr(model, 'predict_proba')
    }
    
    if hasattr(model, 'n_features_in_'):
        info["n_features"] = model.n_features_in_
    if hasattr(model, 'feature_names_in_'):
        info["feature_names"] = model.feature_names_in_.tolist()
    
    return info