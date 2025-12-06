import argparse
import torch
from ensemble import UltraEnsembleFakeNewsDetector

def predict(text, models_dir="models", device=None):
    if device is None:
        device = 'cuda' if torch.cuda.is_available() else 'cpu'
    
    print(f"🚀 Initializing Ensemble on {device}...")
    ensemble = UltraEnsembleFakeNewsDetector(models_dir=models_dir, device=device)
    
    print(f"🔍 Analyzing text: '{text}'")
    result = ensemble.predict(text)
    
    print("\n📊 Result:")
    print(f"Prediction: {result['prediction'].upper()}")
    print(f"Fake Probability: {result['fake_probability']:.2%}")
    print("-" * 30)
    print("Individual Model Predictions:")
    for res in result['individual_predictions']:
        print(f"  - {res['model']}: {res['fake_probability']:.2%} fake")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--text", type=str, required=True, help="Text to analyze")
    parser.add_argument("--models_dir", type=str, default="models", help="Directory containing models")
    
    args = parser.parse_args()
    predict(args.text, args.models_dir)
