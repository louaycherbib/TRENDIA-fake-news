from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import sys
import os

# Add parent directory to path to import ml modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Mocking ML import if not available for backend dev
try:
    from ml.ensemble import UltraEnsembleFakeNewsDetector
    ml_ensemble = UltraEnsembleFakeNewsDetector(device='cpu') # Load on CPU for API
    print("✅ ML Model loaded")
except Exception as e:
    print(f"⚠️ ML Model not loaded: {e}")
    ml_ensemble = None

app = FastAPI(title="TrendAI API", description="API for Fake News & Market Manipulation Detection")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    prediction: str
    fake_probability: float
    confidence: Optional[float] = None
    individual_predictions: Optional[List[dict]] = None
    ensemble_used: bool = True

class ModelStatus(BaseModel):
    total_models: int
    loaded_models: int
    failed_models: int
    model_details: List[dict]

@app.get("/")
def read_root():
    return {"status": "online", "message": "TrendAI API is running"}

@app.get("/api/models/status", response_model=ModelStatus)
def get_model_status():
    if ml_ensemble:
        model_details = []
        for i, model in enumerate(ml_ensemble.models):
            config = ml_ensemble.model_configs[i]
            model_details.append({
                "name": config['nickname'],
                "path": config['path'],
                "weight": config['weight'],
                "loaded": model.model is not None,
                "device": str(model.device)
            })
        
        loaded_count = sum(1 for m in ml_ensemble.models if m.model is not None)
        
        return ModelStatus(
            total_models=len(ml_ensemble.model_configs),
            loaded_models=loaded_count,
            failed_models=len(ml_ensemble.model_configs) - loaded_count,
            model_details=model_details
        )
    else:
        return ModelStatus(
            total_models=5,
            loaded_models=0,
            failed_models=5,
            model_details=[
                {"name": "DeBERTa", "path": "N/A", "weight": 0.35, "loaded": False, "device": "N/A"},
                {"name": "RoBERTa", "path": "N/A", "weight": 0.25, "loaded": False, "device": "N/A"},
                {"name": "XLNet", "path": "N/A", "weight": 0.20, "loaded": False, "device": "N/A"},
                {"name": "ELECTRA", "path": "N/A", "weight": 0.15, "loaded": False, "device": "N/A"},
                {"name": "DeBERTa-MNLI", "path": "N/A", "weight": 0.05, "loaded": False, "device": "N/A"},
            ]
        )

@app.post("/api/analyze", response_model=AnalysisResponse)
def analyze_text(request: AnalysisRequest):
    if ml_ensemble:
        result = ml_ensemble.predict(request.text)
        return AnalysisResponse(
            prediction=result['prediction'],
            fake_probability=result['fake_probability'],
            confidence=result.get('confidence', 0.0),
            individual_predictions=result.get('individual_predictions', []),
            ensemble_used=True
        )
    else:
        # Mock response if model not loaded
        return AnalysisResponse(
            prediction="mock_fake",
            fake_probability=0.85,
            confidence=0.9,
            individual_predictions=[
                {"model": "DeBERTa (Mock)", "prediction": 1, "fake_probability": 0.92, "real_probability": 0.08},
                {"model": "RoBERTa (Mock)", "prediction": 1, "fake_probability": 0.88, "real_probability": 0.12},
                {"model": "XLNet (Mock)", "prediction": 1, "fake_probability": 0.85, "real_probability": 0.15},
                {"model": "ELECTRA (Mock)", "prediction": 1, "fake_probability": 0.80, "real_probability": 0.20},
                {"model": "DeBERTa-MNLI (Mock)", "prediction": 1, "fake_probability": 0.78, "real_probability": 0.22},
            ],
            ensemble_used=False
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
